-- =====================================================================
-- Aditya University Blood Donation Site - Complete Supabase Schema
-- =====================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. PUBLIC READ: Live stats summary
CREATE TABLE IF NOT EXISTS public.bd_live_stats (
  id INT PRIMARY KEY CHECK (id = 1),
  donors_count INT NOT NULL DEFAULT 0,
  blood_camps_count INT NOT NULL DEFAULT 0,
  lives_saved_label TEXT NOT NULL DEFAULT '16K',
  blood_units_count INT NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

INSERT INTO public.bd_live_stats (id, donors_count, blood_camps_count, lives_saved_label, blood_units_count)
VALUES (1, 0, 0, '16K', 0)
ON CONFLICT (id) DO NOTHING;

-- 2. PUBLIC READ: Blood donation events / drives
CREATE TABLE IF NOT EXISTS public.bd_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  event_name TEXT NOT NULL,
  venue TEXT,
  event_date DATE,
  image_url TEXT NOT NULL,
  is_featured BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

INSERT INTO public.bd_events (slug, event_name, venue, event_date, image_url, is_featured)
VALUES
  ('campus-blood-donation-camp', 'Campus Blood Donation Camp', 'Aditya University Main Block', '2026-02-14', '/media/event1.png', false),
  ('annual-nss-blood-drive', 'Annual NSS Blood Drive', 'Aditya University Auditorium', '2026-03-08', '/media/event2.jpg', false),
  ('aditya-blood-heroes-drive', 'Aditya Blood Heroes Drive', 'Surampalem Campus', '2026-04-22', '/media/event5.jpg', false)
ON CONFLICT (slug) DO NOTHING;

-- 3. PUBLIC WRITE ONLY (PII protected): Donor registrations
CREATE TABLE IF NOT EXISTS public.bd_donor_registrations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  role TEXT NOT NULL CHECK (role IN ('student', 'staff')),
  full_name TEXT NOT NULL,
  roll_or_emp_id TEXT NOT NULL,
  college TEXT NOT NULL,
  blood_group TEXT NOT NULL CHECK (blood_group IN ('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-')),
  phone TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'registered',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 4. PUBLIC WRITE ONLY (PII protected): Contact messages
CREATE TABLE IF NOT EXISTS public.bd_contact_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 5. PUBLIC WRITE ONLY: OTP send request logs
CREATE TABLE IF NOT EXISTS public.bd_otp_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  phone TEXT NOT NULL,
  purpose TEXT NOT NULL DEFAULT 'donor_registration',
  status TEXT NOT NULL DEFAULT 'pending_sms_provider',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Automatically bump donors_count when a new donor registers
CREATE OR REPLACE FUNCTION public.bd_increment_donor_count()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  UPDATE public.bd_live_stats
  SET donors_count = donors_count + 1,
      updated_at = now()
  WHERE id = 1;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_bd_increment_donor_count ON public.bd_donor_registrations;
CREATE TRIGGER trg_bd_increment_donor_count
AFTER INSERT ON public.bd_donor_registrations
FOR EACH ROW
EXECUTE FUNCTION public.bd_increment_donor_count();

-- Row Level Security
ALTER TABLE public.bd_live_stats ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bd_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bd_donor_registrations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bd_contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bd_otp_requests ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read bd_live_stats" ON public.bd_live_stats;
CREATE POLICY "Public read bd_live_stats"
  ON public.bd_live_stats FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Public read bd_events" ON public.bd_events;
CREATE POLICY "Public read bd_events"
  ON public.bd_events FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Public insert bd_donor_registrations" ON public.bd_donor_registrations;
CREATE POLICY "Public insert bd_donor_registrations"
  ON public.bd_donor_registrations FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

DROP POLICY IF EXISTS "Public insert bd_contact_messages" ON public.bd_contact_messages;
CREATE POLICY "Public insert bd_contact_messages"
  ON public.bd_contact_messages FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

DROP POLICY IF EXISTS "Public insert bd_otp_requests" ON public.bd_otp_requests;
CREATE POLICY "Public insert bd_otp_requests"
  ON public.bd_otp_requests FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);
