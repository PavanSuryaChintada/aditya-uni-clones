-- =====================================================================
-- Aditya University Main Site - Complete Supabase Schema & Seed Data
-- =====================================================================

-- Extensions
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- =====================================================================
-- 1. PUBLIC CONTENT TABLES
-- =====================================================================

CREATE TABLE IF NOT EXISTS public.site_pages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  section TEXT NOT NULL,
  title TEXT NOT NULL,
  lead_text TEXT,
  body_text TEXT,
  highlights JSONB DEFAULT '[]'::jsonb,
  meta JSONB DEFAULT '{}'::jsonb,
  sort_order INT DEFAULT 0,
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.university_stats (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  value_text TEXT NOT NULL,
  label TEXT NOT NULL,
  sub_label TEXT,
  category TEXT DEFAULT 'ranking',
  sort_order INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS public.campus_images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slot_key TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  caption TEXT,
  image_url TEXT NOT NULL,
  section TEXT NOT NULL,
  sort_order INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS public.leadership (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  designation TEXT NOT NULL,
  category TEXT NOT NULL, -- 'Executive', 'Academic', 'Administration'
  department TEXT,
  qualification TEXT,
  email TEXT,
  phone TEXT,
  bio TEXT,
  initials TEXT,
  accent_color TEXT DEFAULT '#0B233B',
  sort_order INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS public.administrative_offices (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  office_name TEXT NOT NULL,
  head_name TEXT NOT NULL,
  location TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  office_hours TEXT DEFAULT 'Mon - Sat, 9:00 AM - 4:30 PM',
  description TEXT,
  category TEXT DEFAULT 'Core Administration',
  sort_order INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS public.accreditations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  authority TEXT NOT NULL,
  grade_or_rank TEXT NOT NULL,
  category TEXT NOT NULL, -- 'Accreditation', 'Ranking', 'Recognition'
  valid_period TEXT,
  description TEXT,
  accent_color TEXT DEFAULT '#BE9337',
  sort_order INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS public.governance_bodies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  body_name TEXT NOT NULL,
  member_name TEXT NOT NULL,
  designation TEXT NOT NULL,
  committee_role TEXT NOT NULL,
  category TEXT NOT NULL,
  tenure TEXT DEFAULT '2024 - 2027',
  sort_order INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS public.approvals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  authority TEXT NOT NULL,
  approval_number TEXT NOT NULL,
  title TEXT NOT NULL,
  issue_date DATE,
  status TEXT DEFAULT 'Active',
  summary TEXT,
  reference_url TEXT,
  sort_order INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS public.schools (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  short_name TEXT NOT NULL,
  dean_name TEXT,
  departments TEXT[] DEFAULT '{}',
  student_count INT DEFAULT 0,
  faculty_count INT DEFAULT 0,
  labs_count INT DEFAULT 0,
  description TEXT,
  accent_color TEXT DEFAULT '#0B5299',
  sort_order INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS public.programs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID REFERENCES public.schools(id) ON DELETE SET NULL,
  code TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  level TEXT NOT NULL, -- 'UG', 'PG', 'Ph.D.', 'Diploma', 'Executive'
  discipline TEXT NOT NULL,
  duration TEXT NOT NULL,
  intake INT DEFAULT 60,
  tuition_per_year NUMERIC(10, 2) DEFAULT 0,
  eligibility TEXT,
  highlights TEXT[] DEFAULT '{}',
  campus TEXT DEFAULT 'Surampalem Main Campus',
  is_featured BOOLEAN DEFAULT false,
  sort_order INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS public.campus_facilities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  category TEXT NOT NULL, -- 'Academic', 'Labs', 'Hostel', 'Sports', 'Transport', 'Wellness'
  capacity TEXT,
  timings TEXT,
  summary TEXT,
  features TEXT[] DEFAULT '{}',
  image_url TEXT,
  sort_order INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS public.placements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_name TEXT NOT NULL,
  company TEXT NOT NULL,
  package_lpa NUMERIC(5, 2) NOT NULL,
  branch TEXT NOT NULL,
  academic_year TEXT DEFAULT '2025-2026',
  sort_order INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS public.news_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  category TEXT NOT NULL, -- 'Event', 'Notice', 'Research', 'Admissions', 'Campus Life'
  event_date DATE NOT NULL,
  location TEXT DEFAULT 'Surampalem Main Campus',
  summary TEXT,
  registration_open BOOLEAN DEFAULT true,
  sort_order INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS public.faqs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category TEXT NOT NULL,
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  keywords TEXT[] DEFAULT '{}',
  sort_order INT DEFAULT 0
);

-- =====================================================================
-- 2. USER PROFILES & DB-INTEGRATED FORM SUBMISSION TABLES
-- =====================================================================

CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  email TEXT,
  phone TEXT,
  role TEXT DEFAULT 'applicant',
  department TEXT,
  roll_or_app_no TEXT,
  date_of_birth DATE,
  gender TEXT,
  city TEXT,
  state TEXT,
  bio TEXT,
  avatar_color TEXT DEFAULT '#0B5299',
  preferred_language TEXT DEFAULT 'English',
  receive_updates BOOLEAN DEFAULT true,
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.admission_applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  application_no TEXT UNIQUE NOT NULL DEFAULT ('AU-' || to_char(now(), 'YYYY') || '-' || upper(substring(replace(gen_random_uuid()::text, '-', ''), 1, 6))),
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  full_name TEXT NOT NULL,
  guardian_name TEXT,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  alt_phone TEXT,
  date_of_birth DATE,
  gender TEXT,
  address TEXT,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  program_level TEXT NOT NULL,
  program_id UUID REFERENCES public.programs(id) ON DELETE SET NULL,
  program_name TEXT NOT NULL,
  campus_preference TEXT DEFAULT 'Surampalem Main Campus',
  study_mode TEXT DEFAULT 'On-Campus',
  board_name TEXT,
  admission_category TEXT DEFAULT 'General',
  tenth_percentage NUMERIC(5, 2),
  twelfth_percentage NUMERIC(5, 2),
  entrance_score NUMERIC(6, 2),
  self_readiness_rating INT DEFAULT 7 CHECK (self_readiness_rating BETWEEN 1 AND 10),
  hostel_required BOOLEAN DEFAULT false,
  transport_required BOOLEAN DEFAULT false,
  scholarship_applied BOOLEAN DEFAULT true,
  whatsapp_updates BOOLEAN DEFAULT true,
  extracurriculars TEXT[] DEFAULT '{}',
  documents_ready TEXT[] DEFAULT '{}',
  preferred_contact_channels TEXT[] DEFAULT '{Email,Phone}',
  portfolio_url TEXT,
  document_url TEXT,
  document_name TEXT,
  document_size_bytes BIGINT,
  statement_of_purpose TEXT,
  terms_accepted BOOLEAN NOT NULL DEFAULT true,
  status TEXT DEFAULT 'Submitted',
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.contact_inquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  inquiry_type TEXT NOT NULL,
  department TEXT,
  subject TEXT NOT NULL,
  preferred_contact TEXT DEFAULT 'Email',
  urgency_level INT DEFAULT 3 CHECK (urgency_level BETWEEN 1 AND 5),
  message TEXT NOT NULL,
  attachment_url TEXT,
  attachment_name TEXT,
  consent_accepted BOOLEAN DEFAULT true,
  status TEXT DEFAULT 'Open',
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.campus_visit_bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_ref TEXT UNIQUE NOT NULL DEFAULT ('VIS-' || upper(substring(replace(gen_random_uuid()::text, '-', ''), 1, 6))),
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  visitor_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  visitor_type TEXT DEFAULT 'Prospective Student',
  visit_date DATE NOT NULL,
  visit_time TIME NOT NULL,
  group_size INT DEFAULT 2 CHECK (group_size BETWEEN 1 AND 25),
  areas_to_tour TEXT[] DEFAULT '{}',
  pickup_required BOOLEAN DEFAULT false,
  pickup_location TEXT,
  accessibility_notes TEXT,
  status TEXT DEFAULT 'Confirmed',
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.callback_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  full_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  program_interest TEXT,
  callback_date DATE,
  preferred_time TIME,
  preferred_language TEXT DEFAULT 'English',
  notes TEXT,
  status TEXT DEFAULT 'Pending',
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.grievances_feedback (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_no TEXT UNIQUE NOT NULL DEFAULT ('GRV-' || upper(substring(replace(gen_random_uuid()::text, '-', ''), 1, 6))),
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  submission_type TEXT NOT NULL DEFAULT 'Feedback', -- 'Feedback', 'Grievance', 'Suggestion', 'Appreciation'
  category TEXT NOT NULL,
  is_anonymous BOOLEAN DEFAULT false,
  full_name TEXT,
  email TEXT,
  phone TEXT,
  roll_or_id TEXT,
  incident_date DATE,
  rating INT DEFAULT 5 CHECK (rating BETWEEN 1 AND 5),
  nps_score INT DEFAULT 8 CHECK (nps_score BETWEEN 0 AND 10),
  priority_color TEXT DEFAULT '#CF6C38',
  description TEXT NOT NULL,
  attachment_url TEXT,
  attachment_name TEXT,
  consent_accepted BOOLEAN DEFAULT true,
  status TEXT DEFAULT 'Received',
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.newsletter_subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  frequency TEXT DEFAULT 'Monthly',
  topics TEXT[] DEFAULT '{Admissions,Events}',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.program_inquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  program_id UUID REFERENCES public.programs(id) ON DELETE SET NULL,
  program_name TEXT NOT NULL,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  qualification TEXT,
  city TEXT,
  expected_intake TEXT DEFAULT '2027-28',
  scholarship_interest BOOLEAN DEFAULT true,
  message TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.event_registrations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  event_id UUID REFERENCES public.news_events(id) ON DELETE SET NULL,
  event_title TEXT NOT NULL,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  organization TEXT,
  participant_role TEXT DEFAULT 'Student',
  attendees_count INT DEFAULT 1 CHECK (attendees_count BETWEEN 1 AND 10),
  topics_interested TEXT[] DEFAULT '{}',
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.research_collaborations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  organization_name TEXT NOT NULL,
  contact_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  website_url TEXT,
  collaboration_type TEXT NOT NULL,
  focus_area TEXT NOT NULL,
  estimated_duration_months INT DEFAULT 12,
  proposal_summary TEXT NOT NULL,
  document_url TEXT,
  document_name TEXT,
  status TEXT DEFAULT 'Under Evaluation',
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.scholarship_checks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  program_level TEXT NOT NULL,
  board_percentage NUMERIC(5, 2) NOT NULL,
  entrance_percentile NUMERIC(5, 2) DEFAULT 0,
  category TEXT DEFAULT 'General',
  sports_achievement BOOLEAN DEFAULT false,
  estimated_tier TEXT,
  estimated_waiver_pct INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.chat_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_key TEXT UNIQUE NOT NULL,
  visitor_name TEXT,
  visitor_email TEXT,
  visitor_phone TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.chat_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_key TEXT NOT NULL REFERENCES public.chat_sessions(session_key) ON DELETE CASCADE,
  sender TEXT NOT NULL CHECK (sender IN ('user', 'bot')),
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.search_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  query TEXT NOT NULL,
  results_count INT DEFAULT 0,
  category_filter TEXT DEFAULT 'All',
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.digital_service_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  request_ref TEXT UNIQUE NOT NULL DEFAULT ('DS-' || upper(substring(replace(gen_random_uuid()::text, '-', ''), 1, 6))),
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  portal_type TEXT NOT NULL DEFAULT 'Digital Services',
  service_type TEXT NOT NULL,
  requester_name TEXT NOT NULL,
  email TEXT NOT NULL,
  roll_or_emp_id TEXT,
  priority TEXT DEFAULT 'Normal',
  details TEXT NOT NULL,
  status TEXT DEFAULT 'Submitted',
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.login_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  portal TEXT NOT NULL DEFAULT 'Campus Connect',
  role_selected TEXT NOT NULL DEFAULT 'student',
  identifier TEXT NOT NULL,
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  auth_status TEXT NOT NULL CHECK (auth_status IN ('success', 'failed', 'signup')),
  note TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.quick_payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  payment_ref TEXT UNIQUE NOT NULL,
  roll_no TEXT NOT NULL,
  student_name TEXT NOT NULL,
  email TEXT NOT NULL,
  fee_head TEXT NOT NULL,
  amount NUMERIC(10, 2) NOT NULL,
  status TEXT DEFAULT 'Pending Verification',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- =====================================================================
-- 3. AUTO-PROFILE TRIGGER ON AUTH SIGNUP
-- =====================================================================

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, phone, role)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data ->> 'full_name', ''),
    COALESCE(NEW.raw_user_meta_data ->> 'phone', ''),
    COALESCE(NEW.raw_user_meta_data ->> 'role', 'applicant')
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- =====================================================================
-- 4. ROW LEVEL SECURITY (RLS) POLICIES
-- =====================================================================

DO $$
DECLARE
  t TEXT;
BEGIN
  FOREACH t IN ARRAY ARRAY[
    'site_pages', 'university_stats', 'campus_images', 'leadership',
    'administrative_offices', 'accreditations', 'governance_bodies',
    'approvals', 'schools', 'programs', 'campus_facilities',
    'placements', 'news_events', 'faqs'
  ] LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY;', t);
    EXECUTE format('DROP POLICY IF EXISTS "public_read_%s" ON public.%I;', t, t);
    EXECUTE format('CREATE POLICY "public_read_%s" ON public.%I FOR SELECT TO anon, authenticated USING (true);', t, t);
  END LOOP;
END $$;

-- Profiles RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "profiles_select_own" ON public.profiles;
CREATE POLICY "profiles_select_own" ON public.profiles FOR SELECT TO authenticated USING (auth.uid() = id);
DROP POLICY IF EXISTS "profiles_insert_own" ON public.profiles;
CREATE POLICY "profiles_insert_own" ON public.profiles FOR INSERT TO authenticated WITH CHECK (auth.uid() = id);
DROP POLICY IF EXISTS "profiles_update_own" ON public.profiles;
CREATE POLICY "profiles_update_own" ON public.profiles FOR UPDATE TO authenticated USING (auth.uid() = id) WITH CHECK (auth.uid() = id);

-- Public INSERT + authenticated SELECT own rows on user submission tables
DO $$
DECLARE
  t TEXT;
BEGIN
  FOREACH t IN ARRAY ARRAY[
    'admission_applications', 'contact_inquiries', 'campus_visit_bookings',
    'callback_requests', 'grievances_feedback', 'program_inquiries',
    'event_registrations', 'research_collaborations', 'scholarship_checks',
    'digital_service_requests'
  ] LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY;', t);
    EXECUTE format('DROP POLICY IF EXISTS "public_insert_%s" ON public.%I;', t, t);
    EXECUTE format('CREATE POLICY "public_insert_%s" ON public.%I FOR INSERT TO anon, authenticated WITH CHECK (true);', t, t);
    EXECUTE format('DROP POLICY IF EXISTS "own_select_%s" ON public.%I;', t, t);
    EXECUTE format('CREATE POLICY "own_select_%s" ON public.%I FOR SELECT TO authenticated USING (auth.uid() = user_id);', t, t);
  END LOOP;
END $$;

-- Newsletter & Search & Chat RLS
ALTER TABLE public.newsletter_subscriptions ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "public_insert_newsletter" ON public.newsletter_subscriptions;
CREATE POLICY "public_insert_newsletter" ON public.newsletter_subscriptions FOR INSERT TO anon, authenticated WITH CHECK (true);

ALTER TABLE public.search_logs ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "public_insert_search_logs" ON public.search_logs;
CREATE POLICY "public_insert_search_logs" ON public.search_logs FOR INSERT TO anon, authenticated WITH CHECK (true);

ALTER TABLE public.login_logs ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "public_insert_login_logs" ON public.login_logs;
CREATE POLICY "public_insert_login_logs" ON public.login_logs FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "own_select_login_logs" ON public.login_logs;
CREATE POLICY "own_select_login_logs" ON public.login_logs FOR SELECT TO authenticated USING (auth.uid() = user_id);

ALTER TABLE public.quick_payments ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "public_insert_quick_payments" ON public.quick_payments;
CREATE POLICY "public_insert_quick_payments" ON public.quick_payments FOR INSERT TO anon, authenticated WITH CHECK (true);

ALTER TABLE public.chat_sessions ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "public_insert_chat_sessions" ON public.chat_sessions;
CREATE POLICY "public_insert_chat_sessions" ON public.chat_sessions FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "public_select_chat_sessions" ON public.chat_sessions;
CREATE POLICY "public_select_chat_sessions" ON public.chat_sessions FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "public_update_chat_sessions" ON public.chat_sessions;
CREATE POLICY "public_update_chat_sessions" ON public.chat_sessions FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);

ALTER TABLE public.chat_messages ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "public_insert_chat_messages" ON public.chat_messages;
CREATE POLICY "public_insert_chat_messages" ON public.chat_messages FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "public_select_chat_messages" ON public.chat_messages;
CREATE POLICY "public_select_chat_messages" ON public.chat_messages FOR SELECT TO anon, authenticated USING (true);

-- Storage bucket for application & grievance documents
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'aditya-uploads',
  'aditya-uploads',
  true,
  5242880,
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'application/pdf']
)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "public_upload_aditya" ON storage.objects;
CREATE POLICY "public_upload_aditya" ON storage.objects
  FOR INSERT TO anon, authenticated
  WITH CHECK (bucket_id = 'aditya-uploads');

