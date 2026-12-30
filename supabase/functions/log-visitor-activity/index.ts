import { createClient } from "npm:@supabase/supabase-js@2";
import {
  getCorsHeaders,
  handleCorsPreFlight,
  getClientIP,
  checkRateLimit,
  rateLimitExceededResponse,
  logRateLimitEvent,
  RATE_LIMIT_CONFIGS,
} from "../_shared/cors-rate-limit.ts";

const ALLOWED_ACTIVITY_TYPES = new Set([
  "page_view",
  "resume_view",
  "resume_download",
  "project_view",
  "project_click",
  "chatbot_query",
  "section_view",
  "contact_click",
]);

const SESSION_ID_RE = /^vs_[0-9]{10,16}_[a-z0-9]{4,16}$/;

function clip(value: unknown, max: number): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  return trimmed.slice(0, max);
}

function sanitizeActivityData(type: string, data: unknown): Record<string, string> {
  const input = data && typeof data === "object" ? (data as Record<string, unknown>) : {};
  const out: Record<string, string> = {};

  if (type === "page_view") {
    const page = clip(input.page, 200);
    if (page) out.page = page;
  } else if (type === "resume_view" || type === "resume_download") {
    const name = clip(input.resume_name, 120);
    if (name) out.resume_name = name;
  } else if (type === "project_view" || type === "project_click") {
    const name = clip(input.project_name, 160);
    if (name) out.project_name = name;
    const url = clip(input.url, 300);
    if (url) out.url = url;
  } else if (type === "chatbot_query") {
    const query = clip(input.query, 200);
    if (query) out.query = query;
  } else if (type === "section_view") {
    const section = clip(input.section, 80);
    if (section) out.section = section;
  } else if (type === "contact_click") {
    const contactType = clip(input.contact_type, 40);
    if (contactType) out.contact_type = contactType;
    const value = clip(input.value, 200);
    if (value) out.value = value;
  }

  return out;
}

Deno.serve(async (req: Request) => {
  const preflight = handleCorsPreFlight(req);
  if (preflight) return preflight;

  const origin = req.headers.get("origin");
  const corsHeaders = getCorsHeaders(origin);

  try {
    const clientIP = getClientIP(req);
    const rateLimit = await checkRateLimit(clientIP, RATE_LIMIT_CONFIGS["visitor-activity"]);
    await logRateLimitEvent(clientIP, "visitor-activity", rateLimit.allowed, rateLimit.remaining, req);
    if (!rateLimit.allowed) {
      return rateLimitExceededResponse(origin, rateLimit.resetIn);
    }

    const body = await req.json();
    const kind = body?.kind === "resume_analytics" ? "resume_analytics" : "activity";
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, serviceKey);

    if (kind === "resume_analytics") {
      const eventType = body?.event_type;
      if (eventType !== "view" && eventType !== "download") {
        return new Response(JSON.stringify({ error: "Invalid event_type" }), {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }

      const { error } = await supabase.from("resume_analytics").insert({
        event_type: eventType,
        viewer_ip: clientIP === "unknown" ? null : clientIP,
        user_agent: clip(body?.user_agent, 300),
        referrer: clip(body?.referrer, 300),
      });

      if (error) {
        console.error("resume_analytics insert failed:", error);
        return new Response(JSON.stringify({ error: "Failed to log resume event" }), {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }

      return new Response(JSON.stringify({ success: true }), {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const sessionId = typeof body?.session_id === "string" ? body.session_id : "";
    const activityType = typeof body?.activity_type === "string" ? body.activity_type : "";

    if (!SESSION_ID_RE.test(sessionId)) {
      return new Response(JSON.stringify({ error: "Invalid session_id" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    if (!ALLOWED_ACTIVITY_TYPES.has(activityType)) {
      return new Response(JSON.stringify({ error: "Invalid activity_type" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const { error } = await supabase.from("visitor_activity").insert({
      session_id: sessionId,
      activity_type: activityType,
      activity_data: sanitizeActivityData(activityType, body?.activity_data),
      ip_address: clientIP === "unknown" ? null : clientIP,
    });

    if (error) {
      console.error("visitor_activity insert failed:", error);
      return new Response(JSON.stringify({ error: "Failed to log activity" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: {
        ...corsHeaders,
        "Content-Type": "application/json",
        "X-RateLimit-Remaining": rateLimit.remaining.toString(),
      },
    });
  } catch (error) {
    console.error("log-visitor-activity error:", error);
    return new Response(JSON.stringify({ error: "Invalid request" }), {
      status: 400,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
