/**
 * Shared CORS and Rate Limiting Utilities
 * 
 * This module provides:
 * 1. Strict CORS policies - Only allows requests from the portfolio domain
 * 2. IP-based rate limiting - Configurable limits per endpoint
 * 
 * SECURITY FEATURES:
 * - Origin validation against allowlist
 * - IP extraction from proxy headers (x-forwarded-for, x-real-ip, cf-connecting-ip)
 * - In-memory rate limiting with automatic cleanup
 * - Security headers (CSP, X-Frame-Options, etc.)
 */

// Allowed origins - only the portfolio domain and local development
const ALLOWED_ORIGINS = [
  'https://ritvik-portfolio.pages.dev',
  'https://ritvikindupuri.com',
  'https://www.ritvikindupuri.com',
  'http://localhost:5173',
  'http://localhost:8080',
  'http://localhost:3000',
];

/**
 * Extra allowed origins come from configuration, never from code:
 *  - EXTRA_ALLOWED_ORIGINS edge secret (comma-separated), and/or
 *  - public.app_settings row key='extra_allowed_origins' (service-role only, RLS without policies).
 */
async function loadExtraOrigins(): Promise<string[]> {
  const split = (v: string | undefined | null) => (v || '').split(',').map((s) => s.trim()).filter(Boolean);
  const origins = split(Deno.env.get('EXTRA_ALLOWED_ORIGINS'));
  try {
    const url = Deno.env.get('SUPABASE_URL');
    const key = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
    if (url && key) {
      const res = await fetch(`${url}/rest/v1/app_settings?key=eq.extra_allowed_origins&select=value`, {
        headers: { apikey: key, Authorization: `Bearer ${key}` },
        signal: AbortSignal.timeout(3000),
      });
      if (res.ok) {
        const rows = await res.json();
        origins.push(...split(rows?.[0]?.value));
      }
    }
  } catch (_e) {
    // Settings table unavailable: fall back to the static list only.
  }
  return origins;
}

const EXTRA_ALLOWED_ORIGINS: string[] = await loadExtraOrigins();

function originMatches(origin: string): boolean {
  return (
    ALLOWED_ORIGINS.includes(origin) ||
    EXTRA_ALLOWED_ORIGINS.includes(origin) ||
    origin.endsWith('.ritvik-portfolio.pages.dev')
  );
}

// Rate limit storage: Map<endpoint:ip, { count, resetTime }>
const rateLimitStore = new Map<string, { count: number; resetTime: number }>();

// Rate limit violation tracking for alerting: Map<endpoint:ip, { violations, lastAlertTime }>
const rateLimitViolations = new Map<string, { violations: number; lastAlertTime: number; windowStart: number }>();

// Alert configuration
const ALERT_CONFIG = {
  minViolationsForAlert: 3,        // Minimum violations before sending alert
  alertCooldownMs: 3600000,        // 1 hour cooldown between alerts for same IP/endpoint
  violationWindowMs: 3600000,      // 1 hour window to count violations
};

// Default rate limit configuration
export interface RateLimitConfig {
  windowMs: number;      // Time window in milliseconds
  maxRequests: number;   // Max requests per window
  endpoint: string;      // Endpoint identifier for separate limits
}

// Default configurations for different endpoints
export const RATE_LIMIT_CONFIGS: Record<string, RateLimitConfig> = {
  'chatbot': { windowMs: 3600000, maxRequests: 30, endpoint: 'chatbot' },      // 30/hour
  'contact': { windowMs: 3600000, maxRequests: 5, endpoint: 'contact' },        // 5/hour
  'auth': { windowMs: 900000, maxRequests: 10, endpoint: 'auth' },              // 10/15min
  'general': { windowMs: 60000, maxRequests: 100, endpoint: 'general' },        // 100/min
  'geolocate': { windowMs: 60000, maxRequests: 45, endpoint: 'geolocate' },     // 45/min (ip-api limit)
  'visitor-alert': { windowMs: 60000, maxRequests: 30, endpoint: 'visitor' },   // 30/min
  'embeddings': { windowMs: 60000, maxRequests: 50, endpoint: 'embeddings' },   // 50/min
  'visitor-activity': { windowMs: 3600000, maxRequests: 120, endpoint: 'visitor-activity' }, // 120/hour
  'recruiter-alert': { windowMs: 3600000, maxRequests: 10, endpoint: 'recruiter-alert' }, // 10/hour
};

/**
 * Get strict CORS headers that validate origin
 */
