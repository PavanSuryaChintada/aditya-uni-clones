-- =====================================================================
-- HackWithAditya 2026 (codeforge-site) - Supabase Schema & Seed Data
-- =====================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. PUBLIC READ CATALOG TABLES
CREATE TABLE IF NOT EXISTS public.codeforge_themes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  theme_no INT UNIQUE NOT NULL,
  code TEXT NOT NULL,
  title TEXT NOT NULL,
  tagline TEXT NOT NULL,
  description TEXT NOT NULL,
  prize_pool TEXT DEFAULT '₹75,000',
  partner TEXT,
  accent_color TEXT DEFAULT '#EE7428',
  sort_order INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS public.codeforge_timeline (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  step_key TEXT UNIQUE NOT NULL,
  phase_label TEXT NOT NULL,
  date_label TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  status TEXT DEFAULT 'Upcoming',
  sort_order INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS public.codeforge_schedule (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slot_key TEXT UNIQUE NOT NULL,
  day_no INT NOT NULL,
  hour_mark TEXT NOT NULL,
  title TEXT NOT NULL,
  venue TEXT NOT NULL,
  speaker_or_host TEXT,
  sort_order INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS public.codeforge_advisory (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  member_key TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  designation TEXT NOT NULL,
  organization TEXT NOT NULL,
  role_tag TEXT NOT NULL,
  initials TEXT NOT NULL,
  accent_color TEXT DEFAULT '#EE7428',
  sort_order INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS public.codeforge_shortlisted_teams (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  team_code TEXT UNIQUE NOT NULL,
  team_name TEXT NOT NULL,
  institution TEXT NOT NULL,
  theme_code TEXT NOT NULL,
  members_count INT DEFAULT 4,
  leader_name TEXT NOT NULL,
  status TEXT DEFAULT 'Shortlisted',
  sort_order INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS public.codeforge_videos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  video_key TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  speaker TEXT NOT NULL,
  duration TEXT NOT NULL,
  category TEXT NOT NULL,
  summary TEXT NOT NULL,
  sort_order INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS public.codeforge_faqs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  faq_key TEXT UNIQUE NOT NULL,
  category TEXT NOT NULL,
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  sort_order INT DEFAULT 0
);

-- 2. ALL DB-INTEGRATED SUBMISSION TABLES
CREATE TABLE IF NOT EXISTS public.codeforge_registrations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  team_ref TEXT UNIQUE NOT NULL DEFAULT ('HWA-' || upper(substring(replace(gen_random_uuid()::text, '-', ''), 1, 6))),
  team_name TEXT NOT NULL,
  leader_name TEXT NOT NULL,
  leader_email TEXT NOT NULL,
  leader_mobile TEXT NOT NULL,
  college_name TEXT NOT NULL,
  branch TEXT NOT NULL,
  year_of_study TEXT NOT NULL,
  state TEXT NOT NULL,
  theme_title TEXT NOT NULL,
  team_size INT DEFAULT 4 CHECK (team_size BETWEEN 2 AND 6),
  participation_mode TEXT DEFAULT 'On-Site Residential (48 Hr)',
  tshirt_size TEXT DEFAULT 'L',
  tech_stack TEXT[] DEFAULT '{}',
  dietary_prefs TEXT[] DEFAULT '{}',
  experience_level INT DEFAULT 6 CHECK (experience_level BETWEEN 1 AND 10),
  github_url TEXT,
  demo_video_url TEXT,
  preferred_check_in_date DATE,
  preferred_check_in_time TIME,
  team_badge_color TEXT DEFAULT '#EE7428',
  hostel_required BOOLEAN DEFAULT true,
  need_mentor BOOLEAN DEFAULT true,
  need_oracle_credits BOOLEAN DEFAULT true,
  pitch_summary TEXT NOT NULL,
  pitch_deck_url TEXT,
  pitch_deck_name TEXT,
  pitch_deck_size_bytes BIGINT,
  team_photo_url TEXT,
  team_photo_name TEXT,
  rules_accepted BOOLEAN NOT NULL DEFAULT true,
  status TEXT DEFAULT 'Registered',
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.codeforge_help_tickets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_ref TEXT UNIQUE NOT NULL DEFAULT ('HLP-' || upper(substring(replace(gen_random_uuid()::text, '-', ''), 1, 6))),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  mobile TEXT,
  team_ref TEXT,
  category TEXT DEFAULT 'Registration',
  urgency INT DEFAULT 3 CHECK (urgency BETWEEN 1 AND 5),
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  whatsapp_updates BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.codeforge_feedback (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_ref TEXT UNIQUE NOT NULL DEFAULT ('HFDB-' || upper(substring(replace(gen_random_uuid()::text, '-', ''), 1, 6))),
  is_anonymous BOOLEAN DEFAULT false,
  full_name TEXT,
  email TEXT,
  rating INT DEFAULT 5 CHECK (rating BETWEEN 1 AND 5),
  nps_score INT DEFAULT 9 CHECK (nps_score BETWEEN 0 AND 10),
  liked_aspects TEXT[] DEFAULT '{}',
  message TEXT NOT NULL,
  attachment_url TEXT,
  attachment_name TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.codeforge_newsletter (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  frequency TEXT DEFAULT 'Instant Alerts',
  topics TEXT[] DEFAULT '{HackWithAditya,Workshops}',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 3. ROW LEVEL SECURITY
DO $$
DECLARE t TEXT;
BEGIN
  FOREACH t IN ARRAY ARRAY[
    'codeforge_themes', 'codeforge_timeline', 'codeforge_schedule',
    'codeforge_advisory', 'codeforge_shortlisted_teams',
    'codeforge_videos', 'codeforge_faqs'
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
    'codeforge_registrations', 'codeforge_help_tickets',
    'codeforge_feedback', 'codeforge_newsletter'
  ] LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY;', t);
    EXECUTE format('DROP POLICY IF EXISTS "public_insert_%s" ON public.%I;', t, t);
    EXECUTE format('CREATE POLICY "public_insert_%s" ON public.%I FOR INSERT TO anon, authenticated WITH CHECK (true);', t, t);
  END LOOP;
END $$;

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'codeforge-uploads',
  'codeforge-uploads',
  true,
  5242880,
  ARRAY[
    'image/jpeg', 'image/png', 'image/webp', 'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation'
  ]
)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "public_upload_codeforge" ON storage.objects;
CREATE POLICY "public_upload_codeforge" ON storage.objects FOR INSERT TO anon, authenticated WITH CHECK (bucket_id = 'codeforge-uploads');
DROP POLICY IF EXISTS "public_read_codeforge" ON storage.objects;
CREATE POLICY "public_read_codeforge" ON storage.objects FOR SELECT TO anon, authenticated USING (bucket_id = 'codeforge-uploads');

-- 4. IDEMPOTENT SEED DATA
INSERT INTO public.codeforge_themes (theme_no, code, title, tagline, description, prize_pool, partner, accent_color, sort_order) VALUES
  (1, 'TH-01', 'Agentic AI & OpenAI Workflows', 'Autonomous Campus & Enterprise Copilots', 'Build reliable multi-step AI agents solving education, productivity, and developer workflows.', '₹1,00,000', 'OpenAI Student Collective', '#EE7428', 1),
  (2, 'TH-02', 'Oracle Cloud & Data Intelligence', 'Scalable Cloud-Native Architectures', 'Leverage Oracle Autonomous DB, APEX, and cloud pipelines for high-impact real-time systems.', '₹85,000', 'Oracle Academy', '#DC2626', 2),
  (3, 'TH-03', 'Cyber Defense & Anti-Phishing', 'Zero-Trust Identity & Browser Safety', 'Detect spoofed domains, deepfake scams, and credential theft before harm occurs.', '₹75,000', 'DOTT Security Lab', '#0F172A', 3),
  (4, 'TH-04', 'FinTech & Inclusive Banking', 'Smart Payments, Credit & Fraud Engines', 'Design frictionless micro-lending, compliance checks, and real-time anomaly detection.', '₹75,000', 'Industry Track', '#0284C7', 4),
  (5, 'TH-05', 'HealthTech & MedAI Diagnostics', 'Accessible Rural & Clinical Triage', 'Combine wearable telemetry, imaging, and multilingual voice interfaces for healthcare.', '₹75,000', 'Clinical AI Track', '#16A34A', 5),
  (6, 'TH-06', 'Smart Campus & IoT Automation', 'Connected Energy, Labs & Mobility', 'Prototype edge sensors, digital twins, and EV fleet optimization for university campuses.', '₹65,000', 'Maker Track', '#D97706', 6),
  (7, 'TH-07', 'GreenTech & Climate Resilience', 'AgriTech, Water & Carbon Forecasting', 'Empower Andhra Pradesh farmers and coastal towns with predictive climate analytics.', '₹65,000', 'Sustainability Track', '#059669', 7),
  (8, 'TH-08', 'Open Innovation — Prototype to Product', 'Any Stack · Zero Boundaries', 'Wildcard track for bold startup MVPs ready to graduate from hackathon demo to shipped product.', '₹1,00,000', 'Founders Track', '#7C3AED', 8)
ON CONFLICT (theme_no) DO UPDATE SET title = EXCLUDED.title, description = EXCLUDED.description;

INSERT INTO public.codeforge_timeline (step_key, phase_label, date_label, title, description, status, sort_order) VALUES
  ('tl-1', 'LEVEL 1 · OPEN', '01 NOV 2026', 'Team Registration & Idea Submission', 'Form a 2–6 member squad, pick your theme, and upload your pitch deck before the deadline.', 'Active', 1),
  ('tl-2', 'BOOTCAMP', '25 NOV 2026', 'Oracle & OpenAI Pre-Hack Workshops', 'Hands-on cloud credit setup, prompt engineering, and architecture review with mentors.', 'Upcoming', 2),
  ('tl-3', 'EVALUATION', '05 DEC 2026', 'Shortlist Announcement (Top 120 Teams)', 'Expert jury selects finalists for the 48-hour residential build sprint at Surampalem.', 'Upcoming', 3),
  ('tl-4', 'LEVEL 2 · FINALE', '18–20 DEC 2026', '48-Hour On-Site Residential Hackathon', 'Non-stop coding, midnight mentor clinics, live checkpoints, and grand jury demo day.', 'Upcoming', 4)
ON CONFLICT (step_key) DO UPDATE SET date_label = EXCLUDED.date_label, status = EXCLUDED.status;

INSERT INTO public.codeforge_schedule (slot_key, day_no, hour_mark, title, venue, speaker_or_host, sort_order) VALUES
  ('s1', 1, '00H · 09:00', 'Check-in, Swag Kit & Badge Printing', 'Main Auditorium Foyer', 'DOTT Volunteer Desk', 1),
  ('s2', 1, '02H · 11:00', 'Inauguration & Problem Statement Deep-Dive', 'Grand Amphitheatre', 'Leadership · Oracle · OpenAI', 2),
  ('s3', 1, '06H · 15:00', 'Architecture Review Checkpoint #1', 'Innovation Labs A–D', 'Industry Mentors', 3),
  ('s4', 2, '18H · 03:00', 'Midnight Chai, Debug Clinic & Mini-Quiz', 'Open Court', 'Owl Code Club', 4),
  ('s5', 2, '24H · 09:00', 'Mid-Sprint Live Prototype Evaluation', 'Innovation Labs A–D', 'Technical Jury', 5),
  ('s6', 2, '36H · 21:00', 'Pitch Polish & Load-Testing Bootcamp', 'Seminar Hall 2', 'Founders & Alumni', 6),
  ('s7', 3, '44H · 05:00', 'Code Freeze & Final Deck Submission', 'CodeForge Portal', 'Automated Evaluator', 7),
  ('s8', 3, '48H · 09:00', 'Grand Finale Demos & Prize Ceremony', 'Main Auditorium', 'External Jury Panel', 8)
ON CONFLICT (slot_key) DO UPDATE SET title = EXCLUDED.title;

INSERT INTO public.codeforge_advisory (member_key, full_name, designation, organization, role_tag, initials, accent_color, sort_order) VALUES
  ('adv-1', 'Sri N. Deepak Reddy', 'Pro-Chancellor', 'Aditya University', 'Chief Patron', 'ND', '#0F172A', 1),
  ('adv-2', 'Dr. M. B. Srinivas', 'Vice-Chancellor', 'Aditya University', 'Patron', 'MS', '#EE7428', 2),
  ('adv-3', 'Raghavendra Rao', 'Developer Relations Lead', 'Oracle Academy India', 'Track Chair', 'RR', '#DC2626', 3),
  ('adv-4', 'Anika Sharma', 'Campus Lead · APAC', 'OpenAI Student Collective', 'AI Jury Chair', 'AS', '#7C3AED', 4),
  ('adv-5', 'Dr. K. V. Rao', 'Dean · School of Computing', 'Aditya University', 'Program Director', 'KR', '#0284C7', 5),
  ('adv-6', 'T. Rajesh Kumar', 'Head · DOTT & Placements', 'Aditya University', 'Convener', 'TR', '#16A34A', 6)
ON CONFLICT (member_key) DO UPDATE SET designation = EXCLUDED.designation;

INSERT INTO public.codeforge_shortlisted_teams (team_code, team_name, institution, theme_code, members_count, leader_name, status, sort_order) VALUES
  ('HWA-001', 'ZeroTrust Ninjas', 'Aditya University', 'TH-03', 4, 'Karthikeya R.', 'Shortlisted', 1),
  ('HWA-002', 'Agentic Owls', 'Aditya University', 'TH-01', 4, 'Ananya D.', 'Shortlisted', 2),
  ('HWA-003', 'Oracle Forge', 'JNTUK Kakinada', 'TH-02', 3, 'Sai Teja V.', 'Shortlisted', 3),
  ('HWA-004', 'MedPulse AI', 'NIT Tadepalligudem', 'TH-05', 4, 'Meghana P.', 'Shortlisted', 4),
  ('HWA-005', 'DeltaPay Labs', 'IIIT Hyderabad', 'TH-04', 3, 'Rohan K.', 'Shortlisted', 5),
  ('HWA-006', 'AgriSight Vizag', 'AU College of Engg', 'TH-07', 4, 'Divya S.', 'Shortlisted', 6)
ON CONFLICT (team_code) DO UPDATE SET status = EXCLUDED.status;

INSERT INTO public.codeforge_videos (video_key, title, speaker, duration, category, summary, sort_order) VALUES
  ('v1', 'Building Multi-Agent Apps Safely', 'OpenAI Student Collective', '18:42', 'Workshop', 'Tool-calling guardrails, eval harnesses, and fast hackathon prototyping.', 1),
  ('v2', 'Deploy Full-Stack on Oracle Cloud Free Tier', 'Oracle Academy Team', '24:15', 'Cloud Lab', 'Spin up Autonomous DB, REST endpoints, and container hosting in minutes.', 2),
  ('v3', 'Winning a 48-Hour Jury Pitch', 'HackWithAditya Alumni', '12:10', 'Pitch Prep', 'Structuring live demos, failure fallbacks, and crisp business metrics.', 3)
ON CONFLICT (video_key) DO UPDATE SET title = EXCLUDED.title;

INSERT INTO public.codeforge_faqs (faq_key, category, question, answer, sort_order) VALUES
  ('fq1', 'Eligibility', 'Who can register for HackWithAditya 2026?', 'Undergraduate, postgraduate, and diploma students from any recognized institution across India can register in teams of 2 to 6 members.', 1),
  ('fq2', 'Cost', 'Is there any registration fee?', 'No — HackWithAditya 2026 is completely free. Shortlisted teams receive on-site residential accommodation, meals, high-speed Wi-Fi, and swag kits.', 2),
  ('fq3', 'Hardware', 'What should we bring for the 48-hour sprint?', 'Bring your laptops, chargers, extension cords, college ID cards, and any specialized IoT sensors if competing in TH-06.', 3),
  ('fq4', 'Credits', 'Do participants get Oracle Cloud & AI API credits?', 'Yes! Every shortlisted squad receives Oracle Academy sandbox credits and guided access to OpenAI Student Collective starter kits.', 4)
ON CONFLICT (faq_key) DO UPDATE SET answer = EXCLUDED.answer;
