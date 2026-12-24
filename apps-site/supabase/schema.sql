-- =====================================================================
-- Aditya University Campus Apps - Supabase Schema
-- =====================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. PUBLIC READ: Campus Apps Suite Catalog
CREATE TABLE IF NOT EXISTS public.apps_catalog (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  tag TEXT NOT NULL,
  role TEXT NOT NULL,
  accent TEXT NOT NULL,
  logo_url TEXT,
  play_url TEXT,
  appstore_url TEXT,
  blurb TEXT NOT NULL,
  sort_order INT NOT NULL DEFAULT 0
);

INSERT INTO public.apps_catalog (slug, name, tag, role, accent, logo_url, play_url, appstore_url, blurb, sort_order)
VALUES
  ('aura', 'Aura', 'Productivity', 'AI Assistant', '#0C3E7E', '/images/aura.png', 'https://play.google.com/store/apps/details?id=com.adityauniversity.aura', NULL, 'AI assistant for learning, research, presentations, and everyday productivity. Built to help students, faculty, and professionals get answers faster.', 1),
  ('techtrack', 'TechTrack', 'Tracking', 'Student Monitoring', '#263238', '/images/techtrack.png', 'https://play.google.com/store/apps/details?id=com.adityauniversity.techtrack', NULL, 'Attendance, coding progress and contest performance in one place — so you always know where you stand.', 2),
  ('echo', 'ECHO', 'Communication', 'Communication Improvement', '#B8912F', '/images/echo.png', 'https://play.google.com/store/apps/details?id=com.adityauniversity.echo', NULL, 'Listening, speaking, reading and writing practice with structured levels and instant feedback on every attempt.', 3),
  ('dotlens', 'DoT Lens', 'Student Insights', 'Student Monitoring', '#8d6e63', '/images/dotlens-icon.png', 'https://play.google.com/store/apps/details?id=com.adityauniversity.dotlens', NULL, 'A smart student monitoring app that helps teachers and parents understand student progress, performance, attendance, and overall academic activity.', 4),
  ('pathchecker', 'Path Checker', 'Bus Tracking', 'Student Bus Tracking', '#607d8b', '/images/path_checker.png', NULL, NULL, 'Track student buses in real time and stay updated on bus routes, locations, and student transportation.', 5),
  ('hostel', 'Hostel', 'Attendance Tracking', 'Student Attendance Tracking', '#424242', NULL, NULL, NULL, 'Track student hostel attendance and monitor daily attendance records in one place.', 6)
ON CONFLICT (slug) DO NOTHING;

-- 2. PUBLIC WRITE ONLY (PII protected): Account deletion requests
CREATE TABLE IF NOT EXISTS public.apps_delete_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  app_slug TEXT NOT NULL,
  app_name TEXT NOT NULL,
  identifier TEXT NOT NULL,
  reason TEXT,
  status TEXT NOT NULL DEFAULT 'pending_review',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.apps_catalog ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.apps_delete_requests ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read apps_catalog" ON public.apps_catalog;
CREATE POLICY "Public read apps_catalog"
  ON public.apps_catalog FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Public insert apps_delete_requests" ON public.apps_delete_requests;
CREATE POLICY "Public insert apps_delete_requests"
  ON public.apps_delete_requests FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);
