-- =====================================================================
-- aitam-aicteidealab-site
-- =====================================================================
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


-- =====================================================================
-- aitam-alumni-site
-- =====================================================================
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


-- =====================================================================
-- aitam-blog-site
-- =====================================================================
-- =====================================================================
-- AITAM Blog (aitam-blog-site)
-- Supabase Schema & Seed Data (blog.aitamtekkali.site)
-- Safe phishing-awareness demo: NO passwords stored in DB.
-- =====================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS public.blog_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('Exams', 'Placements', 'Student Life')),
  author_name TEXT NOT NULL,
  published_label TEXT NOT NULL,
  read_time TEXT DEFAULT '4 min read',
  excerpt TEXT NOT NULL,
  body TEXT NOT NULL,
  sort_order INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS public.blog_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sub_ref TEXT UNIQUE NOT NULL DEFAULT ('BLG-' || upper(substring(replace(gen_random_uuid()::text, '-', ''), 1, 6))),
  author_name TEXT NOT NULL,
  roll_number TEXT,
  email TEXT NOT NULL,
  department TEXT DEFAULT 'CSE',
  category TEXT NOT NULL CHECK (category IN ('Exams', 'Placements', 'Student Life')),
  title TEXT NOT NULL,
  excerpt TEXT NOT NULL,
  body TEXT NOT NULL,
  cover_url TEXT,
  cover_name TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.blog_subscribers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE public.blog_posts ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "public_read_blog_posts" ON public.blog_posts;
CREATE POLICY "public_read_blog_posts" ON public.blog_posts FOR SELECT TO anon, authenticated USING (true);

ALTER TABLE public.blog_submissions ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "public_insert_blog_submissions" ON public.blog_submissions;
CREATE POLICY "public_insert_blog_submissions" ON public.blog_submissions FOR INSERT TO anon, authenticated WITH CHECK (true);

ALTER TABLE public.blog_subscribers ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "public_insert_blog_subscribers" ON public.blog_subscribers;
CREATE POLICY "public_insert_blog_subscribers" ON public.blog_subscribers FOR INSERT TO anon, authenticated WITH CHECK (true);

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('blog-uploads', 'blog-uploads', true, 5242880, ARRAY['image/jpeg', 'image/png', 'image/webp'])
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "public_upload_blog" ON storage.objects;
CREATE POLICY "public_upload_blog" ON storage.objects FOR INSERT TO anon, authenticated WITH CHECK (bucket_id = 'blog-uploads');
DROP POLICY IF EXISTS "public_read_blog" ON storage.objects;
CREATE POLICY "public_read_blog" ON storage.objects FOR SELECT TO anon, authenticated USING (bucket_id = 'blog-uploads');

INSERT INTO public.blog_posts (slug, title, category, author_name, published_label, read_time, excerpt, body, sort_order) VALUES
  ('exam-prep-ar23', 'Smart Preparation Guide for AR23 Semester Examinations', 'Exams', 'Academic Cell, AITAM', '18 Dec 2025', '5 min read', 'Practical revision timelines, previous paper patterns, and exam hall checklist for B.Tech students.', 'Plan your final 14 days with topic-weighted sprints, solve at least two previous JNTU-GV / Autonomous sets, and verify your hall ticket details early via the Examination Portal.', 1),
  ('campus-placements-2026', 'How AITAM Students Cracked Product & Core Placement Drives', 'Placements', 'Training & Placement Cell', '10 Dec 2025', '6 min read', 'DSA practice schedules, core fundamentals, and mock interview takeaways from recent offers.', 'Top placed students combined daily problem-solving with clean project documentation and department mock panels conducted by alumni mentors.', 2),
  ('avishkaar-hackathon-recap', 'Inside Avishkaar & Student Club Culture at AITAM Tekkali', 'Student Life', 'Student Editorial Board', '02 Dec 2025', '4 min read', 'Highlights from 48-hour coding sprints, IDEA Lab prototyping nights, and campus festivals.', 'From hardware builds inside the AICTE IDEA Lab to go-karting track testing and cultural showcases, student life thrives across multidisciplinary clubs.', 3)
ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, excerpt = EXCLUDED.excerpt;


-- =====================================================================
-- aitam-classroom-site
-- =====================================================================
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


-- =====================================================================
-- aitam-exams-site
-- =====================================================================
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


-- =====================================================================
-- aitam-naac-site
-- =====================================================================
-- =====================================================================
-- AITAM NAAC 3rd Cycle Portal (aitam-naac-site)
-- Supabase Schema (naac.aitamtekkali.site)
-- Safe phishing-awareness demo: NO passwords stored in DB.
-- =====================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS public.naac_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ref_code TEXT UNIQUE NOT NULL DEFAULT ('NAAC-' || upper(substring(replace(gen_random_uuid()::text, '-', ''), 1, 6))),
  criterion TEXT NOT NULL,
  metric_code TEXT NOT NULL,
  coordinator_name TEXT NOT NULL,
  department TEXT DEFAULT 'IQAC',
  email TEXT NOT NULL,
  summary TEXT NOT NULL,
  doc_url TEXT,
  doc_name TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.naac_inquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_ref TEXT UNIQUE NOT NULL DEFAULT ('NAQ-' || upper(substring(replace(gen_random_uuid()::text, '-', ''), 1, 6))),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE public.naac_submissions ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "public_insert_naac_submissions" ON public.naac_submissions;
CREATE POLICY "public_insert_naac_submissions" ON public.naac_submissions FOR INSERT TO anon, authenticated WITH CHECK (true);

ALTER TABLE public.naac_inquiries ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "public_insert_naac_inquiries" ON public.naac_inquiries;
CREATE POLICY "public_insert_naac_inquiries" ON public.naac_inquiries FOR INSERT TO anon, authenticated WITH CHECK (true);

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('naac-uploads', 'naac-uploads', true, 5242880, ARRAY['application/pdf', 'image/jpeg', 'image/png'])
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "public_upload_naac" ON storage.objects;
CREATE POLICY "public_upload_naac" ON storage.objects FOR INSERT TO anon, authenticated WITH CHECK (bucket_id = 'naac-uploads');
DROP POLICY IF EXISTS "public_read_naac" ON storage.objects;
CREATE POLICY "public_read_naac" ON storage.objects FOR SELECT TO anon, authenticated USING (bucket_id = 'naac-uploads');
