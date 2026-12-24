-- =====================================================================
-- Aditya University EventPulse (events-site) - Supabase Schema
-- =====================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. PUBLIC READ: Upcoming Events Catalog
CREATE TABLE IF NOT EXISTS public.events_catalog (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  tagline TEXT NOT NULL,
  description TEXT,
  category TEXT NOT NULL,
  event_date DATE NOT NULL,
  event_time TEXT,
  location TEXT NOT NULL,
  location_type TEXT NOT NULL DEFAULT 'In-person',
  portal_url TEXT NOT NULL,
  image_url TEXT NOT NULL,
  price TEXT NOT NULL DEFAULT 'Free',
  attendees INT DEFAULT 0,
  capacity INT DEFAULT 0,
  featured BOOLEAN NOT NULL DEFAULT true,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

INSERT INTO public.events_catalog
  (id, title, tagline, description, category, event_date, event_time, location, location_type, portal_url, image_url, price, attendees, capacity, featured, sort_order)
VALUES
  ('evt-veda', 'VEDA - National Level Tech Fest', 'Think. Create. Present. Innovate. Inspire.', 'VEDA is the premier national-level technological, entrepreneurial, and student innovation symposium organized by Aditya University.', 'Technology', '2026-09-11', '09:00 AM - 05:30 PM IST', 'Aditya University Campus, Surampalem, Andhra Pradesh', 'In-person', 'https://veda.adityauniversity.in/', 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80', 'Free', 3850, 5000, true, 1),
  ('evt-colours-2027', 'Colours 2027 - National Youth Festival', 'The Grand Annual Youth, Cultural & Sports Extravaganza.', 'Colours 2027 is Aditya University''s flagship national youth festival celebrated every year.', 'Culture', '2027-01-09', '10:00 AM - 10:00 PM IST', 'Aditya University Stadium & Grounds, Surampalem', 'In-person', 'https://colours.adityauniversity.in/', 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80', 'Free', 18500, 25000, true, 2),
  ('evt-forensithon', 'Forensithon - Forensic Science & Cyber Forensics Hackathon', 'Decode Clues. Analyze Evidence. Solve the Investigation.', 'Forensithon is a premier national cyber forensics and crime scene investigation hackathon hosted by Aditya University.', 'Technology', '2026-12-10', '09:00 AM - 06:00 PM IST', 'School of Forensic Sciences, Aditya University, Surampalem', 'In-person', 'https://events.adityauniversity.in/forensithon/', 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80', 'Free', 1450, 2000, true, 3)
ON CONFLICT (id) DO NOTHING;

-- 2. PUBLIC WRITE ONLY: Saved event interest logs
CREATE TABLE IF NOT EXISTS public.events_saved_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id TEXT NOT NULL,
  action TEXT NOT NULL CHECK (action IN ('saved', 'removed')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.events_catalog ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.events_saved_logs ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read events_catalog" ON public.events_catalog;
CREATE POLICY "Public read events_catalog"
  ON public.events_catalog FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Public insert events_saved_logs" ON public.events_saved_logs;
CREATE POLICY "Public insert events_saved_logs"
  ON public.events_saved_logs FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);
