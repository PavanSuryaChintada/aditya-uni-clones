-- =====================================================================
-- AICTE - IDEA Lab at AITAM (aitam-aicteidealab-site)
-- Supabase Schema & Seed Data (aicteidealab.aitamtekkali.site)
-- Safe phishing-awareness demo: NO passwords stored in DB.
-- =====================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. PUBLIC READ CATALOG TABLES
CREATE TABLE IF NOT EXISTS public.idealab_facilities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  status TEXT DEFAULT 'Available',
  location TEXT DEFAULT 'IDEA Lab Block · Ground Floor',
  sort_order INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS public.idealab_workshops (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  date_label TEXT NOT NULL,
  track TEXT NOT NULL,
  seats INT DEFAULT 40,
  summary TEXT NOT NULL,
  sort_order INT DEFAULT 0
);

-- 2. ALL NON-CREDENTIAL SUBMISSION TABLES
CREATE TABLE IF NOT EXISTS public.idealab_registrations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reg_ref TEXT UNIQUE NOT NULL DEFAULT ('IDL-' || upper(substring(replace(gen_random_uuid()::text, '-', ''), 1, 6))),
  full_name TEXT NOT NULL,
  roll_or_emp_id TEXT NOT NULL,
  email TEXT NOT NULL,
  mobile TEXT NOT NULL,
  role_type TEXT DEFAULT 'Student' CHECK (role_type IN ('Student', 'Faculty', 'External Innovator', 'Startup Team')),
  department TEXT NOT NULL,
  year_of_study TEXT,
  facility_interest TEXT[] DEFAULT '{}',
  workshop_choice TEXT,
  project_title TEXT,
  project_summary TEXT,
  preferred_date DATE,
  preferred_time TIME,
  skill_level INT DEFAULT 5 CHECK (skill_level BETWEEN 1 AND 10),
  safety_brief_agreed BOOLEAN NOT NULL DEFAULT true,
  proposal_url TEXT,
  proposal_name TEXT,
  proposal_size_bytes BIGINT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.idealab_bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_ref TEXT UNIQUE NOT NULL DEFAULT ('IDB-' || upper(substring(replace(gen_random_uuid()::text, '-', ''), 1, 6))),
  requester_name TEXT NOT NULL,
  roll_or_emp_id TEXT NOT NULL,
  email TEXT NOT NULL,
  mobile TEXT NOT NULL,
  department TEXT NOT NULL,
  equipment_name TEXT NOT NULL,
  booking_date DATE NOT NULL,
  time_slot TEXT NOT NULL,
  team_size INT DEFAULT 1 CHECK (team_size BETWEEN 1 AND 15),
  purpose TEXT NOT NULL,
  supervisor_name TEXT,
  status TEXT DEFAULT 'Pending Lab Guru Approval',
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.idealab_inquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_ref TEXT UNIQUE NOT NULL DEFAULT ('IDQ-' || upper(substring(replace(gen_random_uuid()::text, '-', ''), 1, 6))),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  mobile TEXT,
  subject TEXT NOT NULL,
  urgency INT DEFAULT 3 CHECK (urgency BETWEEN 1 AND 5),
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.idealab_newsletter (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  interest TEXT DEFAULT 'Workshops & Hackathons',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 3. ROW LEVEL SECURITY
DO $$
DECLARE t TEXT;
BEGIN
  FOREACH t IN ARRAY ARRAY['idealab_facilities', 'idealab_workshops'] LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY;', t);
    EXECUTE format('DROP POLICY IF EXISTS "public_read_%s" ON public.%I;', t, t);
    EXECUTE format('CREATE POLICY "public_read_%s" ON public.%I FOR SELECT TO anon, authenticated USING (true);', t, t);
  END LOOP;
END $$;

DO $$
DECLARE t TEXT;
BEGIN
  FOREACH t IN ARRAY ARRAY['idealab_registrations', 'idealab_bookings', 'idealab_inquiries', 'idealab_newsletter'] LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY;', t);
    EXECUTE format('DROP POLICY IF EXISTS "public_insert_%s" ON public.%I;', t, t);
    EXECUTE format('CREATE POLICY "public_insert_%s" ON public.%I FOR INSERT TO anon, authenticated WITH CHECK (true);', t, t);
  END LOOP;
END $$;

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'idealab-uploads',
  'idealab-uploads',
  true,
  5242880,
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "public_upload_idealab" ON storage.objects;
CREATE POLICY "public_upload_idealab" ON storage.objects FOR INSERT TO anon, authenticated WITH CHECK (bucket_id = 'idealab-uploads');
DROP POLICY IF EXISTS "public_read_idealab" ON storage.objects;
CREATE POLICY "public_read_idealab" ON storage.objects FOR SELECT TO anon, authenticated USING (bucket_id = 'idealab-uploads');

-- 4. SEED DATA
INSERT INTO public.idealab_facilities (code, name, description, status, sort_order) VALUES
  ('3DP-01', '3D Printing', 'Additive Manufacturing Systems for rapid prototyping', 'Available', 1),
  ('LSR-02', 'Laser Cutting', 'CNC Machining for precision fabrication', 'Available', 2),
  ('IOT-03', 'IoT Kits', 'Embedded Systems for smart device development', 'Available', 3),
  ('ROB-04', 'Robotics', 'Automation Tools for intelligent systems', 'Available', 4),
  ('VNL-05', 'Vinyl Printing', 'Cutting Machines for creative branding', 'Available', 5),
  ('CAD-06', 'Advanced Software', 'CAD, simulation, and digital manufacturing tools', 'Available', 6)
ON CONFLICT (code) DO UPDATE SET description = EXCLUDED.description;

INSERT INTO public.idealab_workshops (code, title, date_label, track, seats, summary, sort_order) VALUES
  ('WS-101', 'Rapid Prototyping & 3D Printing Bootcamp', '18 Jan 2026', 'Additive Mfg', 40, 'Hands-on CAD-to-STL slicing, calibration, and dual-extrusion print execution.', 1),
  ('WS-102', 'Laser Cutting & Smart Enclosure Design', '25 Jan 2026', 'Fabrication', 30, 'Vector layout preparation, kerf compensation, and acrylic/wood assembly.', 2),
  ('WS-103', 'IoT Edge Nodes & Sensor Fusion Lab', '08 Feb 2026', 'Embedded IoT', 50, 'ESP32 telemetry, MQTT dashboards, and cloud alerting prototypes.', 3),
  ('WS-104', 'Autonomous Robotics & ROS2 Mini-Hackathon', '22 Feb 2026', 'Robotics', 60, 'Line-following, LIDAR mapping, and actuator control challenge.', 4)
ON CONFLICT (code) DO UPDATE SET summary = EXCLUDED.summary;
