-- =====================================================================
-- Aditya University Online Site (Executive MBA) - Complete Supabase Schema
-- =====================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- =====================================================================
-- 1. PUBLIC READ CATALOG TABLES
-- =====================================================================

CREATE TABLE IF NOT EXISTS public.online_hero_slides (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slide_key TEXT UNIQUE NOT NULL,
  badge_text TEXT NOT NULL,
  headline_white TEXT NOT NULL,
  headline_gold TEXT NOT NULL,
  subtitle TEXT NOT NULL,
  highlights JSONB NOT NULL DEFAULT '[]'::jsonb,
  background_url TEXT NOT NULL,
  cta_label TEXT DEFAULT 'Download Brochure & Get Counseling',
  sort_order INT NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT true
);

CREATE TABLE IF NOT EXISTS public.online_accreditations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  subtitle TEXT,
  category TEXT DEFAULT 'Accreditation',
  sort_order INT NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS public.online_programs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  specialization_name TEXT NOT NULL,
  program_title TEXT NOT NULL,
  duration TEXT NOT NULL DEFAULT '2 Years · 4 Semesters',
  mode TEXT NOT NULL DEFAULT '100% Online · Weekend Live',
  tuition_total NUMERIC(10, 2) NOT NULL DEFAULT 350000,
  tuition_per_year NUMERIC(10, 2) NOT NULL DEFAULT 175000,
  emi_starting NUMERIC(10, 2) NOT NULL DEFAULT 9999,
  ai_credential TEXT DEFAULT 'PG Diploma in AI (SUNY US Pathway)',
  eligibility TEXT DEFAULT 'Bachelor''s Degree + Min. 2 Yrs Work Experience',
  highlights TEXT[] DEFAULT '{}',
  tools_covered TEXT[] DEFAULT '{}',
  career_roles TEXT[] DEFAULT '{}',
  seats_left INT DEFAULT 14,
  is_popular BOOLEAN DEFAULT false,
  sort_order INT NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS public.online_curriculum_modules (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  semester_no INT NOT NULL,
  semester_title TEXT NOT NULL,
  module_code TEXT UNIQUE NOT NULL,
  module_name TEXT NOT NULL,
  credits INT DEFAULT 3,
  track TEXT DEFAULT 'Core Management',
  summary TEXT,
  sort_order INT NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS public.online_faqs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category TEXT NOT NULL DEFAULT 'Admissions',
  question TEXT UNIQUE NOT NULL,
  answer TEXT NOT NULL,
  sort_order INT NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS public.online_testimonials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT UNIQUE NOT NULL,
  role_before TEXT NOT NULL,
  role_after TEXT NOT NULL,
  company TEXT NOT NULL,
  specialization TEXT NOT NULL,
  salary_hike TEXT,
  quote TEXT NOT NULL,
  initials TEXT NOT NULL,
  accent_color TEXT DEFAULT '#13294B',
  rating INT DEFAULT 5 CHECK (rating BETWEEN 1 AND 5),
  sort_order INT NOT NULL DEFAULT 0
);

-- =====================================================================
-- 2. ALL DB-INTEGRATED INPUT / SUBMISSION TABLES
-- =====================================================================

-- Hero "Get Free Counseling" quick lead form
CREATE TABLE IF NOT EXISTS public.online_counseling_leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_ref TEXT UNIQUE NOT NULL DEFAULT ('OMB-' || upper(substring(replace(gen_random_uuid()::text, '-', ''), 1, 6))),
  full_name TEXT NOT NULL,
  mobile TEXT NOT NULL,
  email TEXT NOT NULL,
  specialization TEXT NOT NULL,
  work_experience_years INT,
  city TEXT,
  preferred_batch TEXT DEFAULT 'Weekend Executive',
  source_section TEXT DEFAULT 'Hero Counseling Card',
  source_slide INT DEFAULT 5,
  brochure_downloaded BOOLEAN DEFAULT true,
  consent_accepted BOOLEAN NOT NULL DEFAULT true,
  status TEXT DEFAULT 'New Lead',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Comprehensive Multi-Input Executive MBA Online Application