export function getCorsHeaders(requestOrigin: string | null): Record<string, string> {
  const origin =
    requestOrigin && originMatches(requestOrigin)
      ? requestOrigin
      : ALLOWED_ORIGINS[0];

  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Headers':
      'authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Credentials': 'true',
    'Content-Security-Policy': "default-src 'self'; script-src 'none'; object-src 'none'; base-uri 'self';",
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'X-XSS-Protection': '1; mode=block',
  };
}

/**
 * Validate if the request origin is allowed
 */
export function isOriginAllowed(origin: string | null): boolean {
  if (!origin) return false;
  return originMatches(origin);
}

/**
 * Handle CORS preflight OPTIONS request
 */
export function handleCorsPreFlight(req: Request): Response | null {
  if (req.method === 'OPTIONS') {
    const origin = req.headers.get('origin');
    return new Response(null, { 
      status: 204,
      headers: getCorsHeaders(origin) 
    });
  }
  return null;
}

/**
 * Extract client IP address from request headers.
 * Supabase Edge Functions run on Cloudflare, which sets cf-connecting-ip.
 * Client-supplied x-forwarded-for is ignored because it is spoofable.
 */
export function getClientIP(req: Request): string {
  const cfConnectingIp = req.headers.get('cf-connecting-ip')?.trim();
  if (cfConnectingIp) return cfConnectingIp;

  const realIp = req.headers.get('x-real-ip')?.trim();
  if (realIp) return realIp;

  // Last hop is the address the platform observed, not the client-controlled first hop.
  const forwardedFor = req.headers.get('x-forwarded-for');
  if (forwardedFor) {
    const parts = forwardedFor.split(',').map((part) => part.trim()).filter(Boolean);
    if (parts.length > 0) return parts[parts.length - 1];
  }

  return 'unknown';
}

function checkRateLimitMemory(
  ip: string,
  config: RateLimitConfig
): { allowed: boolean; remaining: number; resetIn: number } {
  const now = Date.now();
  const key = `${config.endpoint}:${ip}`;

  if (Math.random() < 0.1) {
    cleanupExpiredEntries();
  }

  const entry = rateLimitStore.get(key);

  if (!entry || now > entry.resetTime) {
    rateLimitStore.set(key, {
      count: 1,
      resetTime: now + config.windowMs
    });
    return {
      allowed: true,
      remaining: config.maxRequests - 1,
      resetIn: config.windowMs
    };
  }

  if (entry.count >= config.maxRequests) {
    return {
      allowed: false,
      remaining: 0,
      resetIn: entry.resetTime - now
    };
  }

  entry.count++;
  return {
    allowed: true,
    remaining: config.maxRequests - entry.count,
    resetIn: entry.resetTime - now
  };
}

/**
 * Persistent, shared rate limit using Postgres. Falls back to in-memory
 * counters only when the migration/RPC is not applied yet, so a function
 * deploy before the migration does not take the chatbot offline.
 */
export async function checkRateLimit(
  ip: string,
  config: RateLimitConfig = RATE_LIMIT_CONFIGS.general
): Promise<{ allowed: boolean; remaining: number; resetIn: number }> {
  const supabaseUrl = Deno.env.get('SUPABASE_URL') || '';
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '';
  const bucketKey = `${config.endpoint}:${ip || 'unknown'}`;

  if (supabaseUrl && serviceKey) {
    try {
      const response = await fetch(`${supabaseUrl}/rest/v1/rpc/check_edge_rate_limit`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: serviceKey,
          Authorization: `Bearer ${serviceKey}`,
        },
        body: JSON.stringify({
          p_bucket_key: bucketKey,
          p_window_ms: config.windowMs,
          p_max_requests: config.maxRequests,
        }),
        signal: AbortSignal.timeout(4000),
      });

      if (response.ok) {
        const rows = await response.json();
        const row = Array.isArray(rows) ? rows[0] : rows;
        if (row && typeof row.allowed === 'boolean') {
          return {
            allowed: row.allowed,
            remaining: Number(row.remaining ?? 0),
            resetIn: Number(row.reset_in_ms ?? config.windowMs),
          };
        }
      } else {
        console.warn('[RATE_LIMIT] Persistent limiter unavailable, using in-memory fallback:', response.status);
      }
    } catch (error) {
      console.warn('[RATE_LIMIT] Persistent limiter error, using in-memory fallback:', error);
    }
  }

  return checkRateLimitMemory(ip, config);
}

