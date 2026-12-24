-- =====================================================================
-- Aditya University AURA AI Demo - Safe Supabase Schema (NO Credentials)
-- Strictly non-sensitive demo interactions, feedback, prompts & support
-- =====================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. PUBLIC READ SAFETY TIPS / DEMO PROMPTS
CREATE TABLE IF NOT EXISTS public.aura_safety_tips (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tip_key TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  description TEXT NOT NULL,
  sort_order INT DEFAULT 0
);

-- 2. NON-SENSITIVE DB-INTEGRATED SUBMISSION TABLES
CREATE TABLE IF NOT EXISTS public.aura_demo_prompts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  prompt_ref TEXT UNIQUE NOT NULL DEFAULT ('AURA-' || upper(substring(replace(gen_random_uuid()::text, '-', ''), 1, 6))),
  category TEXT NOT NULL DEFAULT 'Campus Info',
  model_mode TEXT DEFAULT 'Balanced Assistant',
  creativity_level NUMERIC(3, 2) DEFAULT 0.60,
  safe_mode BOOLEAN DEFAULT true,
  prompt_text TEXT NOT NULL,
  response_preview TEXT NOT NULL,
  rating INT DEFAULT 5 CHECK (rating BETWEEN 1 AND 5),
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.aura_feedback (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_ref TEXT UNIQUE NOT NULL DEFAULT ('AFDB-' || upper(substring(replace(gen_random_uuid()::text, '-', ''), 1, 6))),
  is_anonymous BOOLEAN DEFAULT false,
  display_name TEXT,
  email TEXT,
  role_type TEXT DEFAULT 'Student',
  category TEXT DEFAULT 'UI / Demo Feedback',
  features_liked TEXT[] DEFAULT '{}',
  rating INT DEFAULT 5 CHECK (rating BETWEEN 1 AND 5),
  nps_score INT DEFAULT 9 CHECK (nps_score BETWEEN 0 AND 10),
  theme_accent_color TEXT DEFAULT '#E38559',
  preferred_session_date DATE,
  preferred_session_time TIME,
  reference_url TEXT,
  message TEXT NOT NULL,
  attachment_url TEXT,
  attachment_name TEXT,
  attachment_size_bytes BIGINT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.aura_support_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_ref TEXT UNIQUE NOT NULL DEFAULT ('ASUP-' || upper(substring(replace(gen_random_uuid()::text, '-', ''), 1, 6))),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  mobile TEXT,
  issue_type TEXT DEFAULT 'General Question',
  priority INT DEFAULT 3 CHECK (priority BETWEEN 1 AND 5),
  subject TEXT NOT NULL,
  description TEXT NOT NULL,
  notify_email BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.aura_newsletter (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  display_name TEXT,
  frequency TEXT DEFAULT 'Weekly',
  topics TEXT[] DEFAULT '{Phishing Safety,Aura AI}',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 3. ROW LEVEL SECURITY
ALTER TABLE public.aura_safety_tips ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "public_read_aura_safety_tips" ON public.aura_safety_tips;
CREATE POLICY "public_read_aura_safety_tips" ON public.aura_safety_tips FOR SELECT TO anon, authenticated USING (true);

DO $$
DECLARE t TEXT;
BEGIN
  FOREACH t IN ARRAY ARRAY[
    'aura_demo_prompts', 'aura_feedback', 'aura_support_requests', 'aura_newsletter'
  ] LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY;', t);
    EXECUTE format('DROP POLICY IF EXISTS "public_insert_%s" ON public.%I;', t, t);
    EXECUTE format('CREATE POLICY "public_insert_%s" ON public.%I FOR INSERT TO anon, authenticated WITH CHECK (true);', t, t);
  END LOOP;
END $$;

-- Storage bucket for optional feedback attachments
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'aura-uploads',
  'aura-uploads',
  true,
  5242880,
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'application/pdf']
)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "public_upload_aura" ON storage.objects;
CREATE POLICY "public_upload_aura" ON storage.objects FOR INSERT TO anon, authenticated WITH CHECK (bucket_id = 'aura-uploads');
DROP POLICY IF EXISTS "public_read_aura" ON storage.objects;
CREATE POLICY "public_read_aura" ON storage.objects FOR SELECT TO anon, authenticated USING (bucket_id = 'aura-uploads');

-- 4. IDEMPOTENT SEED DATA
INSERT INTO public.aura_safety_tips (tip_key, title, category, description, sort_order) VALUES
  ('url-spell', 'Inspect Every Letter of the Domain', 'URL Verification', 'Phishing clones often swap or drop one letter (e.g., adityauniversty.in vs official adityauniversity.in). Always check before signing in.', 1),
  ('tls-not-enough', 'A Padlock Does Not Mean Official', 'Security Myth', 'Modern fake sites can also have HTTPS padlocks. The padlock only proves encryption, not that the domain belongs to Aditya University.', 2),
  ('no-real-pw', 'Never Reuse Campus Passwords', 'Account Hygiene', 'Avoid reusing your university login password across demo portals, apps, or third-party websites.', 3),
  ('bookmark-official', 'Bookmark Official Subdomains', 'Best Practice', 'Save https://aura.adityauniversity.in directly in your bookmarks instead of clicking forwarded links from chats or emails.', 4)
ON CONFLICT (tip_key) DO UPDATE SET title = EXCLUDED.title, description = EXCLUDED.description;