CREATE TABLE IF NOT EXISTS public.online_applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  application_ref TEXT UNIQUE NOT NULL DEFAULT ('EMBA-' || to_char(now(), 'YYYY') || '-' || upper(substring(replace(gen_random_uuid()::text, '-', ''), 1, 6))),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  mobile TEXT NOT NULL,
  alt_mobile TEXT,
  date_of_birth DATE,
  gender TEXT,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  linkedin_url TEXT,
  current_company TEXT,
  current_designation TEXT,
  industry_sector TEXT,
  work_experience_years NUMERIC(4, 1) DEFAULT 2,
  current_ctc_lpa NUMERIC(6, 2),
  highest_qualification TEXT NOT NULL,
  graduation_percentage NUMERIC(5, 2),
  specialization TEXT NOT NULL,
  preferred_batch TEXT DEFAULT 'Weekend Live (Sat & Sun)',
  study_mode TEXT DEFAULT '100% Online + AI Lab',
  skills_focus TEXT[] DEFAULT '{}',
  learning_goals TEXT[] DEFAULT '{}',
  preferred_contact_channels TEXT[] DEFAULT '{Phone,WhatsApp,Email}',
  career_readiness_score INT DEFAULT 8 CHECK (career_readiness_score BETWEEN 1 AND 10),
  scholarship_needed BOOLEAN DEFAULT true,
  emi_option_interest BOOLEAN DEFAULT true,
  ai_certification_addon BOOLEAN DEFAULT true,
  whatsapp_updates BOOLEAN DEFAULT true,
  preferred_interview_date DATE,
  preferred_interview_time TIME,
  cohort_badge_color TEXT DEFAULT '#13294B',
  statement_of_purpose TEXT,
  resume_url TEXT,
  resume_name TEXT,
  resume_size_bytes BIGINT,
  id_proof_url TEXT,
  id_proof_name TEXT,
  terms_accepted BOOLEAN NOT NULL DEFAULT true,
  status TEXT DEFAULT 'Submitted',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Schedule a 1-on-1 Callback Form
CREATE TABLE IF NOT EXISTS public.online_callback_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  callback_ref TEXT UNIQUE NOT NULL DEFAULT ('CB-' || upper(substring(replace(gen_random_uuid()::text, '-', ''), 1, 6))),
  full_name TEXT NOT NULL,
  mobile TEXT NOT NULL,
  email TEXT NOT NULL,
  specialization TEXT NOT NULL,
  preferred_date DATE NOT NULL,
  preferred_time TIME NOT NULL,
  timezone TEXT DEFAULT 'IST (UTC+5:30)',
  call_language TEXT DEFAULT 'English',
  experience_level TEXT DEFAULT '2 - 5 Years',
  topics_to_discuss TEXT[] DEFAULT '{}',
  urgency_rating INT DEFAULT 3 CHECK (urgency_rating BETWEEN 1 AND 5),
  whatsapp_confirm BOOLEAN DEFAULT true,
  notes TEXT,
  status TEXT DEFAULT 'Scheduled',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Brochure Download Tracking
CREATE TABLE IF NOT EXISTS public.online_brochure_downloads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  mobile TEXT NOT NULL,
  specialization TEXT NOT NULL,
  brochure_type TEXT DEFAULT 'Executive MBA + AI Certification Brochure',
  source_section TEXT DEFAULT 'Hero Card',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Interactive Fee, EMI & Scholarship Calculator Submissions