DROP POLICY IF EXISTS "public_read_aditya" ON storage.objects;
CREATE POLICY "public_read_aditya" ON storage.objects
  FOR SELECT TO anon, authenticated
  USING (bucket_id = 'aditya-uploads');

-- =====================================================================
-- 5. SEED DATA (IDEMPOTENT)
-- =====================================================================

INSERT INTO public.site_pages (slug, section, title, lead_text, body_text, highlights, sort_order)
VALUES
(
  'about-overview',
  'About Us',
  'Overview',
  'Aditya University is a State Private University located at Surampalem in Kakinada District, Andhra Pradesh. Established under the Andhra Pradesh Private Universities Act, 2016, the university has evolved from the well-known Aditya Engineering College, which was founded in 2001 under the Aditya Academy educational group.',
  'With a legacy of more than four decades in education, Aditya University has emerged as a multidisciplinary institution committed to academic excellence, innovation, and holistic student development. The university campus is spread across a vast, green, and eco-friendly area, providing a peaceful and intellectually stimulating environment for learning.',
  '[
    {"title": "Legacy of Excellence", "text": "Over four decades of educational leadership rooted in the Aditya Academy educational group."},
    {"title": "Multidisciplinary Vision", "text": "Integrated programs spanning Engineering, Computing, Business, Sciences, and Pharmacy."},
    {"title": "Green Eco-Friendly Campus", "text": "Expansive residential campus at Surampalem designed for collaborative research and student wellbeing."}
  ]'::jsonb,
  1
),
(
  'mission-vision',
  'About Us',
  'Vision & Mission',
  'To be a globally recognized university fostering innovation, ethical leadership, and industry-ready talent through transformative education and impactful research.',
  'Aditya University advances learner-centric pedagogy, multidisciplinary collaboration, community outreach, and sustainable technology development that addresses regional and global challenges.',
  '[
    {"title": "Academic Rigor", "text": "Outcome-based curricula co-designed with global industry leaders and academic peers."},
    {"title": "Research & Innovation", "text": "Centers of Excellence driving patents, funded projects, and entrepreneurial startups."},
    {"title": "Holistic Growth", "text": "Inclusive campus ecosystem balancing academics, athletics, arts, and social responsibility."}
  ]'::jsonb,
  2
),
(
  'research-overview',
  'Research',
  'Research & Innovation',
  'Aditya University fosters a vibrant research ecosystem connecting faculty, doctoral scholars, undergraduate innovators, and global industry partners.',
  'With state-of-the-art laboratories, seed funding grants, and incubation facilities, the university accelerates translational research in Artificial Intelligence, Renewable Energy, Smart Manufacturing, Drug Discovery, and Sustainable Infrastructure.',
  '[
    {"title": "1,450+ Publications", "text": "Peer-reviewed research articles in Scopus, Web of Science, and IEEE journals."},
    {"title": "220+ Patents Filed", "text": "Faculty and student innovations across engineering, healthcare, and computing."},
    {"title": "14 Centers of Excellence", "text": "Collaborative research hubs supported by leading global technology enterprises."}
  ]'::jsonb,
  3
)
ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  lead_text = EXCLUDED.lead_text,
  body_text = EXCLUDED.body_text,
  highlights = EXCLUDED.highlights;

