/**
 * Shared authentication helpers for privileged edge functions.
 *
 * Privileged functions accept either:
 *  - Header `x-cron-secret` matching CRON_SECRET (or public.app_settings.cron_secret)
 *  - Authorization: Bearer <same secret>
 *
 * Comparisons are constant-time over SHA-256 digests so length differences
 * do not leak through early returns.
 */

const textEncoder = new TextEncoder();

async function sha256(value: string): Promise<Uint8Array> {
  const digest = await crypto.subtle.digest("SHA-256", textEncoder.encode(value));
  return new Uint8Array(digest);
}

export async function timingSafeEqual(a: string, b: string): Promise<boolean> {
  const [left, right] = await Promise.all([sha256(a), sha256(b)]);
  if (left.length !== right.length) return false;
  let diff = 0;
  for (let i = 0; i < left.length; i++) {
    diff |= left[i] ^ right[i];
  }
  return diff === 0;
}

async function loadSetting(settingKey: string): Promise<string> {
  try {
    const url = Deno.env.get("SUPABASE_URL");
    const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!url || !key) return "";
    const res = await fetch(
      `${url}/rest/v1/app_settings?key=eq.${encodeURIComponent(settingKey)}&select=value`,
      {
        headers: { apikey: key, Authorization: `Bearer ${key}` },
        signal: AbortSignal.timeout(3000),
      },
    );
    if (!res.ok) return "";
    const rows = await res.json();
    return typeof rows?.[0]?.value === "string" ? rows[0].value : "";
  } catch {
    return "";
  }
}

export async function getCronSecret(): Promise<string> {
  const fromEnv = Deno.env.get("CRON_SECRET") || "";
  if (fromEnv) return fromEnv;
  return await loadSetting("cron_secret");
}

export function readProvidedSecret(req: Request): string {
  const headerSecret = req.headers.get("x-cron-secret") || "";
  if (headerSecret) return headerSecret;
  const auth = req.headers.get("authorization") || "";
  if (auth.toLowerCase().startsWith("bearer ")) {
    return auth.slice(7).trim();
  }
  return "";
}

export async function requireCronSecret(req: Request): Promise<Response | null> {
  const expected = await getCronSecret();
  if (!expected) {
    return new Response(JSON.stringify({ error: "Server secret is not configured" }), {
      status: 503,
      headers: { "Content-Type": "application/json" },
    });
  }

  const provided = readProvidedSecret(req);
  const ok = provided.length > 0 && (await timingSafeEqual(provided, expected));
  if (!ok) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }
  return null;
}

export async function cronSecretHeaders(): Promise<Record<string, string>> {
  const secret = await getCronSecret();
  if (!secret) return { "Content-Type": "application/json" };
  return {
    "Content-Type": "application/json",
    "x-cron-secret": secret,
    Authorization: `Bearer ${secret}`,
  };
}