CREATE TABLE IF NOT EXISTS public.online_emi_checks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  calc_ref TEXT UNIQUE NOT NULL DEFAULT ('EMI-' || upper(substring(replace(gen_random_uuid()::text, '-', ''), 1, 6))),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  mobile TEXT NOT NULL,
  specialization TEXT NOT NULL,
  total_fee NUMERIC(10, 2) NOT NULL,
  scholarship_pct INT DEFAULT 0,
  scholarship_amount NUMERIC(10, 2) DEFAULT 0,
  down_payment NUMERIC(10, 2) DEFAULT 35000,
  tenure_months INT DEFAULT 24,
  monthly_emi NUMERIC(10, 2) NOT NULL,
  work_experience_years INT DEFAULT 3,
  graduation_percentage NUMERIC(5, 2) DEFAULT 70,
  corporate_sponsored BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Feedback, Reviews & Rating Submissions
CREATE TABLE IF NOT EXISTS public.online_feedback_reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_ref TEXT UNIQUE NOT NULL DEFAULT ('FDB-' || upper(substring(replace(gen_random_uuid()::text, '-', ''), 1, 6))),
  submission_type TEXT NOT NULL DEFAULT 'Counseling Feedback',
  is_anonymous BOOLEAN DEFAULT false,
  full_name TEXT,
  email TEXT,
  rating INT DEFAULT 5 CHECK (rating BETWEEN 1 AND 5),
  nps_score INT DEFAULT 9 CHECK (nps_score BETWEEN 0 AND 10),
  highlights_liked TEXT[] DEFAULT '{}',
  message TEXT NOT NULL,
  attachment_url TEXT,
  attachment_name TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Newsletter & Webinar Alert Subscriptions
CREATE TABLE IF NOT EXISTS public.online_newsletter_subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  frequency TEXT DEFAULT 'Weekly',
  topics TEXT[] DEFAULT '{Executive MBA,AI Webinars}',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Floating WhatsApp Chat Sessions & Messages
CREATE TABLE IF NOT EXISTS public.online_chat_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_key TEXT UNIQUE NOT NULL,
  visitor_name TEXT,
  visitor_phone TEXT,
  specialization_interest TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.online_chat_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_key TEXT NOT NULL REFERENCES public.online_chat_sessions(session_key) ON DELETE CASCADE,
  sender TEXT NOT NULL CHECK (sender IN ('user', 'bot')),
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- WhatsApp / Call CTA Click Log
CREATE TABLE IF NOT EXISTS public.online_cta_clicks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  cta_type TEXT NOT NULL,
  source_section TEXT NOT NULL,
  page_url TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- =====================================================================
-- 3. ROW LEVEL SECURITY (RLS)
-- =====================================================================

DO $$
DECLARE
  t TEXT;
BEGIN
  FOREACH t IN ARRAY ARRAY[
    'online_hero_slides',
    'online_accreditations',
    'online_programs',
    'online_curriculum_modules',
    'online_faqs',
    'online_testimonials'
  ] LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY;', t);
    EXECUTE format('DROP POLICY IF EXISTS "public_read_%s" ON public.%I;', t, t);
    EXECUTE format('CREATE POLICY "public_read_%s" ON public.%I FOR SELECT TO anon, authenticated USING (true);', t, t);
  END LOOP;
END $$;

DO $$
DECLARE
  t TEXT;
BEGIN
  FOREACH t IN ARRAY ARRAY[
    'online_counseling_leads',
    'online_applications',
    'online_callback_requests',
    'online_brochure_downloads',
    'online_emi_checks',
    'online_feedback_reviews',
    'online_newsletter_subscriptions',
    'online_cta_clicks'
  ] LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY;', t);
    EXECUTE format('DROP POLICY IF EXISTS "public_insert_%s" ON public.%I;', t, t);
    EXECUTE format('CREATE POLICY "public_insert_%s" ON public.%I FOR INSERT TO anon, authenticated WITH CHECK (true);', t, t);
  END LOOP;
END $$;

