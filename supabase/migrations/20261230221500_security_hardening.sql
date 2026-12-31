-- Persistent edge rate limits and daily AI quota
CREATE TABLE IF NOT EXISTS public.edge_rate_limits (
  bucket_key TEXT PRIMARY KEY,
  request_count INTEGER NOT NULL DEFAULT 0,
  reset_at TIMESTAMPTZ NOT NULL
);

ALTER TABLE public.edge_rate_limits ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.edge_rate_limits FROM PUBLIC, anon, authenticated;
GRANT ALL ON TABLE public.edge_rate_limits TO service_role;

CREATE TABLE IF NOT EXISTS public.ai_daily_usage (
  usage_date DATE PRIMARY KEY DEFAULT ((timezone('utc', now()))::date),
  request_count INTEGER NOT NULL DEFAULT 0
);

ALTER TABLE public.ai_daily_usage ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.ai_daily_usage FROM PUBLIC, anon, authenticated;
GRANT ALL ON TABLE public.ai_daily_usage TO service_role;

CREATE OR REPLACE FUNCTION public.check_edge_rate_limit(
  p_bucket_key TEXT,
  p_window_ms INTEGER,
  p_max_requests INTEGER
)
RETURNS TABLE(allowed BOOLEAN, remaining INTEGER, reset_in_ms INTEGER)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_now TIMESTAMPTZ := clock_timestamp();
  v_count INTEGER;
  v_reset TIMESTAMPTZ;
BEGIN
  IF p_bucket_key IS NULL OR length(p_bucket_key) < 3 OR p_window_ms <= 0 OR p_max_requests <= 0 THEN
    RETURN QUERY SELECT FALSE, 0, p_window_ms;
    RETURN;
  END IF;

  INSERT INTO public.edge_rate_limits AS erl (bucket_key, request_count, reset_at)
  VALUES (p_bucket_key, 1, v_now + make_interval(secs => GREATEST(p_window_ms, 1) / 1000.0))
  ON CONFLICT (bucket_key) DO UPDATE
    SET request_count = CASE
          WHEN erl.reset_at <= v_now THEN 1
          ELSE erl.request_count + 1
        END,
        reset_at = CASE
          WHEN erl.reset_at <= v_now THEN v_now + make_interval(secs => GREATEST(p_window_ms, 1) / 1000.0)
          ELSE erl.reset_at
        END
  RETURNING erl.request_count, erl.reset_at INTO v_count, v_reset;

  RETURN QUERY SELECT
    (v_count <= p_max_requests),
    GREATEST(p_max_requests - v_count, 0),
    GREATEST(CEIL(EXTRACT(EPOCH FROM (v_reset - v_now)) * 1000)::INTEGER, 0);
END;
$$;

CREATE OR REPLACE FUNCTION public.consume_ai_daily_quota(p_cap INTEGER)
RETURNS TABLE(allowed BOOLEAN, remaining INTEGER)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_day DATE := (timezone('utc', now()))::date;
  v_count INTEGER;
  v_cap INTEGER := GREATEST(COALESCE(p_cap, 400), 1);
BEGIN
  INSERT INTO public.ai_daily_usage AS u (usage_date, request_count)
  VALUES (v_day, 1)
  ON CONFLICT (usage_date) DO UPDATE
    SET request_count = u.request_count + 1
  RETURNING u.request_count INTO v_count;

  RETURN QUERY SELECT (v_count <= v_cap), GREATEST(v_cap - v_count, 0);
END;
$$;

REVOKE ALL ON FUNCTION public.check_edge_rate_limit(TEXT, INTEGER, INTEGER) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.check_edge_rate_limit(TEXT, INTEGER, INTEGER) TO service_role;

REVOKE ALL ON FUNCTION public.consume_ai_daily_quota(INTEGER) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.consume_ai_daily_quota(INTEGER) TO service_role;

