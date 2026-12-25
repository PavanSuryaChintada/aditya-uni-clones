-- =====================================================================
-- AGKC Season 2 (aitam-agkc-site) - Supabase Schema & Seed Data
-- AITAM's Go Karting Championship (agkc.aitamtekkali.site)
-- =====================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. PUBLIC READ CATALOG TABLES
CREATE TABLE IF NOT EXISTS public.agkc_timeline (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sno INT UNIQUE NOT NULL,
  event_name TEXT NOT NULL,
  event_date_label TEXT NOT NULL,
  sort_order INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS public.agkc_faqs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  faq_key TEXT UNIQUE NOT NULL,
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  sort_order INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS public.agkc_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_code TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  round_type TEXT NOT NULL,
  points INT DEFAULT 100,
  summary TEXT NOT NULL,
  sort_order INT DEFAULT 0
);

-- 2. ALL DB-INTEGRATED SUBMISSION TABLES
CREATE TABLE IF NOT EXISTS public.agkc_registrations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reg_ref TEXT UNIQUE NOT NULL DEFAULT ('AGKC-' || upper(substring(replace(gen_random_uuid()::text, '-', ''), 1, 6))),
  category TEXT NOT NULL CHECK (category IN ('Combustion', 'Electric')),
  team_name TEXT NOT NULL,
  kart_number TEXT,
  college_name TEXT NOT NULL,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  captain_name TEXT NOT NULL,
  captain_email TEXT NOT NULL,
  captain_mobile TEXT NOT NULL,
  driver_name TEXT NOT NULL,
  driver_license_no TEXT,
  faculty_advisor TEXT,
  advisor_mobile TEXT,
  team_size INT DEFAULT 12 CHECK (team_size BETWEEN 5 AND 30),
  powertrain_spec TEXT,
  tshirt_size TEXT DEFAULT 'L',
  registration_fee NUMERIC(10, 2) DEFAULT 20000,
  payment_ref TEXT,
  arrival_date DATE,
  arrival_time TIME,
  addons_needed TEXT[] DEFAULT '{}',
  experience_rating INT DEFAULT 6 CHECK (experience_rating BETWEEN 1 AND 10),
  livery_color TEXT DEFAULT '#1AB69D',
  social_url TEXT,
  accommodation_needed BOOLEAN DEFAULT true,
  pit_power_needed BOOLEAN DEFAULT true,
  whatsapp_updates BOOLEAN DEFAULT true,
  notes TEXT,
  design_report_url TEXT,
  design_report_name TEXT,
  design_report_size_bytes BIGINT,
  receipt_url TEXT,
  receipt_name TEXT,
  id_doc_url TEXT,
  id_doc_name TEXT,
  rules_accepted BOOLEAN NOT NULL DEFAULT true,
  status TEXT DEFAULT 'Submitted · Pending Verification',
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.agkc_inquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_ref TEXT UNIQUE NOT NULL DEFAULT ('AGKQ-' || upper(substring(replace(gen_random_uuid()::text, '-', ''), 1, 6))),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  mobile TEXT,
  college_name TEXT,
  topic TEXT DEFAULT 'Registration & Fee',
  urgency INT DEFAULT 3 CHECK (urgency BETWEEN 1 AND 5),
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.agkc_newsletter (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  category_interest TEXT DEFAULT 'Both',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 3. ROW LEVEL SECURITY
DO $$
DECLARE t TEXT;
BEGIN
  FOREACH t IN ARRAY ARRAY['agkc_timeline', 'agkc_faqs', 'agkc_events'] LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY;', t);
    EXECUTE format('DROP POLICY IF EXISTS "public_read_%s" ON public.%I;', t, t);
    EXECUTE format('CREATE POLICY "public_read_%s" ON public.%I FOR SELECT TO anon, authenticated USING (true);', t, t);
  END LOOP;
END $$;

DO $$
DECLARE t TEXT;
BEGIN
  FOREACH t IN ARRAY ARRAY['agkc_registrations', 'agkc_inquiries', 'agkc_newsletter'] LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY;', t);
    EXECUTE format('DROP POLICY IF EXISTS "public_insert_%s" ON public.%I;', t, t);
    EXECUTE format('CREATE POLICY "public_insert_%s" ON public.%I FOR INSERT TO anon, authenticated WITH CHECK (true);', t, t);
  END LOOP;
END $$;

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'agkc-uploads',
  'agkc-uploads',
  true,
  5242880,
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "public_upload_agkc" ON storage.objects;
CREATE POLICY "public_upload_agkc" ON storage.objects FOR INSERT TO anon, authenticated WITH CHECK (bucket_id = 'agkc-uploads');
DROP POLICY IF EXISTS "public_read_agkc" ON storage.objects;
CREATE POLICY "public_read_agkc" ON storage.objects FOR SELECT TO anon, authenticated USING (bucket_id = 'agkc-uploads');

-- 4. IDEMPOTENT SEED DATA (Exact match to screenshots!)
INSERT INTO public.agkc_timeline (sno, event_name, event_date_label, sort_order) VALUES
  (1, 'Registration Closing Date', '05th - January - 2025', 1),
  (2, 'Virtuals', '01st - February - 2025', 2),
  (3, 'Release of Check-List', '05th - February - 2025', 3),
  (4, 'Accomodation Confirmation', '15th - February - 2025', 4),
  (5, 'Dynamic Round Starts', '04th - March - 2025', 5),
  (6, 'Dynamic Round Ends', '07th - March - 2025', 6)
ON CONFLICT (sno) DO UPDATE SET event_name = EXCLUDED.event_name, event_date_label = EXCLUDED.event_date_label;

INSERT INTO public.agkc_faqs (faq_key, question, answer, sort_order) VALUES
  ('f1', 'How do I register for the Championship?', 'Registration can be done online through our website. Visit the Registration page and follow the instructions to complete the registration process. A registration fee of ₹20,000/- must be paid to confirm your participation.', 1),
  ('f2', 'What is the schedule for the Championship?', 'Registration closes on 05th January 2025, Virtuals on 01st February 2025, Check-List release on 05th February 2025, and Dynamic Rounds take place on campus from 04th to 07th March 2025.', 2),
  ('f3', 'Do we have an accommodation Facility on the Campus?', 'Yes! AITAM provides safe on-campus hostel accommodation and dining for outstation teams. Confirmation closes on 15th February 2025 — enable the Accommodation toggle while registering.', 3)
ON CONFLICT (faq_key) DO UPDATE SET question = EXCLUDED.question, answer = EXCLUDED.answer;

INSERT INTO public.agkc_events (event_code, title, round_type, points, summary, sort_order) VALUES
  ('TI-01', 'Technical Inspection & Brake Test', 'Static / Safety', 100, 'Mandatory chassis, kill-switch, firewall, ergonomics, and dynamic brake lock verification.', 1),
  ('DR-02', 'Acceleration & Skidpad', 'Dynamic', 150, '75-meter straight-line launch speed test followed by lateral grip figure-8 skidpad.', 2),
  ('DR-03', 'Autocross Time Trial', 'Dynamic', 200, 'Single-kart timed sprint through chicanes, hairpins, and technical slaloms.', 3),
  ('DR-04', 'Endurance & Fuel/Battery Efficiency', 'Dynamic · Finale', 400, 'Wheel-to-wheel endurance laps testing reliability, thermal management, and driver consistency.', 4)
ON CONFLICT (event_code) DO UPDATE SET summary = EXCLUDED.summary;