-- Allow read-back of just-submitted lead/application refs where needed (safe aggregate/insert return uses anon returning or insert only;
-- note Supabase JS .insert().select() needs SELECT policy OR don't call .select() — we enable select only on chat & handle refs client-side or allow non-PII? Better: keep PII protected without public SELECT!)

ALTER TABLE public.online_chat_sessions ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "public_insert_online_chat_sessions" ON public.online_chat_sessions;
CREATE POLICY "public_insert_online_chat_sessions" ON public.online_chat_sessions FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "public_select_online_chat_sessions" ON public.online_chat_sessions;
CREATE POLICY "public_select_online_chat_sessions" ON public.online_chat_sessions FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "public_update_online_chat_sessions" ON public.online_chat_sessions;
CREATE POLICY "public_update_online_chat_sessions" ON public.online_chat_sessions FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);

ALTER TABLE public.online_chat_messages ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "public_insert_online_chat_messages" ON public.online_chat_messages;
CREATE POLICY "public_insert_online_chat_messages" ON public.online_chat_messages FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "public_select_online_chat_messages" ON public.online_chat_messages;
CREATE POLICY "public_select_online_chat_messages" ON public.online_chat_messages FOR SELECT TO anon, authenticated USING (true);

-- Dedicated public upload bucket for Executive MBA resumes, ID proofs & feedback attachments
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'online-uploads',
  'online-uploads',
  true,
  5242880,
  ARRAY[
    'image/jpeg',
    'image/png',
    'image/webp',
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ]
)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "public_upload_online" ON storage.objects;
CREATE POLICY "public_upload_online" ON storage.objects
  FOR INSERT TO anon, authenticated
  WITH CHECK (bucket_id = 'online-uploads');

DROP POLICY IF EXISTS "public_read_online" ON storage.objects;
CREATE POLICY "public_read_online" ON storage.objects
  FOR SELECT TO anon, authenticated
  USING (bucket_id = 'online-uploads');

-- =====================================================================
-- 4. IDEMPOTENT SEED DATA
-- =====================================================================

INSERT INTO public.online_hero_slides (
  slide_key, badge_text, headline_white, headline_gold, subtitle, highlights, background_url, sort_order
) VALUES
(
  'slide-1-dual-degree',
  'Global Dual Credential',
  'Online MBA + PG Diploma in AI from',
  'SUNY, New York',
  'Earn Two Recognized Credentials | Weekend Live Classes | Apply Today',
  '["Dual Global Recognition", "GenAI & Analytics Labs", "NAAC A++ Accredited", "CXO 1-on-1 Mentorship"]'::jsonb,
  '/images/hero-boardroom.jpg',
  1
),
(
  'slide-2-weekend',
  'Designed for Leaders',
  'Advance Your Career Without',
  'Pausing Your Job',
  'Flexible Saturday & Sunday Live Interactive Sessions + LMS Recordings',
  '["100% Online · Weekend Mode", "24/7 Cloud LMS Access", "Case-Based Pedagogy", "Recorded Backup Classes"]'::jsonb,
  '/images/hero-online-class.jpg',
  2
),
(
  'slide-3-big4',
  'Industry-Integrated',
  'Learn Strategic Management with',
  'Big 4 Exposure',
  'Live Consulting Capstones, Boardroom Simulations & Global Mentors',
  '["Deloitte, PwC, EY & KPMG Cases", "Live Business Capstones", "Executive Peer Network", "Placement & Hike Support"]'::jsonb,
  '/images/hero-boardroom.jpg',
  3
),
(
  'slide-4-scholarships',
  'Scholarships Open',
  'Merit & Corporate Waivers up to',
  '25% Fee Scholarship',
  'No-Cost EMI Starting ₹9,999/Month | Flexible Semester Payments',
  '["Up to 25% Merit Waiver", "0% Interest EMI Plans", "Corporate Sponsorship Ready", "Instant Eligibility Check"]'::jsonb,
  '/images/hero-online-class.jpg',
  4
),
(
  'slide-5-closing-soon',
  'Admissions Closing Soon',
  'Executive MBA for Working Professionals –',
  'Admissions Closing Soon',
  'Weekend Online MBA + AI Certification | Limited Seats | Apply Now',
  '["100% Online · Weekend Classes", "AI Certification Included", "NAAC A++ Accredited", "Big 4 Industry Exposure"]'::jsonb,
  '/images/hero-exec-mba.jpg',
  5
),
(
  'slide-6-ai-track',
  'Future-Ready Curriculum',
  'Master GenAI, Analytics &',
  'Strategic Leadership',
  'Hands-on Python, Power BI, Tableau & Executive AI Decision Frameworks',
  '["AI Strategy Capstone", "BI & Analytics Bootcamp", "Industry Expert Faculty", "Verified Digital Badges"]'::jsonb,
  '/images/hero-boardroom.jpg',
  6
),
(
  'slide-7-alumni',
  '40+ Years Legacy',
  'Join a Powerful Network of',
  '50,000+ Global Alumni',
  'NAAC A++ · NIRF 151–200 · AACSB Member · UGC Entitled Degrees',
  '["Global Alumni Chapters", "Founder & CXO Roundtables", "Lifelong Career Services", "Campus Immersion Option"]'::jsonb,
  '/images/hero-exec-mba.jpg',
  7
)
ON CONFLICT (slide_key) DO UPDATE SET
  badge_text = EXCLUDED.badge_text,
  headline_white = EXCLUDED.headline_white,
  headline_gold = EXCLUDED.headline_gold,
  subtitle = EXCLUDED.subtitle,
  highlights = EXCLUDED.highlights,
  background_url = EXCLUDED.background_url,
  sort_order = EXCLUDED.sort_order;

