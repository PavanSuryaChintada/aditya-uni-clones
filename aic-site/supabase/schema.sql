-- =====================================================================
-- VEDA 2K26 · AI Agent Challenge (aic-site) - Supabase Schema & Seed
-- =====================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. PUBLIC READ CATALOG TABLES
CREATE TABLE IF NOT EXISTS public.aic_challenges (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  track_code TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  difficulty TEXT DEFAULT 'Day-2 Core',
  prize_pool TEXT DEFAULT '₹50,000',
  description TEXT NOT NULL,
  eval_focus TEXT[] DEFAULT '{}',
  sort_order INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS public.aic_leaderboard (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  team_code TEXT UNIQUE NOT NULL,
  team_name TEXT NOT NULL,
  agent_name TEXT NOT NULL,
  track_code TEXT NOT NULL,
  score NUMERIC(5, 2) DEFAULT 0,
  latency_ms INT DEFAULT 420,
  rank_order INT DEFAULT 0
);

-- 2. ALL DB-INTEGRATED SUBMISSION TABLES
CREATE TABLE IF NOT EXISTS public.aic_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  entry_ref TEXT UNIQUE NOT NULL DEFAULT ('VEDA-' || upper(substring(replace(gen_random_uuid()::text, '-', ''), 1, 6))),
  team_name TEXT NOT NULL,
  agent_name TEXT NOT NULL,
  leader_name TEXT NOT NULL,
  leader_email TEXT NOT NULL,
  leader_mobile TEXT NOT NULL,
  department TEXT NOT NULL,
  year_of_study TEXT NOT NULL,
  track_title TEXT NOT NULL,
  llm_provider TEXT DEFAULT 'Gemini / Vertex',
  agent_category TEXT DEFAULT 'Multi-Agent Workflow',
  autonomy_tier TEXT DEFAULT 'Human-in-the-Loop',
  team_size INT DEFAULT 3 CHECK (team_size BETWEEN 1 AND 5),
  frameworks_used TEXT[] DEFAULT '{}',
  eval_metrics TEXT[] DEFAULT '{}',
  readiness_score INT DEFAULT 8 CHECK (readiness_score BETWEEN 1 AND 10),
  github_url TEXT,
  live_demo_url TEXT,
  preferred_jury_date DATE,
  preferred_jury_time TIME,
  agent_accent_color TEXT DEFAULT '#E0916F',
  is_open_source BOOLEAN DEFAULT true,
  has_guardrails BOOLEAN DEFAULT true,
  need_mentor_review BOOLEAN DEFAULT false,
  architecture_notes TEXT NOT NULL,
  arch_pdf_url TEXT,
  arch_pdf_name TEXT,
  arch_pdf_size_bytes BIGINT,
  demo_deck_url TEXT,
  demo_deck_name TEXT,
  consent_accepted BOOLEAN NOT NULL DEFAULT true,
  status TEXT DEFAULT 'Submitted · Day-2 Evaluation',
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.aic_mentor_bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_ref TEXT UNIQUE NOT NULL DEFAULT ('MNT-' || upper(substring(replace(gen_random_uuid()::text, '-', ''), 1, 6))),
  team_name TEXT NOT NULL,
  leader_email TEXT NOT NULL,
  leader_mobile TEXT,
  topic TEXT DEFAULT 'Tool-Calling & Guardrails',
  preferred_date DATE,
  preferred_time TIME,
  urgency INT DEFAULT 3 CHECK (urgency BETWEEN 1 AND 5),
  question TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.aic_feedback (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_ref TEXT UNIQUE NOT NULL DEFAULT ('AFD-' || upper(substring(replace(gen_random_uuid()::text, '-', ''), 1, 6))),
  is_anonymous BOOLEAN DEFAULT false,
  full_name TEXT,
  email TEXT,
  rating INT DEFAULT 5 CHECK (rating BETWEEN 1 AND 5),
  nps_score INT DEFAULT 9 CHECK (nps_score BETWEEN 0 AND 10),
  liked_tags TEXT[] DEFAULT '{}',
  message TEXT NOT NULL,
  attachment_url TEXT,
  attachment_name TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.aic_newsletter (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  frequency TEXT DEFAULT 'Live Updates',
  topics TEXT[] DEFAULT '{Day-2 Finishes,Workshops}',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 3. ROW LEVEL SECURITY
DO $$
DECLARE t TEXT;
BEGIN
  FOREACH t IN ARRAY ARRAY['aic_challenges', 'aic_leaderboard'] LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY;', t);
    EXECUTE format('DROP POLICY IF EXISTS "public_read_%s" ON public.%I;', t, t);
    EXECUTE format('CREATE POLICY "public_read_%s" ON public.%I FOR SELECT TO anon, authenticated USING (true);', t, t);
  END LOOP;
END $$;

DO $$
DECLARE t TEXT;
BEGIN
  FOREACH t IN ARRAY ARRAY['aic_submissions', 'aic_mentor_bookings', 'aic_feedback', 'aic_newsletter'] LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY;', t);
    EXECUTE format('DROP POLICY IF EXISTS "public_insert_%s" ON public.%I;', t, t);
    EXECUTE format('CREATE POLICY "public_insert_%s" ON public.%I FOR INSERT TO anon, authenticated WITH CHECK (true);', t, t);
  END LOOP;
END $$;

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'aic-uploads',
  'aic-uploads',
  true,
  5242880,
  ARRAY[
    'image/jpeg', 'image/png', 'image/webp', 'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation'
  ]
)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "public_upload_aic" ON storage.objects;
CREATE POLICY "public_upload_aic" ON storage.objects FOR INSERT TO anon, authenticated WITH CHECK (bucket_id = 'aic-uploads');
DROP POLICY IF EXISTS "public_read_aic" ON storage.objects;
CREATE POLICY "public_read_aic" ON storage.objects FOR SELECT TO anon, authenticated USING (bucket_id = 'aic-uploads');

-- 4. IDEMPOTENT SEED DATA
INSERT INTO public.aic_challenges (track_code, title, category, difficulty, prize_pool, description, eval_focus, sort_order) VALUES
  ('AIC-01', 'Autonomous Research & Citation Agent', 'Reasoning', 'Day-2 Core', '₹60,000', 'Design an agent that decomposes complex queries, verifies sources, and outputs hallucination-free briefs.', ARRAY['Accuracy', 'Citation Traceability', 'Latency'], 1),
  ('AIC-02', 'Anti-Phishing Browser & Email Sentinel', 'Security', 'Flagship', '₹55,000', 'Build an agentic guardian that inspects URLs, DOM clones, and social-engineering tactics in real time.', ARRAY['Precision', 'Explainability', 'Zero False Trust'], 2),
  ('AIC-03', 'Smart Campus Operations Copilot', 'Automation', 'Day-2 Core', '₹50,000', 'Coordinate schedules, lab slots, help tickets, and circulars through safe multi-tool workflows.', ARRAY['Tool Reliability', 'UX Clarity', 'Safety'], 3),
  ('AIC-04', 'Codebase Debug & PR Verification Agent', 'DevTools', 'Advanced', '₹60,000', 'Autonomously reproduce failing tests, propose minimal patches, and verify diffs cleanly.', ARRAY['Pass@1', 'Diff Minimality', 'Speed'], 4)
ON CONFLICT (track_code) DO UPDATE SET description = EXCLUDED.description;

INSERT INTO public.aic_leaderboard (team_code, team_name, agent_name, track_code, score, latency_ms, rank_order) VALUES
  ('VEDA-101', 'Obsidian Minds', 'VeriCite v2', 'AIC-01', 94.60, 380, 1),
  ('VEDA-108', 'Sentinel Crew', 'PhishGuard AI', 'AIC-02', 92.10, 295, 2),
  ('VEDA-114', 'Agentic Owls', 'PatchPilot', 'AIC-04', 90.40, 510, 3),
  ('VEDA-122', 'Aditya Nova', 'CampusFlow', 'AIC-03', 88.75, 420, 4),
  ('VEDA-131', 'Vector Forge', 'CiteLoop', 'AIC-01', 86.20, 465, 5)
ON CONFLICT (team_code) DO UPDATE SET score = EXCLUDED.score, rank_order = EXCLUDED.rank_order;
