-- =====================================================================
-- AITAM Examinations Portal (aitam-exams-site)
-- Supabase Schema & Seed Data (exams.aitamtekkali.site)
-- Safe phishing-awareness demo: NO passwords stored in DB.
-- =====================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS public.exams_notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  published_label TEXT NOT NULL,
  is_new BOOLEAN DEFAULT true,
  sort_order INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS public.exams_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  req_ref TEXT UNIQUE NOT NULL DEFAULT ('EXR-' || upper(substring(replace(gen_random_uuid()::text, '-', ''), 1, 6))),
  request_type TEXT NOT NULL,
  student_name TEXT NOT NULL,
  roll_number TEXT NOT NULL,
  email TEXT NOT NULL,
  mobile TEXT,
  regulation TEXT DEFAULT 'AR23',
  semester TEXT DEFAULT 'I Sem',
  subject_details TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.exams_inquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_ref TEXT UNIQUE NOT NULL DEFAULT ('EXQ-' || upper(substring(replace(gen_random_uuid()::text, '-', ''), 1, 6))),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  mobile TEXT,
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE public.exams_notifications ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "public_read_exams_notifications" ON public.exams_notifications;
CREATE POLICY "public_read_exams_notifications" ON public.exams_notifications FOR SELECT TO anon, authenticated USING (true);

ALTER TABLE public.exams_requests ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "public_insert_exams_requests" ON public.exams_requests;
CREATE POLICY "public_insert_exams_requests" ON public.exams_requests FOR INSERT TO anon, authenticated WITH CHECK (true);

ALTER TABLE public.exams_inquiries ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "public_insert_exams_inquiries" ON public.exams_inquiries;
CREATE POLICY "public_insert_exams_inquiries" ON public.exams_inquiries FOR INSERT TO anon, authenticated WITH CHECK (true);

INSERT INTO public.exams_notifications (code, title, category, published_label, is_new, sort_order) VALUES
  ('NOT-1', 'B.Tech I Semester Reg & Supply (AR22) Notification Jan-2027.', 'B.Tech', 'Dec 2026', true, 1),
  ('NOT-2', 'MBA I Semester Reg & Supply (AR25, AR22) Not. & Timetable Jan-2027', 'MBA', 'Dec 2026', true, 2),
  ('NOT-3', 'I BBA I Sem Reg & Supply (AR25) Not. & Timetable Jan-2027', 'BBA', 'Dec 2026', true, 3)
ON CONFLICT (code) DO UPDATE SET title = EXCLUDED.title;