export async function consumeDailyAiQuota(): Promise<{ allowed: boolean; remaining: number; cap: number }> {
  const cap = Number(Deno.env.get('AI_DAILY_REQUEST_CAP') || '400');
  const supabaseUrl = Deno.env.get('SUPABASE_URL') || '';
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '';

  if (!supabaseUrl || !serviceKey) {
    return { allowed: true, remaining: cap, cap };
  }

  try {
    const response = await fetch(`${supabaseUrl}/rest/v1/rpc/consume_ai_daily_quota`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: serviceKey,
        Authorization: `Bearer ${serviceKey}`,
      },
      body: JSON.stringify({ p_cap: cap }),
      signal: AbortSignal.timeout(4000),
    });

    if (!response.ok) {
      console.warn('[AI_QUOTA] Daily quota RPC unavailable; allowing request until migration is applied');
      return { allowed: true, remaining: cap, cap };
    }

    const rows = await response.json();
    const row = Array.isArray(rows) ? rows[0] : rows;
    return {
      allowed: Boolean(row?.allowed),
      remaining: Number(row?.remaining ?? 0),
      cap,
    };
  } catch (error) {
    console.warn('[AI_QUOTA] Daily quota check failed; allowing request until migration is applied', error);
    return { allowed: true, remaining: cap, cap };
  }
}

/**
 * Clean up expired rate limit entries
 */
function cleanupExpiredEntries(): void {
  const now = Date.now();
  for (const [key, value] of rateLimitStore.entries()) {
    if (now > value.resetTime) {
      rateLimitStore.delete(key);
    }
  }
}

/**
 * Create a rate limit exceeded response
 */
export function rateLimitExceededResponse(
  origin: string | null,
  resetIn: number
): Response {
  const headers = getCorsHeaders(origin);
  const retryAfter = Math.ceil(resetIn / 1000);
  
  return new Response(
    JSON.stringify({
      error: 'Rate limit exceeded',
      message: 'Too many requests. Please try again later.',
      retryAfter: `${retryAfter} seconds`,
    }),
    {
      status: 429,
      headers: {
        ...headers,
        'Content-Type': 'application/json',
        'Retry-After': retryAfter.toString(),
        'X-RateLimit-Remaining': '0',
      },
    }
  );
}

/**
 * Create a CORS error response for blocked origins
 */
export function corsBlockedResponse(): Response {
  return new Response(
    JSON.stringify({
      error: 'CORS policy violation',
      message: 'Origin not allowed',
    }),
    {
      status: 403,
      headers: {
        'Content-Type': 'application/json',
      },
    }
  );
}

/**
 * Add rate limit headers to a response
 */
export function addRateLimitHeaders(
  headers: Record<string, string>,
  remaining: number,
  resetIn: number
): Record<string, string> {
  return {
    ...headers,
    'X-RateLimit-Remaining': remaining.toString(),
    'X-RateLimit-Reset': Math.ceil(resetIn / 1000).toString(),
  };
}

/**
 * Log rate limit event for monitoring and trigger alerts if needed
 */
export async function logRateLimitEvent(
  ip: string,
  endpoint: string,
  allowed: boolean,
  remaining: number,
  req?: Request
): Promise<void> {
  if (!allowed) {
    console.warn(`[RATE_LIMIT] IP ${ip} exceeded limit for ${endpoint}`);
    
    // Track violations and potentially send alert
    await trackViolationAndAlert(ip, endpoint, req);
  } else if (remaining <= 5) {
    console.log(`[RATE_LIMIT] IP ${ip} approaching limit for ${endpoint}: ${remaining} remaining`);
  }
}

/**
 * Track rate limit violations and send alerts when threshold is reached
 * Also persists violations to database for dashboard visibility
 */