INSERT INTO public.online_accreditations (code, title, subtitle, category, sort_order) VALUES
  ('nirf', 'NIRF', 'Rank Band 151–200', 'Ranking', 1),
  ('naac', 'NAAC', 'A++ Grade Accredited', 'Accreditation', 2),
  ('nba', 'NBA', 'Tier 1 Accredited', 'Accreditation', 3),
  ('the', 'Times Higher Education', 'Impact Rank', 'Ranking', 4),
  ('qs', 'QS I-GAUGE', 'Diamond Rating', 'Rating', 5),
  ('aacsb', 'AACSB', 'Business Education Alliance Member', 'Membership', 6),
  ('aima', 'AIMA', 'All India Management Association', 'Membership', 7),
  ('cii', 'CII', 'Confederation of Indian Industry', 'Membership', 8)
ON CONFLICT (code) DO UPDATE SET
  title = EXCLUDED.title,
  subtitle = EXCLUDED.subtitle,
  category = EXCLUDED.category,
  sort_order = EXCLUDED.sort_order;

INSERT INTO public.online_programs (
  slug, specialization_name, program_title, duration, mode, tuition_total, tuition_per_year, emi_starting, ai_credential, eligibility, highlights, tools_covered, career_roles, seats_left, is_popular, sort_order
) VALUES
  ('finance-fintech', 'Finance & Fintech', 'Executive MBA in Finance & Fintech', '2 Years · 4 Semesters', '100% Online · Weekend Live', 350000, 175000, 9999, 'AI in Financial Modeling & Risk', 'Bachelor''s Degree + Min. 2 Yrs Experience', ARRAY['Corporate Valuation', 'AI Risk Analytics', 'Fintech & DeFi Strategy'], ARRAY['Excel VBA', 'Power BI', 'Bloomberg Sim', 'Python Finance'], ARRAY['VP Finance', 'Investment Strategist', 'Fintech Product Lead'], 9, true, 1),
  ('business-analytics-ai', 'Business Analytics & AI', 'Executive MBA in Business Analytics & AI', '2 Years · 4 Semesters', '100% Online · Weekend Live', 350000, 175000, 9999, 'PG Diploma in AI (SUNY Pathway)', 'Bachelor''s Degree + Min. 2 Yrs Experience', ARRAY['GenAI Decision Systems', 'Predictive Modeling', 'Big 4 Analytics Cases'], ARRAY['Python', 'SQL', 'Tableau', 'Power BI', 'LangChain'], ARRAY['Head of Analytics', 'AI Program Manager', 'Strategy Consultant'], 6, true, 2),
  ('marketing-growth', 'Marketing & Digital Growth', 'Executive MBA in Marketing & Digital Growth', '2 Years · 4 Semesters', '100% Online · Weekend Live', 350000, 175000, 9999, 'AI-Driven Consumer Insights', 'Bachelor''s Degree + Min. 2 Yrs Experience', ARRAY['Brand Architecture', 'Omnichannel Growth', 'MarTech Automation'], ARRAY['GA4', 'HubSpot', 'Meta Ads AI', 'Tableau'], ARRAY['CMO Track', 'Head of Growth', 'Brand Director'], 12, true, 3),
  ('human-resources', 'Human Resources & Leadership', 'Executive MBA in Human Resources & Leadership', '2 Years · 4 Semesters', '100% Online · Weekend Live', 350000, 175000, 9999, 'People Analytics & HR Tech', 'Bachelor''s Degree + Min. 2 Yrs Experience', ARRAY['People Analytics', 'Org Transformation', 'Executive Coaching'], ARRAY['Workday Sim', 'Power BI HR', 'Qualtrics'], ARRAY['CHRO Track', 'VP Talent', 'HR Business Partner'], 14, false, 4),
  ('supply-chain', 'Logistics & Supply Chain', 'Executive MBA in Logistics & Supply Chain', '2 Years · 4 Semesters', '100% Online · Weekend Live', 350000, 175000, 9999, 'AI Demand Forecasting', 'Bachelor''s Degree + Min. 2 Yrs Experience', ARRAY['Global Sourcing', 'Lean Six Sigma', 'Smart Logistics'], ARRAY['SAP Sim', 'Tableau', 'Excel Solver'], ARRAY['Supply Chain Head', 'Operations Director', 'Procurement Lead'], 11, false, 5),
  ('operations-project', 'Operations & Project Management', 'Executive MBA in Operations & Project Management', '2 Years · 4 Semesters', '100% Online · Weekend Live', 350000, 175000, 9999, 'Agile + AI Operations Lab', 'Bachelor''s Degree + Min. 2 Yrs Experience', ARRAY['PMP-Aligned Curriculum', 'Digital Supply Nets', 'Quality Leadership'], ARRAY['Jira', 'MS Project', 'Power BI', 'Minitab'], ARRAY['COO Track', 'Program Director', 'Delivery Head'], 10, false, 6),
  ('it-digital-transformation', 'IT & Digital Transformation', 'Executive MBA in IT & Digital Transformation', '2 Years · 4 Semesters', '100% Online · Weekend Live', 350000, 175000, 9999, 'Enterprise GenAI Architecture', 'Bachelor''s Degree + Min. 2 Yrs Experience', ARRAY['Cloud Economics', 'Cyber Governance', 'Product Strategy'], ARRAY['AWS Sim', 'Figma', 'Azure AI', 'Notion'], ARRAY['CIO Track', 'Digital Product Head', 'Transformation Lead'], 8, true, 7),
  ('healthcare-management', 'Healthcare & Pharma Management', 'Executive MBA in Healthcare & Pharma Management', '2 Years · 4 Semesters', '100% Online · Weekend Live', 350000, 175000, 9999, 'Healthcare AI & Analytics', 'Bachelor''s Degree + Min. 2 Yrs Experience', ARRAY['Hospital Strategy', 'Regulatory Affairs', 'HealthTech Innovation'], ARRAY['Power BI', 'SPSS', 'Excel Analytics'], ARRAY['Hospital Director', 'Pharma Strategy Lead', 'HealthTech Ops'], 15, false, 8)
