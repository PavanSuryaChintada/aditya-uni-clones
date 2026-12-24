-- =====================================================================
-- SABL / CEM Portal (sabl-site) - Supabase Schema & Seed Data
-- =====================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. PUBLIC READ CATALOG TABLES
CREATE TABLE IF NOT EXISTS public.sabl_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_code TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  club_name TEXT NOT NULL,
  department TEXT NOT NULL,
  category TEXT NOT NULL,
  event_date DATE NOT NULL,
  venue TEXT NOT NULL,
  expected_attendees INT DEFAULT 150,
  budget_inr NUMERIC(10, 2) DEFAULT 25000,
  approval_stage TEXT DEFAULT 'Approved',
  sort_order INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS public.sabl_clubs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  department TEXT NOT NULL,
  members_count INT DEFAULT 120,
  events_hosted INT DEFAULT 14,
  coordinator_name TEXT NOT NULL,
  sort_order INT DEFAULT 0
);

-- 2. ALL DB-INTEGRATED SUBMISSION TABLES
CREATE TABLE IF NOT EXISTS public.sabl_proposals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  proposal_ref TEXT UNIQUE NOT NULL DEFAULT ('CEM-' || upper(substring(replace(gen_random_uuid()::text, '-', ''), 1, 6))),
  event_title TEXT NOT NULL,
  club_name TEXT NOT NULL,
  department TEXT NOT NULL,
  category TEXT NOT NULL,
  organizer_name TEXT NOT NULL,
  organizer_email TEXT NOT NULL,
  organizer_mobile TEXT NOT NULL,
  venue_preference TEXT NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE,
  start_time TIME,
  end_time TIME,
  expected_attendees INT DEFAULT 120 CHECK (expected_attendees BETWEEN 10 AND 5000),
  estimated_budget NUMERIC(10, 2) DEFAULT 0,
  event_scope TEXT DEFAULT 'Intra-University',
  priority_level TEXT DEFAULT 'Standard',
  logistics_needed TEXT[] DEFAULT '{}',
  impact_score INT DEFAULT 8 CHECK (impact_score BETWEEN 1 AND 10),
  promo_url TEXT,
  poster_accent_color TEXT DEFAULT '#0F2D59',
  budget_required BOOLEAN DEFAULT true,
  certificates_issued BOOLEAN DEFAULT true,
  press_coverage BOOLEAN DEFAULT false,
  agenda_summary TEXT NOT NULL,
  proposal_pdf_url TEXT,
  proposal_pdf_name TEXT,
  proposal_pdf_size_bytes BIGINT,
  poster_url TEXT,
  poster_name TEXT,
  terms_accepted BOOLEAN NOT NULL DEFAULT true,
  approval_stage TEXT DEFAULT 'Submitted · Faculty Review',
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.sabl_feedback (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_ref TEXT UNIQUE NOT NULL DEFAULT ('SFDB-' || upper(substring(replace(gen_random_uuid()::text, '-', ''), 1, 6))),
  is_anonymous BOOLEAN DEFAULT false,
  full_name TEXT,
  email TEXT,
  event_name TEXT,
  role_type TEXT DEFAULT 'Student',
  rating INT DEFAULT 5 CHECK (rating BETWEEN 1 AND 5),
  nps_score INT DEFAULT 9 CHECK (nps_score BETWEEN 0 AND 10),
  liked_tags TEXT[] DEFAULT '{}',
  message TEXT NOT NULL,
  attachment_url TEXT,
  attachment_name TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.sabl_newsletter (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  frequency TEXT DEFAULT 'Weekly',
  topics TEXT[] DEFAULT '{Technical,Cultural}',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 3. ROW LEVEL SECURITY
DO $$
DECLARE t TEXT;
BEGIN
  FOREACH t IN ARRAY ARRAY['sabl_events', 'sabl_clubs'] LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY;', t);
    EXECUTE format('DROP POLICY IF EXISTS "public_read_%s" ON public.%I;', t, t);
    EXECUTE format('CREATE POLICY "public_read_%s" ON public.%I FOR SELECT TO anon, authenticated USING (true);', t, t);
  END LOOP;
END $$;

DO $$
DECLARE t TEXT;
BEGIN
  FOREACH t IN ARRAY ARRAY['sabl_proposals', 'sabl_feedback', 'sabl_newsletter'] LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY;', t);
    EXECUTE format('DROP POLICY IF EXISTS "public_insert_%s" ON public.%I;', t, t);
    EXECUTE format('CREATE POLICY "public_insert_%s" ON public.%I FOR INSERT TO anon, authenticated WITH CHECK (true);', t, t);
  END LOOP;
END $$;

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'sabl-uploads',
  'sabl-uploads',
  true,
  5242880,
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "public_upload_sabl" ON storage.objects;
CREATE POLICY "public_upload_sabl" ON storage.objects FOR INSERT TO anon, authenticated WITH CHECK (bucket_id = 'sabl-uploads');
DROP POLICY IF EXISTS "public_read_sabl" ON storage.objects;
CREATE POLICY "public_read_sabl" ON storage.objects FOR SELECT TO anon, authenticated USING (bucket_id = 'sabl-uploads');

-- 4. IDEMPOTENT SEED DATA
INSERT INTO public.sabl_events (event_code, title, club_name, department, category, event_date, venue, expected_attendees, budget_inr, approval_stage, sort_order) VALUES
  ('EVT-501', 'Colours 2027 Annual Fest', 'Student Cultural Council', 'University Wide', 'Cultural', '2027-02-14', 'Open Air Theatre', 3200, 450000, 'Approved', 1),
  ('EVT-502', 'AI Builders Summit', 'Owl Code Club', 'CSE', 'Technical', '2027-01-22', 'Main Auditorium', 650, 85000, 'Dean Review', 2),
  ('EVT-503', 'National Robotics Expo', 'RoboMakers Guild', 'ECE & Mech', 'Technical', '2027-01-29', 'Innovation Arena', 480, 120000, 'Approved', 3),
  ('EVT-504', 'NSS Mega Blood & Health Camp', 'NSS Units 2 & 7', 'Campus Wellness', 'Social', '2027-01-12', 'Health Pavilion', 900, 42000, 'Approved', 4),
  ('EVT-505', 'Startup Pitch Conclave', 'E-Cell Aditya', 'School of Business', 'Entrepreneurship', '2027-02-04', 'Seminar Hall A', 280, 60000, 'HOD Endorsed', 5),
  ('EVT-506', 'Inter-Uni Athletics Meet', 'Sports Council', 'Physical Ed', 'Sports', '2027-02-20', 'Olympic Grounds', 1100, 175000, 'Faculty Review', 6)
ON CONFLICT (event_code) DO UPDATE SET approval_stage = EXCLUDED.approval_stage;

INSERT INTO public.sabl_clubs (slug, name, department, members_count, events_hosted, coordinator_name, sort_order) VALUES
  ('owl-code', 'Owl Code Club', 'CSE & IT', 420, 28, 'Dr. K. V. Rao', 1),
  ('e-cell', 'E-Cell Aditya', 'School of Business', 260, 19, 'Dr. R. Madhavi', 2),
  ('nss-units', 'NSS Units 2 & 7', 'University Wide', 680, 34, 'Dr. G. Suresh', 3),
  ('robomakers', 'RoboMakers Guild', 'ECE & Mechanical', 195, 16, 'Dr. A. Ramesh', 4)
ON CONFLICT (slug) DO UPDATE SET members_count = EXCLUDED.members_count;