async function trackViolationAndAlert(
  ip: string,
  endpoint: string,
  req?: Request
): Promise<void> {
  const now = Date.now();
  const key = `${endpoint}:${ip}`;
  
  let record = rateLimitViolations.get(key);
  
  // Create new record or reset if window expired
  if (!record || now > record.windowStart + ALERT_CONFIG.violationWindowMs) {
    record = {
      violations: 1,
      lastAlertTime: 0,
      windowStart: now,
    };
    rateLimitViolations.set(key, record);
    
    // Persist first violation to database
    await persistViolationToDatabase(ip, endpoint, 1, req);
    return;
  }
  
  // Increment violations
  record.violations++;
  
  // Persist updated violation count to database
  await persistViolationToDatabase(ip, endpoint, record.violations, req);
  
  // Check if we should send an alert
  const shouldAlert = 
    record.violations >= ALERT_CONFIG.minViolationsForAlert &&
    (now - record.lastAlertTime) > ALERT_CONFIG.alertCooldownMs;
  
  if (shouldAlert) {
    record.lastAlertTime = now;
    
    // Get location info if possible
    let location: { city?: string; country?: string; countryCode?: string } | undefined;
    try {
      const geoResponse = await fetch(`http://ip-api.com/json/${ip}?fields=city,country,countryCode`);
      if (geoResponse.ok) {
        location = await geoResponse.json();
      }
    } catch (e) {
      console.log('[RATE_LIMIT] Could not fetch geolocation for alert');
    }
    
    // Update database with location and alert timestamp
    await updateViolationWithAlert(ip, endpoint, location);
    
    // Send alert via edge function
    try {
      const SUPABASE_URL = Deno.env.get("SUPABASE_URL") || "";
      const { cronSecretHeaders } = await import("./auth.ts");
      const secretHeaders = await cronSecretHeaders();

      await fetch(`${SUPABASE_URL}/functions/v1/send-rate-limit-alert`, {
        method: 'POST',
        headers: secretHeaders,
        body: JSON.stringify({
          ipAddress: ip,
          endpoint: endpoint,
          rateLimitCount: record.violations,
          windowMinutes: Math.round(ALERT_CONFIG.violationWindowMs / 60000),
          userAgent: req?.headers.get('user-agent') || undefined,
          location: location,
          timestamp: new Date().toISOString(),
        }),
      });
      
      console.log(`[RATE_LIMIT_ALERT] Alert sent for IP ${ip} (${record.violations} violations on ${endpoint})`);
    } catch (error) {
      console.error('[RATE_LIMIT_ALERT] Failed to send alert:', error);
    }
  }
}

/**
 * Persist violation to database for dashboard visibility
 */
async function persistViolationToDatabase(
  ip: string,
  endpoint: string,
  violationCount: number,
  req?: Request
): Promise<void> {
  try {
    const SUPABASE_URL = Deno.env.get("SUPABASE_URL") || "";
    const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
    
    if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
      console.log('[RATE_LIMIT] Missing Supabase credentials for persistence');
      return;
    }

    const userAgent = req?.headers.get('user-agent') || null;
    const now = new Date().toISOString();

    // Upsert violation record
    const response = await fetch(`${SUPABASE_URL}/rest/v1/rate_limit_violations`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${SUPABASE_SERVICE_ROLE_KEY}`,
        'apikey': SUPABASE_SERVICE_ROLE_KEY,
        'Prefer': 'resolution=merge-duplicates',
      },
      body: JSON.stringify({
        ip_address: ip,
        endpoint: endpoint,
        violation_count: violationCount,
        last_violation_at: now,
        user_agent: userAgent,
      }),
    });

    if (!response.ok) {
      console.error('[RATE_LIMIT] Failed to persist violation:', await response.text());
    }
  } catch (error) {
    console.error('[RATE_LIMIT] Error persisting violation:', error);
  }
}

/**
 * Update violation record with location and alert timestamp
 */
async function updateViolationWithAlert(
  ip: string,
  endpoint: string,
  location?: { city?: string; country?: string; countryCode?: string }
): Promise<void> {
  try {
    const SUPABASE_URL = Deno.env.get("SUPABASE_URL") || "";
    const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
    
    if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) return;

    const updateData: Record<string, any> = {
      alert_sent_at: new Date().toISOString(),
    };

    if (location) {
      if (location.city) updateData.city = location.city;
      if (location.country) updateData.country = location.country;
      if (location.countryCode) updateData.country_code = location.countryCode;
    }

    // Update the existing record
    const response = await fetch(
      `${SUPABASE_URL}/rest/v1/rate_limit_violations?ip_address=eq.${encodeURIComponent(ip)}&endpoint=eq.${encodeURIComponent(endpoint)}`,
      {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${SUPABASE_SERVICE_ROLE_KEY}`,
          'apikey': SUPABASE_SERVICE_ROLE_KEY,
        },
        body: JSON.stringify(updateData),
      }
    );

    if (!response.ok) {
      console.error('[RATE_LIMIT] Failed to update violation with alert:', await response.text());
    }
  } catch (error) {
    console.error('[RATE_LIMIT] Error updating violation with alert:', error);
  }
}

/**
 * Get current violation count for an IP/endpoint (for monitoring)
 */
export function getViolationCount(ip: string, endpoint: string): number {
  const key = `${endpoint}:${ip}`;
  const record = rateLimitViolations.get(key);
  
  if (!record || Date.now() > record.windowStart + ALERT_CONFIG.violationWindowMs) {
    return 0;
  }
  
  return record.violations;
}