ON CONFLICT (slug) DO UPDATE SET
  specialization_name = EXCLUDED.specialization_name,
  program_title = EXCLUDED.program_title,
  seats_left = EXCLUDED.seats_left,
  is_popular = EXCLUDED.is_popular;

INSERT INTO public.online_curriculum_modules (semester_no, semester_title, module_code, module_name, credits, track, summary, sort_order) VALUES
  (1, 'Semester 1 · Management Core & AI Foundations', 'EMBA-101', 'Managerial Economics & Global Markets', 4, 'Core Management', 'Strategic micro/macro frameworks, pricing elasticity, and policy decisions.', 1),
  (1, 'Semester 1 · Management Core & AI Foundations', 'EMBA-102', 'Financial Accounting & Corporate Reporting', 4, 'Core Management', 'Balance sheet mastery, cash-flow forecasting, and investor communication.', 2),
  (1, 'Semester 1 · Management Core & AI Foundations', 'EMBA-103', 'Foundations of Artificial Intelligence for Leaders', 4, 'AI Certification', 'Prompt engineering, GenAI business workflows, and responsible AI governance.', 3),
  (1, 'Semester 1 · Management Core & AI Foundations', 'EMBA-104', 'Organizational Behavior & Executive Presence', 3, 'Leadership', 'Cross-functional team dynamics, conflict negotiation, and board storytelling.', 4),
  (2, 'Semester 2 · Functional Mastery & Analytics', 'EMBA-201', 'Marketing Strategy & Growth Analytics', 4, 'Core Management', 'Customer segmentation, digital funnels, and AI-powered campaign attribution.', 5),
  (2, 'Semester 2 · Functional Mastery & Analytics', 'EMBA-202', 'Operations, Supply Chain & Quality Excellence', 4, 'Core Management', 'Lean workflows, bottleneck analytics, and resilient global logistics.', 6),
  (2, 'Semester 2 · Functional Mastery & Analytics', 'EMBA-203', 'Business Analytics with Python & Power BI', 4, 'AI Certification', 'Hands-on dashboards, forecasting models, and automated executive KPIs.', 7),
  (2, 'Semester 2 · Functional Mastery & Analytics', 'EMBA-204', 'Corporate Finance & Capital Allocation', 4, 'Core Management', 'WACC, M&A valuation, working capital strategy, and risk hedging.', 8),
  (3, 'Semester 3 · Specialization & Big 4 Labs', 'EMBA-301', 'Specialization Elective I & II', 8, 'Specialization', 'Deep-dive tracks across Finance, Analytics, Marketing, HR, or Supply Chain.', 9),
  (3, 'Semester 3 · Specialization & Big 4 Labs', 'EMBA-302', 'Big 4 Industry Case Simulation Studio', 4, 'Industry Lab', 'Live boardroom simulations mentored by leaders from Big 4 consulting firms.', 10),
  (3, 'Semester 3 · Specialization & Big 4 Labs', 'EMBA-303', 'Strategic Leadership & Change Management', 4, 'Leadership', 'M&A integration, cultural transformation, and stakeholder governance.', 11),
  (4, 'Semester 4 · Capstone & Executive Immersion', 'EMBA-401', 'Specialization Elective III & IV', 8, 'Specialization', 'Advanced strategic electives tailored to senior leadership transitions.', 12),
  (4, 'Semester 4 · Capstone & Executive Immersion', 'EMBA-402', 'Live Enterprise Consulting Capstone', 6, 'Capstone', 'End-to-end strategic transformation project presented to a CXO jury.', 13),
  (4, 'Semester 4 · Capstone & Executive Immersion', 'EMBA-403', 'GenAI Strategy & Boardroom Ethics', 3, 'AI Certification', 'Scaling enterprise AI responsibly with measurable ROI governance.', 14)
