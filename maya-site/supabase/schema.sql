-- =====================================================================
-- Aditya University MAYA (DOTT) - Complete Supabase Schema & Seed Data
-- =====================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. PUBLIC READ CATALOG TABLES
CREATE TABLE IF NOT EXISTS public.maya_tracks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  track_no INT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  tagline TEXT NOT NULL,
  description TEXT NOT NULL,
  module_count INT DEFAULT 12,
  badge TEXT,
  accent_color TEXT DEFAULT '#F46E21',
  sort_order INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS public.maya_skill_tracks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  category TEXT NOT NULL, -- 'Owl Code', 'Employability', 'J-Path', 'Cloud & AI'
  level TEXT DEFAULT 'Beginner to Pro',
  duration_weeks INT DEFAULT 16,
  enrolled_count INT DEFAULT 0,
  progress_pct INT DEFAULT 60,
  accent_color TEXT DEFAULT '#0A569E',
  tools TEXT[] DEFAULT '{}',
  is_new BOOLEAN DEFAULT false,
  sort_order INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS public.maya_leaderboard (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  roll_no TEXT UNIQUE NOT NULL,
  student_name TEXT NOT NULL,
  branch TEXT NOT NULL,
  year_label TEXT DEFAULT 'III B.Tech',
  track_focus TEXT NOT NULL,
  xp_points INT NOT NULL DEFAULT 0,
  problems_solved INT DEFAULT 0,
  badges_count INT DEFAULT 0,
  streak_days INT DEFAULT 0,
  rank_order INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS public.maya_certifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  provider TEXT NOT NULL,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  voucher_available BOOLEAN DEFAULT true,
  accent_color TEXT DEFAULT '#0A569E',
  sort_order INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS public.maya_apps (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  tagline TEXT NOT NULL,
  platform TEXT NOT NULL,
  is_new BOOLEAN DEFAULT false,
  downloads_label TEXT DEFAULT '10K+',
  sort_order INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS public.maya_owl_problems (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  difficulty TEXT NOT NULL, -- 'Easy', 'Medium', 'Hard'
  topic TEXT NOT NULL,
  points INT DEFAULT 50,
  acceptance_pct INT DEFAULT 70,
  sort_order INT DEFAULT 0
);

-- 2. ALL DB-INTEGRATED SUBMISSION TABLES
CREATE TABLE IF NOT EXISTS public.maya_track_enrollments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  enroll_ref TEXT UNIQUE NOT NULL DEFAULT ('MYE-' || upper(substring(replace(gen_random_uuid()::text, '-', ''), 1, 6))),
  full_name TEXT NOT NULL,
  roll_no TEXT NOT NULL,
  email TEXT NOT NULL,
  mobile TEXT,
  branch TEXT NOT NULL,
  year_of_study TEXT NOT NULL,
  skill_track TEXT NOT NULL,
  preferred_slot TEXT DEFAULT 'Afternoon Lab (2–5 PM)',
  coding_level INT DEFAULT 5 CHECK (coding_level BETWEEN 1 AND 10),
  goals TEXT[] DEFAULT '{}',
  cert_voucher_opt_in BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.maya_hackathon_registrations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  team_ref TEXT UNIQUE NOT NULL DEFAULT ('HK-' || upper(substring(replace(gen_random_uuid()::text, '-', ''), 1, 6))),
  team_name TEXT NOT NULL,
  leader_name TEXT NOT NULL,
  leader_roll_no TEXT NOT NULL,
  leader_email TEXT NOT NULL,
  leader_mobile TEXT NOT NULL,
  branch TEXT NOT NULL,
  team_size INT DEFAULT 3 CHECK (team_size BETWEEN 1 AND 6),
  problem_track TEXT NOT NULL,
  participation_mode TEXT DEFAULT 'On-Campus (24 Hr)',
  tech_stack TEXT[] DEFAULT '{}',
  experience_rating INT DEFAULT 6 CHECK (experience_rating BETWEEN 1 AND 10),
  github_url TEXT,
  preferred_demo_date DATE,
  preferred_demo_time TIME,
  team_badge_color TEXT DEFAULT '#F46E21',
  need_mentor BOOLEAN DEFAULT true,
  need_hardware_kit BOOLEAN DEFAULT false,
  pitch_summary TEXT NOT NULL,
  pitch_deck_url TEXT,
  pitch_deck_name TEXT,
  pitch_deck_size_bytes BIGINT,
  resume_url TEXT,
  resume_name TEXT,
  rules_accepted BOOLEAN DEFAULT true,
  status TEXT DEFAULT 'Registered',
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.maya_cert_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  request_ref TEXT UNIQUE NOT NULL DEFAULT ('CRT-' || upper(substring(replace(gen_random_uuid()::text, '-', ''), 1, 6))),
  full_name TEXT NOT NULL,
  roll_no TEXT NOT NULL,
  email TEXT NOT NULL,
  mobile TEXT NOT NULL,
  provider TEXT NOT NULL,
  exam_target_date DATE,
  prep_mode TEXT DEFAULT 'Guided Lab Batch',
  voucher_needed BOOLEAN DEFAULT true,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.maya_feedback (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_ref TEXT UNIQUE NOT NULL DEFAULT ('MFDB-' || upper(substring(replace(gen_random_uuid()::text, '-', ''), 1, 6))),
  category TEXT NOT NULL DEFAULT 'Platform Experience',
  is_anonymous BOOLEAN DEFAULT false,
  full_name TEXT,
  roll_no TEXT,
  email TEXT,
  rating INT DEFAULT 5 CHECK (rating BETWEEN 1 AND 5),
  nps_score INT DEFAULT 9 CHECK (nps_score BETWEEN 0 AND 10),
  liked_modules TEXT[] DEFAULT '{}',
  message TEXT NOT NULL,
  attachment_url TEXT,
  attachment_name TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.maya_contact_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_ref TEXT UNIQUE NOT NULL DEFAULT ('MCNT-' || upper(substring(replace(gen_random_uuid()::text, '-', ''), 1, 6))),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  mobile TEXT,
  department TEXT DEFAULT 'DOTT Training Desk',
  inquiry_type TEXT DEFAULT 'General Query',
  urgency INT DEFAULT 3 CHECK (urgency BETWEEN 1 AND 5),
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  whatsapp_updates BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.maya_newsletter (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  frequency TEXT DEFAULT 'Weekly',
  topics TEXT[] DEFAULT '{Hackathons,Owl Code}',
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.maya_login_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  role_selected TEXT NOT NULL DEFAULT 'student',
  identifier TEXT NOT NULL,
  user_id UUID,
  auth_status TEXT NOT NULL DEFAULT 'demo_logged',
  note TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.maya_theme_preferences (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_key TEXT UNIQUE NOT NULL,
  theme_mode TEXT NOT NULL DEFAULT 'light',
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- 3. ROW LEVEL SECURITY
DO $$
DECLARE t TEXT;
BEGIN
  FOREACH t IN ARRAY ARRAY[
    'maya_tracks', 'maya_skill_tracks', 'maya_leaderboard',
    'maya_certifications', 'maya_apps', 'maya_owl_problems'
  ] LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY;', t);
    EXECUTE format('DROP POLICY IF EXISTS "public_read_%s" ON public.%I;', t, t);
    EXECUTE format('CREATE POLICY "public_read_%s" ON public.%I FOR SELECT TO anon, authenticated USING (true);', t, t);
  END LOOP;
END $$;

DO $$
DECLARE t TEXT;
BEGIN
  FOREACH t IN ARRAY ARRAY[
    'maya_track_enrollments', 'maya_hackathon_registrations',
    'maya_cert_requests', 'maya_feedback', 'maya_contact_messages',
    'maya_newsletter', 'maya_login_logs', 'maya_theme_preferences'
  ] LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY;', t);
    EXECUTE format('DROP POLICY IF EXISTS "public_insert_%s" ON public.%I;', t, t);
    EXECUTE format('CREATE POLICY "public_insert_%s" ON public.%I FOR INSERT TO anon, authenticated WITH CHECK (true);', t, t);
  END LOOP;
END $$;

DROP POLICY IF EXISTS "public_update_maya_theme" ON public.maya_theme_preferences;
CREATE POLICY "public_update_maya_theme" ON public.maya_theme_preferences FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);

-- Storage bucket
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'maya-uploads',
  'maya-uploads',
  true,
  5242880,
  ARRAY[
    'image/jpeg', 'image/png', 'image/webp', 'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ]
)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "public_upload_maya" ON storage.objects;
CREATE POLICY "public_upload_maya" ON storage.objects FOR INSERT TO anon, authenticated WITH CHECK (bucket_id = 'maya-uploads');
DROP POLICY IF EXISTS "public_read_maya" ON storage.objects;
CREATE POLICY "public_read_maya" ON storage.objects FOR SELECT TO anon, authenticated USING (bucket_id = 'maya-uploads');

-- 4. IDEMPOTENT SEED DATA
INSERT INTO public.maya_tracks (track_no, name, tagline, description, module_count, badge, accent_color, sort_order) VALUES
  (1, 'Learn', 'Interactive Core Modules', 'Structured video lessons, cheat sheets, and guided labs crafted by Aditya DOTT mentors.', 24, 'Core', '#0A569E', 1),
  (2, 'Practice', 'Owl Code Arena', 'Daily DSA, SQL, and language-specific challenges with real-time test-case evaluation.', 450, 'Hot', '#F46E21', 2),
  (3, 'Assess', 'Skill Benchmarks', 'Timed proctored assessments measuring readiness across coding, aptitude, and communication.', 60, 'Proctored', '#0F766E', 3),
  (4, 'Compete', 'Hackathons & Contests', '24-hour flagship hackathons, weekly coding sprints, and national innovation leagues.', 18, 'New', '#DC2626', 4),
  (5, 'Communicate', 'Verbal & Interview Labs', 'Mock HR/technical interviews, GD rooms, and accent-neutral business communication modules.', 32, 'Career', '#7C3AED', 5),
  (6, 'Build', 'Real-World Capstones', 'Ship deployed full-stack apps, AI pipelines, and cloud architectures for your GitHub portfolio.', 40, 'Portfolio', '#0284C7', 6),
  (7, 'Certify', 'Global Industry Credentials', 'Exam bootcamps and subsidized vouchers for Pega, Red Hat, CompTIA, Intel, AWS, and more.', 14, 'Verified', '#B45309', 7),
  (8, 'Career', 'J-Path & Drives', 'Track campus placement drives, shortlist alerts, resume reviews, and dream-company roadmaps.', 25, 'J-Path', '#15803D', 8)
ON CONFLICT (track_no) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description;

INSERT INTO public.maya_skill_tracks (slug, name, category, level, duration_weeks, enrolled_count, progress_pct, accent_color, tools, is_new, sort_order) VALUES
  ('full-stack-mern', 'Full Stack Development', 'Owl Code', 'Beginner to Pro', 20, 2840, 84, '#0A569E', ARRAY['React', 'Node.js', 'PostgreSQL', 'Docker'], false, 1),
  ('python-gen-ai', 'Python & Generative AI', 'Cloud & AI', 'Intermediate', 18, 2190, 76, '#F46E21', ARRAY['Python', 'PyTorch', 'LangChain', 'FastAPI'], true, 2),
  ('java-jpath', 'Java Enterprise & J-Path', 'J-Path', 'Beginner to Pro', 22, 3120, 91, '#15803D', ARRAY['Java 21', 'Spring Boot', 'Microservices', 'SQL'], false, 3),
  ('cyber-security', 'Cyber Security & Ethical Hacking', 'Cloud & AI', 'Intermediate', 16, 1280, 64, '#DC2626', ARRAY['Kali Linux', 'Wireshark', 'Burp Suite', 'SIEM'], false, 4),
  ('aws-cloud-devops', 'AWS Cloud & DevOps', 'Cloud & AI', 'Intermediate', 16, 1650, 72, '#B45309', ARRAY['AWS', 'Terraform', 'Kubernetes', 'GitHub Actions'], true, 5),
  ('flutter-mobile', 'Flutter Mobile Apps', 'Owl Code', 'Beginner to Mid', 14, 980, 68, '#0284C7', ARRAY['Dart', 'Flutter', 'Firebase', 'REST'], false, 6),
  ('dsa-competitive', 'DSA & Competitive Coding', 'Owl Code', 'All Levels', 24, 3490, 88, '#7C3AED', ARRAY['C++', 'Java', 'Python', 'DP & Graphs'], false, 7),
  ('employability-pro', 'Employability & Aptitude Pro', 'Employability', 'Placement Ready', 12, 4120, 94, '#0F766E', ARRAY['Quants', 'Logical', 'Mock HR', 'Resume Studio'], false, 8)
ON CONFLICT (slug) DO UPDATE SET enrolled_count = EXCLUDED.enrolled_count, progress_pct = EXCLUDED.progress_pct;

INSERT INTO public.maya_leaderboard (roll_no, student_name, branch, year_label, track_focus, xp_points, problems_solved, badges_count, streak_days, rank_order) VALUES
  ('23A91A0501', 'Karthikeya Reddy', 'CSE', 'III B.Tech', 'Owl Code · DSA', 9840, 412, 18, 64, 1),
  ('23A91A0542', 'Ananya Deshmukh', 'AI & ML', 'III B.Tech', 'Python & GenAI', 9420, 389, 16, 51, 2),
  ('23A91A1208', 'Sai Tejeshwara', 'IT', 'IV B.Tech', 'Full Stack MERN', 9180, 365, 15, 47, 3),
  ('23A91A0419', 'Meghana Pyla', 'ECE', 'III B.Tech', 'AWS & Cloud', 8860, 341, 14, 39, 4),
  ('23A91A0587', 'Harsha Vardhan', 'CSE', 'III B.Tech', 'Java J-Path', 8640, 328, 13, 33, 5),
  ('23A91A4215', 'Divya Sri Lanka', 'Data Sci', 'III B.Tech', 'Python & GenAI', 8390, 304, 12, 29, 6)
ON CONFLICT (roll_no) DO UPDATE SET xp_points = EXCLUDED.xp_points, rank_order = EXCLUDED.rank_order;

INSERT INTO public.maya_certifications (slug, provider, title, category, voucher_available, accent_color, sort_order) VALUES
  ('pega', 'Pega Systems', 'Certified Pega System Architect (PCSA)', 'Low-Code / Enterprise', true, '#0A569E', 1),
  ('redhat', 'Red Hat', 'RHCSA · System Administrator', 'Linux & Cloud', true, '#DC2626', 2),
  ('comptia', 'CompTIA', 'CompTIA Security+ & Network+', 'Cyber Security', true, '#B91C1C', 3),
  ('intel', 'Intel', 'Intel oneAPI & Edge AI Developer', 'AI & Compute', true, '#0284C7', 4),
  ('automation-anywhere', 'Automation Anywhere', 'Certified Essentials RPA Pro', 'Automation', true, '#F46E21', 5),
  ('aws-academy', 'AWS Academy', 'Cloud Practitioner & Solutions Architect', 'Cloud', true, '#D97706', 6)
ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title;

INSERT INTO public.maya_apps (slug, name, tagline, platform, is_new, downloads_label, sort_order) VALUES
  ('dott-lens', 'DoTT Lens', 'Live attendance, lab tracking, and technical mentor analytics.', 'Android & iOS', true, '15K+', 1),
  ('maya-mobile', 'Maya Student App', 'Courses, Owl Code streaks, and drive alerts on the go.', 'Android & iOS', true, '28K+', 2),
  ('owl-judge', 'Owl Code Sandbox', 'Fast mobile compiler & daily streak notifications.', 'Web · PWA', false, '12K+', 3),
  ('jpath-tracker', 'J-Path Drive Radar', 'Instant shortlist status, interview slots & offer history.', 'Android & Web', false, '19K+', 4)
ON CONFLICT (slug) DO UPDATE SET tagline = EXCLUDED.tagline;

INSERT INTO public.maya_owl_problems (code, title, difficulty, topic, points, acceptance_pct, sort_order) VALUES
  ('OWL-101', 'Two Sum with Sorted Pairs', 'Easy', 'Arrays & HashMap', 30, 88, 1),
  ('OWL-142', 'LRU Cache with TTL Expiry', 'Medium', 'Design & LinkedList', 60, 62, 2),
  ('OWL-219', 'Campus Bus Shortest Route (Dijkstra)', 'Medium', 'Graphs', 75, 58, 3),
  ('OWL-305', 'Detect Deadlock in Microservices', 'Hard', 'Topological Sort', 120, 39, 4),
  ('OWL-318', 'SQL Cohort Retention Window', 'Medium', 'SQL Analytics', 65, 67, 5)
ON CONFLICT (code) DO UPDATE SET title = EXCLUDED.title;