-- Retrieval RPC should honor RLS with the caller key
CREATE OR REPLACE FUNCTION public.match_portfolio_content(
  query_embedding vector,
  match_threshold double precision DEFAULT 0.5,
  match_count integer DEFAULT 10
)
RETURNS TABLE(content_type text, content_id uuid, content_text text, similarity double precision)
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path TO 'public', 'extensions'
AS $function$
BEGIN
  RETURN QUERY
  (
    SELECT
      'documentation'::text as content_type,
      d.id as content_id,
      concat('Documentation: ', d.title, ' - ', d.description) as content_text,
      1 - (d.embedding <=> query_embedding) as similarity
    FROM documentation d
    WHERE d.embedding IS NOT NULL
      AND 1 - (d.embedding <=> query_embedding) > match_threshold

    UNION ALL

    SELECT
      'project'::text,
      p.id,
      concat('Project: ', p.title, ' - ', p.description, ' Technologies: ', array_to_string(p.technologies, ', ')),
      1 - (p.embedding <=> query_embedding)
    FROM projects p
    WHERE p.embedding IS NOT NULL
      AND 1 - (p.embedding <=> query_embedding) > match_threshold

    UNION ALL

    SELECT
      'skill'::text,
      s.id,
      concat('Skill: ', s.name, ' (', s.level, ') - ', s.category, ': ', COALESCE(s.description, '')),
      1 - (s.embedding <=> query_embedding)
    FROM skills s
    WHERE s.embedding IS NOT NULL
      AND 1 - (s.embedding <=> query_embedding) > match_threshold

    UNION ALL

    SELECT
      'experience'::text,
      e.id,
      concat('Experience: ', e.title, ' at ', e.company, ' - ', array_to_string(e.description, ' ')),
      1 - (e.embedding <=> query_embedding)
    FROM experience e
    WHERE e.embedding IS NOT NULL
      AND 1 - (e.embedding <=> query_embedding) > match_threshold

    UNION ALL

    SELECT
      'ml_model'::text,
      m.id,
      concat('ML Model: ', m.title, ' - ', m.description, ' Framework: ', COALESCE(m.framework, '')),
      1 - (m.embedding <=> query_embedding)
    FROM ml_models m
    WHERE m.embedding IS NOT NULL
      AND 1 - (m.embedding <=> query_embedding) > match_threshold

    UNION ALL

    SELECT
      'llm_project'::text,
      l.id,
      concat('LLM Project: ', l.title, ' - ', l.description, ' Provider: ', COALESCE(l.llm_provider, '')),
      1 - (l.embedding <=> query_embedding)
    FROM llm_projects l
    WHERE l.embedding IS NOT NULL
      AND 1 - (l.embedding <=> query_embedding) > match_threshold

    UNION ALL

    SELECT
      'certification'::text,
      c.id,
      concat('Certification: ', c.name, ' by ', c.issuer),
      1 - (c.embedding <=> query_embedding)
    FROM certifications c
    WHERE c.embedding IS NOT NULL
      AND 1 - (c.embedding <=> query_embedding) > match_threshold

    UNION ALL

    SELECT
      'github_content'::text,
      g.id,
      concat('GitHub Repo (', g.repo_name, '): ', g.content_text),
      1 - (g.embedding <=> query_embedding)
    FROM github_content g
    WHERE g.embedding IS NOT NULL
      AND 1 - (g.embedding <=> query_embedding) > match_threshold
  )
  ORDER BY similarity DESC
  LIMIT match_count;
END;
$function$;

GRANT EXECUTE ON FUNCTION public.match_portfolio_content(vector, double precision, integer) TO anon, authenticated, service_role;

-- Stop anonymous clients from inserting tracking and security log rows directly
DROP POLICY IF EXISTS "Anyone can log visitor activity" ON public.visitor_activity;
DROP POLICY IF EXISTS "Anyone can log login attempts" ON public.login_attempts;
DROP POLICY IF EXISTS "Anyone can log resume views" ON public.resume_analytics;
DROP POLICY IF EXISTS "Anyone can log waf events" ON public.waf_events;
DROP POLICY IF EXISTS "Service role can insert risk scores" ON public.risk_score_history;
DROP POLICY IF EXISTS "Service role can insert honeypot triggers" ON public.honeypot_triggers;

REVOKE INSERT ON TABLE public.visitor_activity FROM anon, authenticated;
REVOKE INSERT ON TABLE public.login_attempts FROM anon, authenticated;
REVOKE INSERT ON TABLE public.resume_analytics FROM anon, authenticated;
REVOKE INSERT ON TABLE public.waf_events FROM anon, authenticated;
REVOKE INSERT ON TABLE public.risk_score_history FROM anon, authenticated;
REVOKE INSERT ON TABLE public.honeypot_triggers FROM anon, authenticated;

-- Documentation bucket uploads/updates/deletes are owner-only
DROP POLICY IF EXISTS "documentation_auth_insert_20251024" ON storage.objects;
DROP POLICY IF EXISTS "documentation_auth_update_own_20251024" ON storage.objects;
DROP POLICY IF EXISTS "documentation_auth_delete_own_20251024" ON storage.objects;

CREATE POLICY "Owners can upload documentation"
ON storage.objects
FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'documentation' AND public.has_role(auth.uid(), 'owner'::public.app_role));

CREATE POLICY "Owners can update documentation files"
ON storage.objects
FOR UPDATE
TO authenticated
USING (bucket_id = 'documentation' AND public.has_role(auth.uid(), 'owner'::public.app_role))
WITH CHECK (bucket_id = 'documentation' AND public.has_role(auth.uid(), 'owner'::public.app_role));

CREATE POLICY "Owners can delete documentation files"
ON storage.objects
FOR DELETE
TO authenticated
USING (bucket_id = 'documentation' AND public.has_role(auth.uid(), 'owner'::public.app_role));

-- Point cron jobs at the shared secret stored in app_settings (never hardcode it here)
DO $$
DECLARE
  jid bigint;
BEGIN
  FOR jid IN
    SELECT jobid FROM cron.job
    WHERE command ILIKE '%cleanup-expired-blocks%'
       OR command ILIKE '%weekly-digest%'
  LOOP
    PERFORM cron.unschedule(jid);
  END LOOP;
END $$;

SELECT cron.schedule(
  'cleanup-expired-blocks-daily',
  '0 0 * * *',
  $$
  SELECT net.http_post(
    url := 'https://zipnokgishmmbuazegye.supabase.co/functions/v1/cleanup-expired-blocks',
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'x-cron-secret', COALESCE((SELECT value FROM public.app_settings WHERE key = 'cron_secret'), '')
    ),
    body := '{}'::jsonb
  );
  $$
);

SELECT cron.schedule(
  'weekly-digest-monday',
  '0 9 * * 1',
  $$
  SELECT net.http_post(
    url := 'https://zipnokgishmmbuazegye.supabase.co/functions/v1/weekly-digest',
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'x-cron-secret', COALESCE((SELECT value FROM public.app_settings WHERE key = 'cron_secret'), '')
    ),
    body := '{}'::jsonb
  );
  $$
);