ON CONFLICT (module_code) DO UPDATE SET
  module_name = EXCLUDED.module_name,
  summary = EXCLUDED.summary;

INSERT INTO public.online_faqs (category, question, answer, sort_order) VALUES
  ('Admissions', 'Who is eligible for the Executive MBA for Working Professionals?', 'Graduates with a recognized Bachelor''s degree (any discipline) and a minimum of 2 years of full-time professional work experience are eligible to apply. Entrepreneurs and family-business leaders may also qualify.', 1),
  ('Format', 'Are classes completely online or do I need to quit my job?', 'The program is 100% online with live interactive weekend classes on Saturdays and Sundays, backed by recorded sessions inside the 24/7 LMS—specifically built so you accelerate your career without pausing your job.', 2),
  ('AI Certification', 'What AI Certification is included with the Executive MBA?', 'Every learner completes an integrated AI for Business Leaders certification featuring GenAI use-cases, Power BI/Python labs, and an optional dual credential pathway offering a PG Diploma in AI with SUNY, New York.', 3),
  ('Recognition', 'Is the Aditya University Executive MBA degree recognized globally?', 'Yes. Aditya University is NAAC A++ accredited, ranked in the NIRF 151–200 band, NBA Tier-1 accredited, AACSB Business Education Alliance Member, and QS I-GAUGE Diamond rated—making the degree valid for promotions, higher studies, and global roles.', 4),
  ('Fees & EMI', 'What is the fee structure and are EMI or scholarship options available?', 'The total 2-year fee is ₹3,50,000 (₹1,75,000 per year). Flexible no-cost EMI plans start from ₹9,999/month, and merit or corporate-sponsored scholarships of up to 25% are available for eligible applicants.', 5),
  ('Career Support', 'What kind of Big 4 exposure and placement support do learners receive?', 'Learners engage in live consulting case studies, guest masterclasses with Deloitte, PwC, EY & KPMG leaders, 1-on-1 CXO mentoring, LinkedIn/resume repositioning, and executive hiring drives.', 6)