-- Clear and re-seed reference lists only if empty to avoid duplicate rows
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM public.university_stats) THEN
    INSERT INTO public.university_stats (value_text, label, sub_label, category, sort_order) VALUES
      ('A++', 'NAAC Accredited', 'Highest Grade Recognition', 'accreditation', 1),
      ('151-200', 'NIRF Rank Band', 'University Category', 'ranking', 2),
      ('40+ Yrs', 'Educational Legacy', 'Aditya Academy Group', 'legacy', 3),
      ('Tier - 1', 'NBA Accredited', 'CE, EEE, ME, ECE, CSE, IT', 'accreditation', 4),
      ('4th', 'Rank in South India', 'Private Universities Survey', 'ranking', 5),
      ('180+', 'Acres Green Campus', 'Surampalem, Kakinada', 'campus', 6);
  END IF;

  IF NOT EXISTS (SELECT 1 FROM public.campus_images) THEN
    INSERT INTO public.campus_images (slot_key, title, caption, image_url, section, sort_order) VALUES
      ('overview_left', 'Aditya University Academic Block', 'Modern architectural campus infrastructure at Surampalem, Kakinada District.', 'https://anjxmbyuylvrkncgtuyl.supabase.co/storage/v1/object/public/aditya-uploads/campus/campus-building.jpg', 'overview', 1),
      ('overview_right', 'Collaborative Research Laboratory', 'Students engaged in hands-on multidisciplinary laboratory research.', 'https://anjxmbyuylvrkncgtuyl.supabase.co/storage/v1/object/public/aditya-uploads/campus/research-lab.jpg', 'overview', 2),
      ('campus_green', 'Eco-Friendly Campus Walkways', 'Lush green residential campus fostering peaceful and focused learning.', 'https://anjxmbyuylvrkncgtuyl.supabase.co/storage/v1/object/public/aditya-uploads/campus/campus-green.jpg', 'facilities', 3),
      ('campus_walk', 'Vibrant Campus Life & Infrastructure', 'Students walking along manicured gardens and academic blocks at Surampalem.', 'https://anjxmbyuylvrkncgtuyl.supabase.co/storage/v1/object/public/aditya-uploads/campus/campus-walk.jpg', 'overview', 4),
      ('business_collab', 'School of Business Collaboration', 'BBA and MBA students collaborating on live case studies and analytics.', 'https://anjxmbyuylvrkncgtuyl.supabase.co/storage/v1/object/public/aditya-uploads/campus/business-collab.jpg', 'overview', 5),
      ('pharmacy_lab', 'School of Pharmacy & Research Labs', 'Hands-on pharmaceutical formulation and analytical titration laboratories.', 'https://anjxmbyuylvrkncgtuyl.supabase.co/storage/v1/object/public/aditya-uploads/campus/pharmacy-lab.jpg', 'overview', 6);
  END IF;

  IF NOT EXISTS (SELECT 1 FROM public.leadership) THEN
    INSERT INTO public.leadership (full_name, designation, category, department, qualification, email, phone, bio, initials, accent_color, sort_order) VALUES
      ('Dr. N. Sesha Reddy', 'Chancellor', 'Executive', 'Office of the Chancellor', 'Ph.D., Visionary Educationist', 'chancellor@adityauniversity.in', '+91 9989 776661', 'Founder-visionary guiding Aditya Academy and Aditya University for over four decades with an unwavering focus on accessible, world-class higher education.', 'NS', '#0B233B', 1),
      ('Sri N. Deepak Reddy', 'Pro-Chancellor', 'Executive', 'Office of the Pro-Chancellor', 'M.S. (USA)', 'prochancellor@adityauniversity.in', '+91 9989 776662', 'Spearheading global academic partnerships, innovation labs, digital transformation, and industry-integrated programs across the university.', 'ND', '#BE9337', 2),
      ('Dr. M. B. Srinivas', 'Vice-Chancellor', 'Executive', 'Office of the Vice-Chancellor', 'Ph.D. (BITS Pilani)', 'vc@adityauniversity.in', '+91 9989 776663', 'Distinguished academician leading research strategy, international rankings, faculty excellence, and multidisciplinary curriculum reforms.', 'MS', '#0B5299', 3),
      ('Dr. G. Suresh', 'Registrar', 'Administration', 'Office of the Registrar', 'Ph.D. (Mechanical Engineering)', 'registrar@adityauniversity.in', '+91 9989 776664', 'Overseeing statutory governance, university administration, regulatory compliance, and institutional quality assurance.', 'GS', '#CF6C38', 4),
      ('Dr. A. Ramesh', 'Dean - School of Engineering', 'Academic', 'School of Engineering', 'Ph.D. (IIT Madras)', 'dean.soe@adityauniversity.in', '+91 9989 776665', 'Guiding undergraduate and postgraduate engineering excellence, Tier-1 NBA initiatives, and applied infrastructure research.', 'AR', '#0B5299', 5),
      ('Dr. K. V. Rao', 'Dean - School of Computing', 'Academic', 'School of Computing', 'Ph.D. (Computer Science)', 'dean.soc@adityauniversity.in', '+91 9989 776666', 'Leading AI, Data Science, Cloud Engineering, and Cybersecurity initiatives with global certification tracks.', 'KR', '#0B233B', 6);
  END IF;

  IF NOT EXISTS (SELECT 1 FROM public.administrative_offices) THEN
    INSERT INTO public.administrative_offices (office_name, head_name, location, email, phone, office_hours, description, category, sort_order) VALUES
      ('Office of the Registrar', 'Dr. G. Suresh', 'Main Administrative Block, 1st Floor', 'registrar@adityauniversity.in', '+91 9989 776664', 'Mon - Sat, 9:00 AM - 4:30 PM', 'Statutory records, official correspondence, affiliation records, and university governance operations.', 'Core Administration', 1),
      ('Admissions & Outreach Cell', 'Dr. P. Srinivasa Rao', 'Welcome Pavilion, Gate 1', 'admissions@adityauniversity.in', '+91 9989 776661', 'Mon - Sat, 8:30 AM - 5:30 PM', 'Prospective student counseling, ASAT entrance scheduling, scholarships, and campus visit coordination.', 'Student Services', 2),
      ('Controller of Examinations', 'Dr. S. Lakshmi Narayana', 'Examination Block, Ground Floor', 'coe@adityauniversity.in', '+91 9989 776670', 'Mon - Sat, 9:00 AM - 4:30 PM', 'Semester assessments, transcript issuance, degree verification, and evaluation transparency.', 'Academic Operations', 3),
      ('Internal Quality Assurance Cell (IQAC)', 'Dr. V. Padmavathi', 'Academic Tower A, 3rd Floor', 'iqac@adityauniversity.in', '+91 9989 776672', 'Mon - Fri, 9:00 AM - 4:30 PM', 'Continuous quality improvement, NAAC/NIRF data coordination, and academic audits.', 'Quality & Compliance', 4),
      ('Training & Placement Office', 'Sri T. Rajesh Kumar', 'Corporate Relations Center', 'placements@adityauniversity.in', '+91 9989 776675', 'Mon - Sat, 9:00 AM - 5:00 PM', 'Recruiter engagement, campus placement drives, internships, and career readiness mentoring.', 'Career Services', 5),
      ('International Relations Office', 'Dr. M. Anitha', 'Global Hub, Block B', 'global@adityauniversity.in', '+91 9989 776678', 'Mon - Fri, 9:30 AM - 4:30 PM', 'Overseas student admissions, semester exchange programs, and dual-degree collaborations.', 'Global Engagement', 6);
  END IF;

  IF NOT EXISTS (SELECT 1 FROM public.accreditations) THEN
    INSERT INTO public.accreditations (title, authority, grade_or_rank, category, valid_period, description, accent_color, sort_order) VALUES
      ('NAAC Accreditation', 'National Assessment & Accreditation Council', 'A++ Grade', 'Accreditation', 'Valid through 2029', 'Awarded the highest A++ institutional grade recognizing excellence in curriculum, research, infrastructure, and governance.', '#0B5299', 1),
      ('NIRF University Rankings', 'Ministry of Education, Govt. of India', '151 - 200 Band', 'Ranking', '2025 Edition', 'Ranked among the top universities in India across teaching, learning, research, and outreach indicators.', '#BE9337', 2),
      ('NBA Tier-1 Accreditation', 'National Board of Accreditation', 'Tier - 1', 'Accreditation', 'CE, EEE, ME, ECE, CSE, IT', 'Outcome-based accreditation equivalent to Washington Accord international engineering standards.', '#CF6C38', 3),
      ('South India University Survey', 'Academic & Industry Survey', '4th Rank', 'Ranking', '2025 Edition', 'Recognized as one of the leading private multidisciplinary universities in South India.', '#0B233B', 4),
      ('The Week - Hansa Research', 'National Technical Survey', '36th Rank', 'Ranking', 'India', 'Featured among India''s top technical universities for employability and academic innovation.', '#0B5299', 5),
      ('Academic Insights Top 50', 'Higher Education Review', '27th Rank', 'Recognition', 'National', 'Honored for engineering excellence, industry-integrated labs, and high-impact placements.', '#BE9337', 6);
  END IF;

  IF NOT EXISTS (SELECT 1 FROM public.governance_bodies) THEN
    INSERT INTO public.governance_bodies (body_name, member_name, designation, committee_role, category, tenure, sort_order) VALUES
      ('Governing Body', 'Dr. N. Sesha Reddy', 'Chancellor, Aditya University', 'Chairperson', 'Apex Governance', '2024 - 2029', 1),
      ('Governing Body', 'Sri N. Deepak Reddy', 'Pro-Chancellor', 'Member', 'Apex Governance', '2024 - 2029', 2),
      ('Governing Body', 'Dr. M. B. Srinivas', 'Vice-Chancellor', 'Ex-Officio Member', 'Apex Governance', '2024 - 2029', 3),
      ('Governing Body', 'Dr. G. Suresh', 'Registrar', 'Member Secretary', 'Apex Governance', '2024 - 2029', 4),
      ('Board of Management', 'Dr. M. B. Srinivas', 'Vice-Chancellor', 'Chairperson', 'Executive Management', '2024 - 2027', 5),
      ('Board of Management', 'Dr. A. Ramesh', 'Dean - Engineering', 'Member', 'Executive Management', '2024 - 2027', 6),
      ('Academic Council', 'Dr. M. B. Srinivas', 'Vice-Chancellor', 'Chairperson', 'Academic Governance', '2024 - 2027', 7),
      ('Academic Council', 'Dr. K. V. Rao', 'Dean - Computing', 'Member', 'Academic Governance', '2024 - 2027', 8),
      ('Finance Committee', 'Sri N. Deepak Reddy', 'Pro-Chancellor', 'Chairperson', 'Financial Governance', '2024 - 2027', 9),
      ('Finance Committee', 'CA B. Venkataramana', 'Chief Finance Officer', 'Member Secretary', 'Financial Governance', '2024 - 2027', 10);
  END IF;

  IF NOT EXISTS (SELECT 1 FROM public.approvals) THEN
    INSERT INTO public.approvals (authority, approval_number, title, issue_date, status, summary, reference_url, sort_order) VALUES
      ('Government of Andhra Pradesh', 'AP Act No. 3 of 2016 (Amended 2024)', 'Andhra Pradesh Private Universities Act Recognition', '2024-02-15', 'Active', 'Statutory notification establishing Aditya University as a State Private University at Surampalem, Kakinada District.', 'https://adityauniversity.in', 1),
      ('University Grants Commission (UGC)', 'F.No. 8-14/2024 (CPP-I/PU)', 'UGC Section 2(f) & 13 Compliance', '2024-04-08', 'Active', 'Included in the list of recognized State Private Universities empowered to award degrees under Section 22 of the UGC Act.', 'https://www.ugc.gov.in', 2),
      ('AICTE', 'F.No. South-Central/1-9318/2024', 'Approval for Technical & Management Programs', '2024-06-12', 'Active', 'Approval covering Engineering, Technology, Management, and Computer Applications programs.', 'https://www.aicte-india.org', 3),
      ('Pharmacy Council of India (PCI)', 'PCI-AP-2024-4419', 'Recognition for School of Pharmacy', '2024-07-02', 'Active', 'Statutory approval for B.Pharm, M.Pharmacy, and Pharm.D programs adhering to national standards.', 'https://www.pci.nic.in', 4);
  END IF;

  IF NOT EXISTS (SELECT 1 FROM public.schools) THEN
    INSERT INTO public.schools (slug, name, short_name, dean_name, departments, student_count, faculty_count, labs_count, description, accent_color, sort_order) VALUES
      ('school-of-engineering', 'School of Engineering', 'Engineering', 'Dr. A. Ramesh', ARRAY['Civil Engineering', 'Electrical & Electronics', 'Mechanical Engineering', 'Electronics & Communication'], 4200, 210, 48, 'Industry-aligned engineering programs accredited at NBA Tier-1 with hands-on maker spaces and core R&D labs.', '#0B5299', 1),
      ('school-of-computing', 'School of Computing', 'Computing', 'Dr. K. V. Rao', ARRAY['Computer Science & Engineering', 'AI & Machine Learning', 'Data Science', 'Cybersecurity', 'Information Technology'], 4850, 240, 36, 'Cutting-edge computing education spanning cloud systems, generative AI, full-stack software engineering, and competitive coding.', '#0B233B', 2),
      ('school-of-business', 'School of Business', 'Business', 'Dr. R. Madhavi', ARRAY['Finance & Fintech', 'Business Analytics', 'Marketing', 'Human Resources'], 1280, 68, 10, 'Experiential management education built on live case studies, Bloomberg-style simulation rooms, and startup incubation.', '#BE9337', 3),
      ('school-of-sciences', 'School of Sciences', 'Sciences', 'Dr. S. Prabhakar', ARRAY['Forensic Science', 'Biotechnology', 'Physics & Materials', 'Applied Mathematics'], 960, 58, 22, 'Research-intensive undergraduate and doctoral programs bridging pure science fundamentals with real-world laboratory discovery.', '#CF6C38', 4),
      ('school-of-pharmacy', 'School of Pharmacy', 'Pharmacy', 'Dr. N. Kavitha', ARRAY['Pharmaceutics', 'Pharmacology', 'Pharmaceutical Analysis', 'Clinical Pharmacy'], 740, 45, 18, 'PCI-approved pharmaceutical education focused on drug formulation, clinical trials, and regulatory excellence.', '#2E74B0', 5);
  END IF;

  IF NOT EXISTS (SELECT 1 FROM public.programs) THEN
    INSERT INTO public.programs (school_id, code, title, level, discipline, duration, intake, tuition_per_year, eligibility, highlights, is_featured, sort_order) VALUES
      ((SELECT id FROM public.schools WHERE slug = 'school-of-computing'), 'BT-CSE', 'B.Tech in Computer Science & Engineering', 'UG', 'Computing', '4 Years', 360, 195000, '10+2 with PCM (min 60%) / ASAT', ARRAY['NBA Tier-1', 'Global Cloud Tracks', 'AI Capstone Lab'], true, 1),
      ((SELECT id FROM public.schools WHERE slug = 'school-of-computing'), 'BT-AIML', 'B.Tech in Artificial Intelligence & ML', 'UG', 'Computing', '4 Years', 180, 210000, '10+2 with PCM (min 60%) / ASAT', ARRAY['GPU Supercomputing', 'Industry Co-taught', 'High Placements'], true, 2),
      ((SELECT id FROM public.schools WHERE slug = 'school-of-engineering'), 'BT-ECE', 'B.Tech in Electronics & Communication Engg.', 'UG', 'Engineering', '4 Years', 240, 165000, '10+2 with PCM (min 55%) / ASAT', ARRAY['VLSI & Embedded Lab', 'NBA Tier-1', 'IoT Center'], true, 3),
      ((SELECT id FROM public.schools WHERE slug = 'school-of-engineering'), 'BT-MECH', 'B.Tech in Mechanical Engineering', 'UG', 'Engineering', '4 Years', 120, 145000, '10+2 with PCM (min 50%) / ASAT', ARRAY['Robotics & CAD/CAM', 'EV Prototype Bay'], false, 4),
      ((SELECT id FROM public.schools WHERE slug = 'school-of-business'), 'BBA-GEN', 'BBA (Hons) with Business Analytics', 'UG', 'Business', '4 Years', 120, 125000, '10+2 in any stream (min 55%)', ARRAY['Live Case Studio', 'Startup Incubation'], false, 5),
      ((SELECT id FROM public.schools WHERE slug = 'school-of-sciences'), 'BSC-FOR', 'B.Sc (Hons) in Forensic Science', 'UG', 'Sciences', '4 Years', 60, 115000, '10+2 with Science (min 55%)', ARRAY['Crime Scene Lab', 'DNA Profiling Unit'], true, 6),
      ((SELECT id FROM public.schools WHERE slug = 'school-of-pharmacy'), 'BPHARM', 'Bachelor of Pharmacy (B.Pharm)', 'UG', 'Pharmacy', '4 Years', 100, 135000, '10+2 with PCB/PCM (min 50%)', ARRAY['PCI Approved', 'Clinical Training'], false, 7),
      ((SELECT id FROM public.schools WHERE slug = 'school-of-computing'), 'MT-DS', 'M.Tech in Data Science & AI', 'PG', 'Computing', '2 Years', 30, 155000, 'B.Tech/B.E. (min 60%) / GATE / ASAT', ARRAY['Research Fellowship', 'Industry Thesis'], true, 8),
      ((SELECT id FROM public.schools WHERE slug = 'school-of-business'), 'MBA-PRO', 'MBA in Strategy, Finance & Analytics', 'PG', 'Business', '2 Years', 180, 185000, 'Graduation (min 55%) / CAT / MAT / ASAT', ARRAY['Corporate Mentoring', 'Global Immersion'], true, 9),
      ((SELECT id FROM public.schools WHERE slug = 'school-of-computing'), 'MCA-CLD', 'MCA in Cloud & Full-Stack Engineering', 'PG', 'Computing', '2 Years', 120, 130000, 'BCA / B.Sc CS / Graduation with Maths', ARRAY['Hands-on DevOps', 'Placement Bootcamp'], false, 10),
      ((SELECT id FROM public.schools WHERE slug = 'school-of-sciences'), 'PHD-ALL', 'Ph.D. (Full-Time & Part-Time)', 'Ph.D.', 'Research', '3 - 5 Years', 45, 75000, 'Master''s degree (min 55%) + Entrance Test', ARRAY['Monthly Stipend', 'Scopus Guidance'], true, 11),
      ((SELECT id FROM public.schools WHERE slug = 'school-of-business'), 'EXEC-AI', 'Executive PG Diploma in AI Leadership', 'Executive', 'Business', '11 Months', 40, 140000, 'Working professionals with 2+ yrs exp.', ARRAY['Weekend Hybrid', 'Alumni Network'], false, 12);
  END IF;

  IF NOT EXISTS (SELECT 1 FROM public.campus_facilities) THEN
    INSERT INTO public.campus_facilities (name, category, capacity, timings, summary, features, image_url, sort_order) VALUES
      ('Central Learning Library', 'Academic', '1,800 Readers', '8:00 AM - 10:00 PM', 'Digital and print knowledge resource center housing 120,000+ volumes, IEEE/Scopus e-journals, and quiet research pods.', ARRAY['RFID Automation', 'Digital Repository', 'Group Discussion Rooms'], 'https://anjxmbyuylvrkncgtuyl.supabase.co/storage/v1/object/public/aditya-uploads/campus/campus-building.jpg', 1),
      ('Innovation & Research Labs', 'Labs', '130+ Specialized Labs', '8:30 AM - 8:00 PM', 'Dedicated laboratories for AI/ML, VLSI, Robotics, Drug Formulation, Forensic Analysis, and Renewable Energy.', ARRAY['24x7 Cloud GPU Cluster', 'Industry Partner Kits', 'Patent Support Desk'], 'https://anjxmbyuylvrkncgtuyl.supabase.co/storage/v1/object/public/aditya-uploads/campus/pharmacy-lab.jpg', 2),
      ('Residential Hostels & Dining', 'Hostel', '6,500+ Students', '24x7 Security', 'Separate modern hostels for men and women featuring high-speed Wi-Fi, study lounges, nutritious dining halls, and medical support.', ARRAY['AC & Non-AC Rooms', 'Biometric Access', 'Multi-Cuisine Mess'], 'https://anjxmbyuylvrkncgtuyl.supabase.co/storage/v1/object/public/aditya-uploads/campus/campus-walk.jpg', 3),
      ('Sports & Wellness Arena', 'Sports', '18 Acres', '5:30 AM - 8:30 PM', 'Olympic-standard tracks, indoor badminton and basketball courts, gymnasium, yoga pavilion, and athletic coaching.', ARRAY['Cricket & Football Grounds', 'Fitness Center', 'Physiotherapy Clinic'], 'https://anjxmbyuylvrkncgtuyl.supabase.co/storage/v1/object/public/aditya-uploads/campus/campus-green.jpg', 4),
      ('Eco-Friendly Green Campus', 'Academic', '180+ Acres', '24x7 Campus', 'Solar-powered academic blocks, rainwater harvesting systems, manicured gardens, and pedestrian-friendly boulevards.', ARRAY['Solar Microgrid', 'Zero-Waste Initiatives', 'EV Campus Shuttles'], 'https://anjxmbyuylvrkncgtuyl.supabase.co/storage/v1/object/public/aditya-uploads/campus/campus-building.jpg', 5),
      ('Transport Fleet & Connectivity', 'Transport', '110+ Buses', 'Daily Routes', 'GPS-tracked AC and non-AC bus network connecting Kakinada, Rajahmundry, Samalkot, Peddapuram, and surrounding towns.', ARRAY['Live Bus Tracking', 'Dedicated Railway Shuttle', 'Safe Commute'], 'https://anjxmbyuylvrkncgtuyl.supabase.co/storage/v1/object/public/aditya-uploads/campus/campus-green.jpg', 6);
  END IF;

  IF NOT EXISTS (SELECT 1 FROM public.placements) THEN
    INSERT INTO public.placements (student_name, company, package_lpa, branch, academic_year, sort_order) VALUES
      ('D. Veera Venkata Durga Bhan Raju', 'Global Product Engineering', 39.60, 'CSE', '2025-2026', 1),
      ('Y. Ramya', 'Cloud Infrastructure Corp', 31.62, 'AI & ML', '2025-2026', 2),
      ('N. Sai Raghavendra Nithin', 'Cloud Infrastructure Corp', 31.62, 'CSE', '2025-2026', 3),
      ('P. Srinivas', 'Enterprise Fintech Labs', 29.87, 'ECE', '2025-2026', 4);
  END IF;

  IF NOT EXISTS (SELECT 1 FROM public.news_events) THEN
    INSERT INTO public.news_events (title, category, event_date, location, summary, registration_open, sort_order) VALUES
      ('ASAT 2027 – Revised Schedule for Phase I Entrance Test', 'Admissions', '2027-01-18', 'Surampalem & Online Proctored', 'Aditya Scholastic Aptitude Test for B.Tech, BBA, B.Sc, and B.Pharm scholarship admissions.', true, 1),
      ('Mega Medical Camp Organized by NSS Units 2 & 7', 'Campus Life', '2026-12-12', 'University Health Pavilion', 'Community healthcare drive featuring free diagnostics, dental screening, and blood donation.', true, 2),
      ('Ph.D. Admissions Open – January 2027 Cohort', 'Research', '2027-01-25', 'Research & Development Cell', 'Full-time and part-time doctoral fellowship opportunities across all five schools.', true, 3),
      ('Knowledge Sharing Session with Prospective Inter Students', 'Event', '2026-12-20', 'Main Auditorium', 'Interactive career guidance, lab walk-throughs, and scholarship counseling hosted by the Admission Cell.', true, 4),
      ('Colours 2027 – Annual Cultural & Tech Extravaganza', 'Event', '2027-02-14', 'Open Air Theatre', 'Three-day celebration of music, hackathon sprints, robotics challenges, and national performances.', true, 5);
  END IF;

  IF NOT EXISTS (SELECT 1 FROM public.faqs) THEN
    INSERT INTO public.faqs (category, question, answer, keywords, sort_order) VALUES
      ('Admissions', 'How do I apply to Aditya University?', 'Click the gold "Apply Now" tab on the right edge or the "Admissions" button in the header to complete the online application form. Admissions are open for UG, PG, Ph.D., and Executive programs.', ARRAY['apply', 'admission', 'form', 'application', 'join'], 1),
      ('Accreditation', 'What is Aditya University''s NAAC grade and ranking?', 'Aditya University is accredited with NAAC A++ Grade, placed in the 151-200 NIRF University Rank Band, and holds NBA Tier-1 accreditation for CE, EEE, ME, ECE, CSE, and IT.', ARRAY['naac', 'rank', 'nirf', 'nba', 'accreditation', 'grade'], 2),
      ('Location', 'Where is Aditya University located?', 'Aditya University is located at Aditya Nagar, ADB Road, Surampalem, Kakinada District, Andhra Pradesh, India - 533437.', ARRAY['location', 'address', 'where', 'surampalem', 'kakinada', 'campus'], 3),
      ('Scholarships', 'Are merit scholarships available?', 'Yes! Merit scholarships up to 100% tuition fee waiver are offered based on ASAT scores, 10+2 board percentages, JEE/EAPCET ranks, and national sports achievements. Use our Scholarship Check tool to estimate your tier.', ARRAY['scholarship', 'fee', 'waiver', 'discount', 'merit'], 4),
      ('Contact', 'How can I contact the admissions office?', 'You can reach our Admissions Cell at +91 9989 776661 or email info@adityauniversity.in (Mon-Sat, 8:30 AM - 5:30 PM). You can also request a callback or book a campus visit directly here.', ARRAY['contact', 'phone', 'email', 'number', 'call', 'office'], 5),
      ('Hostel', 'Are hostel and transport facilities available?', 'Yes, we provide separate modern AC/Non-AC hostels for men and women accommodating 6,500+ students, plus 110+ GPS-tracked buses connecting Kakinada, Rajahmundry, and nearby towns.', ARRAY['hostel', 'bus', 'transport', 'accommodation', 'stay', 'room'], 6);
  END IF;
END $$;
