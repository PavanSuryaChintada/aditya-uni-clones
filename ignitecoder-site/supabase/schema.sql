-- =====================================================================
-- Ignite Coder Registration Form (ignitecoder-site) - Supabase Schema
-- =====================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. SEEDED STUDENT DIRECTORY FOR ROLL-NUMBER VERIFICATION
CREATE TABLE IF NOT EXISTS public.ignitecoder_students (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  roll_number TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  mobile TEXT,
  department TEXT NOT NULL,
  section TEXT DEFAULT 'A',
  year_of_study TEXT NOT NULL,
  cgpa NUMERIC(4, 2) DEFAULT 8.20,
  campus TEXT DEFAULT 'Surampalem Main Campus',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 2. COMPLETE 3-STEP REGISTRATION SUBMISSIONS (ALL INPUT TYPES)
CREATE TABLE IF NOT EXISTS public.ignitecoder_registrations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reg_ref TEXT UNIQUE NOT NULL DEFAULT ('IGC-' || upper(substring(replace(gen_random_uuid()::text, '-', ''), 1, 6))),
  roll_number TEXT NOT NULL,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  mobile TEXT NOT NULL,
  date_of_birth DATE,
  department TEXT NOT NULL,
  section TEXT DEFAULT 'A',
  year_of_study TEXT NOT NULL,
  cgpa NUMERIC(4, 2),
  primary_language TEXT DEFAULT 'Python',
  skill_level TEXT DEFAULT 'Beginner',
  batch_slot TEXT DEFAULT 'Afternoon Lab (2:00 – 4:30 PM)',
  preferred_date DATE,
  preferred_time TIME,
  tracks_selected TEXT[] DEFAULT '{}',
  languages_known TEXT[] DEFAULT '{}',
  confidence_rating INT DEFAULT 6 CHECK (confidence_rating BETWEEN 1 AND 10),
  github_url TEXT,
  leetcode_url TEXT,
  badge_color TEXT DEFAULT '#0052A3',
  has_laptop BOOLEAN DEFAULT true,
  need_mentorship BOOLEAN DEFAULT true,
  whatsapp_updates BOOLEAN DEFAULT true,
  goals TEXT,
  id_card_url TEXT,
  id_card_name TEXT,
  id_card_size_bytes BIGINT,
  resume_url TEXT,
  resume_name TEXT,
  consent_accepted BOOLEAN NOT NULL DEFAULT true,
  status TEXT DEFAULT 'Verified & Registered',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 3. DEPARTMENT HELP DESK REQUESTS
CREATE TABLE IF NOT EXISTS public.ignitecoder_help_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_ref TEXT UNIQUE NOT NULL DEFAULT ('IGH-' || upper(substring(replace(gen_random_uuid()::text, '-', ''), 1, 6))),
  roll_number TEXT NOT NULL,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  issue_type TEXT DEFAULT 'Roll Number Not Found',
  urgency INT DEFAULT 3 CHECK (urgency BETWEEN 1 AND 5),
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 4. ROW LEVEL SECURITY
ALTER TABLE public.ignitecoder_students ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "public_read_ignite_students" ON public.ignitecoder_students;
CREATE POLICY "public_read_ignite_students" ON public.ignitecoder_students FOR SELECT TO anon, authenticated USING (true);

ALTER TABLE public.ignitecoder_registrations ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "public_insert_ignite_regs" ON public.ignitecoder_registrations;
CREATE POLICY "public_insert_ignite_regs" ON public.ignitecoder_registrations FOR INSERT TO anon, authenticated WITH CHECK (true);

ALTER TABLE public.ignitecoder_help_requests ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "public_insert_ignite_help" ON public.ignitecoder_help_requests;
CREATE POLICY "public_insert_ignite_help" ON public.ignitecoder_help_requests FOR INSERT TO anon, authenticated WITH CHECK (true);

-- Storage bucket for ID proof & optional resume uploads
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'ignitecoder-uploads',
  'ignitecoder-uploads',
  true,
  5242880,
  ARRAY[
    'image/jpeg', 'image/png', 'image/webp', 'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ]
)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "public_upload_ignite" ON storage.objects;
CREATE POLICY "public_upload_ignite" ON storage.objects FOR INSERT TO anon, authenticated WITH CHECK (bucket_id = 'ignitecoder-uploads');
DROP POLICY IF EXISTS "public_read_ignite" ON storage.objects;
CREATE POLICY "public_read_ignite" ON storage.objects FOR SELECT TO anon, authenticated USING (bucket_id = 'ignitecoder-uploads');

-- 5. SAMPLE DEMO STUDENTS FOR INSTANT ROLL-NUMBER LOOKUP
INSERT INTO public.ignitecoder_students (roll_number, full_name, email, mobile, department, section, year_of_study, cgpa) VALUES
  ('26BAUCQCS999', 'Aarav Krishna', 'aarav.demo@adityauniversity.in', '9876543210', 'CSE', 'A', '1st Year', 8.90),
  ('23A91A0501', 'Karthikeya Reddy', 'karthikeya.demo@adityauniversity.in', '9876543211', 'CSE', 'B', '3rd Year', 9.12),
  ('23A91A0542', 'Ananya Deshmukh', 'ananya.demo@adityauniversity.in', '9876543212', 'AI & ML', 'A', '3rd Year', 8.84),
  ('23A91A1208', 'Sai Tejeshwara', 'saiteja.demo@adityauniversity.in', '9876543213', 'IT', 'C', '4th Year', 8.65),
  ('23A91A0419', 'Meghana Pyla', 'meghana.demo@adityauniversity.in', '9876543214', 'ECE', 'A', '3rd Year', 8.95)
ON CONFLICT (roll_number) DO UPDATE SET full_name = EXCLUDED.full_name;
