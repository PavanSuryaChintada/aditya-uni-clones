-- =====================================================================
-- AITAM Alumni Association (aitam-alumni-site)
-- Supabase Schema & Seed Data (alumni.aitamtekkali.site)
-- Safe phishing-awareness demo: NO passwords stored in DB.
-- =====================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. PUBLIC READ CATALOG TABLES
CREATE TABLE IF NOT EXISTS public.alumni_news (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  published_label TEXT NOT NULL,
  is_new BOOLEAN DEFAULT false,
  summary TEXT,
  sort_order INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS public.alumni_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_code TEXT UNIQUE NOT NULL,
  month_label TEXT NOT NULL,
  day_label TEXT NOT NULL,
  badge TEXT DEFAULT 'PAST',
  title TEXT NOT NULL,
  venue TEXT NOT NULL,
  sort_order INT DEFAULT 0
);

-- 2. SUBMISSION TABLES (NO CREDENTIALS / PASSWORDS)
CREATE TABLE IF NOT EXISTS public.alumni_registrations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  member_ref TEXT UNIQUE NOT NULL DEFAULT ('ALM-' || upper(substring(replace(gen_random_uuid()::text, '-', ''), 1, 6))),
  full_name TEXT NOT NULL,
  roll_number TEXT,
  batch_year INT NOT NULL CHECK (batch_year BETWEEN 1995 AND 2030),
  department TEXT NOT NULL,
  degree TEXT DEFAULT 'B.Tech',
  email TEXT NOT NULL,
  mobile TEXT NOT NULL,
  current_role TEXT,
  company TEXT,
  city TEXT NOT NULL,
  country TEXT DEFAULT 'India',
  chapter TEXT DEFAULT 'Hyderabad Chapter',
  linkedin_url TEXT,
  willing_to_mentor BOOLEAN DEFAULT false,
  willing_to_recruit BOOLEAN DEFAULT false,
  bio TEXT,
  photo_url TEXT,
  photo_name TEXT,
  photo_size_bytes BIGINT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.alumni_engagements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  eng_ref TEXT UNIQUE NOT NULL DEFAULT ('ALE-' || upper(substring(replace(gen_random_uuid()::text, '-', ''), 1, 6))),
  engagement_type TEXT NOT NULL,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  mobile TEXT,
  batch_year TEXT,
  company_or_chapter TEXT,
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.alumni_feedback (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  fb_ref TEXT UNIQUE NOT NULL DEFAULT ('ALF-' || upper(substring(replace(gen_random_uuid()::text, '-', ''), 1, 6))),
  full_name TEXT,
  email TEXT,
  rating INT DEFAULT 5 CHECK (rating BETWEEN 1 AND 5),
  category TEXT DEFAULT 'Portal Experience',
  comments TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 3. ROW LEVEL SECURITY
DO $$
DECLARE t TEXT;
BEGIN
  FOREACH t IN ARRAY ARRAY['alumni_news', 'alumni_events'] LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY;', t);
    EXECUTE format('DROP POLICY IF EXISTS "public_read_%s" ON public.%I;', t, t);
    EXECUTE format('CREATE POLICY "public_read_%s" ON public.%I FOR SELECT TO anon, authenticated USING (true);', t, t);
  END LOOP;
END $$;

DO $$
DECLARE t TEXT;
BEGIN
  FOREACH t IN ARRAY ARRAY['alumni_registrations', 'alumni_engagements', 'alumni_feedback'] LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY;', t);
    EXECUTE format('DROP POLICY IF EXISTS "public_insert_%s" ON public.%I;', t, t);
    EXECUTE format('CREATE POLICY "public_insert_%s" ON public.%I FOR INSERT TO anon, authenticated WITH CHECK (true);', t, t);
  END LOOP;
END $$;

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'alumni-uploads',
  'alumni-uploads',
  true,
  5242880,
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'application/pdf']
)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "public_upload_alumni" ON storage.objects;
CREATE POLICY "public_upload_alumni" ON storage.objects FOR INSERT TO anon, authenticated WITH CHECK (bucket_id = 'alumni-uploads');
DROP POLICY IF EXISTS "public_read_alumni" ON storage.objects;
CREATE POLICY "public_read_alumni" ON storage.objects FOR SELECT TO anon, authenticated USING (bucket_id = 'alumni-uploads');

-- 4. SEED DATA (EXACT MATCH TO SCREENSHOTS)
INSERT INTO public.alumni_news (slug, title, published_label, is_new, summary, sort_order) VALUES
  ('n1', 'Cordial Invitation to Senior Alumni (2005–2020 Batches) – AITAM Silver...', '19 Dec 2026', true, 'Join us on campus for the Silver Jubilee celebrations and senior alumni reunion.', 1),
  ('n2', 'AITAM Director to Interact with Alumni Worldwide Through Zoom on...', '5 Dec 2026', false, 'Global interactive town hall connecting chapters across India, USA, Europe, and APAC.', 2),
  ('n3', 'Silver Jubilee Valedictory Ceremony – 19 December 2026...', '23 Nov 2026', false, 'Grand valedictory program honoring founding batches and distinguished achievers.', 3),
  ('n4', 'AVISHKAR SEASON 4 NATIONAL LEVEL HACKATHON', '13 Nov 2026', false, '48-hour national level hackathon inviting alumni mentors and judges.', 4),
  ('n5', 'ISTE AP BEST ENGINEERING COLLEGE AWARD-2026', '9 Nov 2026', false, 'AITAM Tekkali honored with the ISTE Andhra Pradesh Best Engineering College Award.', 5)
ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, published_label = EXCLUDED.published_label, is_new = EXCLUDED.is_new;

INSERT INTO public.alumni_events (event_code, month_label, day_label, badge, title, venue, sort_order) VALUES
  ('ev1', 'DEC', '19', 'PAST', 'Silver Jubilee Valedictory Ceremony – 19 December 202...', 'AITAM CAMPUS, TEKKALI', 1),
  ('ev2', 'MAY', '16', 'PAST', 'Silver Jubilee Overseas Alumni Meetup – USA', 'University of Nevada, Las Vegas', 2)
ON CONFLICT (event_code) DO UPDATE SET title = EXCLUDED.title, venue = EXCLUDED.venue;