ON CONFLICT (question) DO UPDATE SET
  answer = EXCLUDED.answer;

INSERT INTO public.online_testimonials (full_name, role_before, role_after, company, specialization, salary_hike, quote, initials, accent_color, rating, sort_order) VALUES
  ('Arjun Reddy', 'Senior Analyst', 'VP – Strategy & Analytics', 'Deloitte India', 'Business Analytics & AI', '+62% Hike', 'The weekend AI labs and live Big 4 case simulations helped me transition from an individual contributor to leading a 24-member analytics practice without taking a career break.', 'AR', '#13294B', 5, 1),
  ('Priya Nair', 'Finance Manager', 'Associate Director – FP&A', 'EY Global Delivery', 'Finance & Fintech', '+54% Hike', 'Every Monday morning I directly applied what I learned in Saturday''s corporate valuation session. The faculty feedback and CXO roundtables are genuinely world class.', 'PN', '#BE9337', 5, 2),
  ('Karthik Subramanian', 'Operations Lead', 'Head of Supply Chain', 'Amazon India', 'Logistics & Supply Chain', '+48% Hike', 'Balancing a demanding operations role and upskilling felt effortless thanks to the structured weekend schedule, LMS recordings, and supportive peer cohort.', 'KS', '#0F4C81', 5, 3),
  ('Sneha Kulkarni', 'HRBP', 'Director – People & Culture', 'PwC Acceleration', 'Human Resources & Leadership', '+51% Hike', 'The People Analytics module transformed how I present workforce ROI to leadership. Aditya University''s NAAC A++ credibility gave me an immediate edge.', 'SK', '#1E7A4C', 5, 4)
ON CONFLICT (full_name) DO UPDATE SET
  quote = EXCLUDED.quote,
  salary_hike = EXCLUDED.salary_hike;
