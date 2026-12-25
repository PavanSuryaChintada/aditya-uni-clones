-- =====================================================================
-- AITAM Digital Room Management Portal (aitam-classroom-site)
-- Supabase Schema & Seed Data (classroom.aitamtekkali.site)
-- Safe phishing-awareness demo: NO passwords stored in DB.
-- =====================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS public.classroom_rooms (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  room_code TEXT UNIQUE NOT NULL,
  block_name TEXT NOT NULL,
  room_type TEXT NOT NULL,
  capacity INT DEFAULT 60,
  status TEXT DEFAULT 'Available'
);

CREATE TABLE IF NOT EXISTS public.classroom_bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_ref TEXT UNIQUE NOT NULL DEFAULT ('CRM-' || upper(substring(replace(gen_random_uuid()::text, '-', ''), 1, 6))),
  requester_name TEXT NOT NULL,
  department TEXT DEFAULT 'CSE',
  email TEXT NOT NULL,
  room_code TEXT NOT NULL,
  booking_date DATE NOT NULL,
  time_slot TEXT NOT NULL,
  purpose TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.classroom_inquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_ref TEXT UNIQUE NOT NULL DEFAULT ('CRQ-' || upper(substring(replace(gen_random_uuid()::text, '-', ''), 1, 6))),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  department TEXT,
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE public.classroom_rooms ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "public_read_classroom_rooms" ON public.classroom_rooms;
CREATE POLICY "public_read_classroom_rooms" ON public.classroom_rooms FOR SELECT TO anon, authenticated USING (true);

ALTER TABLE public.classroom_bookings ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "public_insert_classroom_bookings" ON public.classroom_bookings;
CREATE POLICY "public_insert_classroom_bookings" ON public.classroom_bookings FOR INSERT TO anon, authenticated WITH CHECK (true);

ALTER TABLE public.classroom_inquiries ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "public_insert_classroom_inquiries" ON public.classroom_inquiries;
CREATE POLICY "public_insert_classroom_inquiries" ON public.classroom_inquiries FOR INSERT TO anon, authenticated WITH CHECK (true);

INSERT INTO public.classroom_rooms (room_code, block_name, room_type, capacity, status) VALUES
  ('B-201', 'B Block (CSE)', 'Smart Classroom', 72, 'Available'),
  ('C-104', 'C Block (ECE)', 'Seminar Hall', 140, 'Occupied'),
  ('D-305', 'D Block (EEE)', 'Digital Lab', 64, 'Available'),
  ('A-112', 'A Block (Main)', 'Conference Room', 40, 'Available')
ON CONFLICT (room_code) DO UPDATE SET status = EXCLUDED.status;
