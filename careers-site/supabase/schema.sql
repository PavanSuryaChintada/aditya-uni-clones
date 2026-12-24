-- =====================================================================
-- Aditya University Careers Portal - Complete Supabase Schema
-- =====================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. PUBLIC READ: Job Openings
CREATE TABLE IF NOT EXISTS public.careers_jobs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  rectype TEXT NOT NULL DEFAULT 'general',
  subtitle TEXT DEFAULT '',
  description TEXT DEFAULT '',
  qualification TEXT DEFAULT '',
  experience TEXT DEFAULT '',
  department TEXT DEFAULT '',
  location TEXT DEFAULT 'Surampalem',
  posted_date DATE,
  last_date DATE,
  is_closed BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2. PUBLIC WRITE ONLY (PII protected): Job Applications
CREATE TABLE IF NOT EXISTS public.careers_applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  job_slug TEXT NOT NULL,
  job_title TEXT NOT NULL,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  qualification TEXT,
  experience_years TEXT,
  current_organization TEXT,
  resume_link TEXT,
  cover_note TEXT,
  status TEXT NOT NULL DEFAULT 'submitted',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

INSERT INTO public.careers_jobs
  (slug, title, rectype, subtitle, description, qualification, experience, department, location, posted_date, last_date, is_closed)
VALUES
  ('head-of-the-department-hod-electronics-and-communication-engineering-ece', 'Head of the Department  - Electronics and Communication Engineering', 'teaching', '', '* Provide academic, administrative, and strategic leadership to the Department of Electronics and Communication Engineering (ECE).
* Plan, coordinate, and monitor undergraduate and postgraduate academic programs. Ensure effective curriculum implementation in line with AICTE/UGC regulations and NBA/NAAC quality standards.
* Mentor faculty members in teaching, research, innovation, consultancy, and professional development.
* Promote interdisciplinary research, funded projects, patents, publications, and industry collaborations.
* Develop industry partnerships for internships, training, consultancy, and sponsored research.
* Oversee accreditation, ranking, outcome-based education (OBE), and continuous quality improvement activities.
* Manage departmental budgeting, infrastructure, laboratories, equipment, and resource planning.
* Contribute to strategic planning, university governance, admissions, and other institutional initiatives.', '* Ph.D. in Electronics and Communication Engineering (ECE) or a closely related discipline from a recognized university.
* Minimum 15 years of teaching, research, and/or industry experience, with significant experience at the level of Professor/Associate Professor as per AICTE/UGC norms.
* Proven academic leadership with experience in departmental administration, accreditation, and faculty mentoring.
* Strong record of research publications in reputed journals, patents, funded research projects, and consultancy.
* Excellent leadership, communication, interpersonal, and organizational skills.
* Experience in NBA/NAAC accreditation processes, Outcome-Based Education (OBE), and institutional quality assurance is highly desirable.', '', '', 'Surampalem', '2026-12-10', NULL, false),
  ('testing-engineer', 'Testing Engineer', 'teaching', 'CT & HNT Laboratory', 'Aditya University invites applications from qualified and motivated candidates for position of Testing Engineer in the Concrete Technology & Highway Materials Testing laboratory (CT & HMT) , Department of Civil Engineering.', '', '', '', 'Surampalem', '2026-12-10', NULL, false),
  ('counsellor-wellness-centre', 'Yoga & Meditation Instructor', 'teaching', 'Wellness Centre Division', 'Aditya University invites  applications from qualified and experienced candidates for the position of Yoga & Meditation Instructor', '', '', '', 'Surampalem', '2026-12-08', NULL, false),
  ('teaching-position', 'Teaching Position', 'teaching', '', 'We are looking for a dedicated and engaging teacher to plan and deliver effective lessons, support student growth, and maintain a positive learning environment. The ideal candidate adapts teaching methods to different learning styles, tracks student progress, and collaborates well with colleagues and parents.', '', '', '', 'Surampalem', '2026-12-08', NULL, false)
ON CONFLICT (slug) DO NOTHING;

ALTER TABLE public.careers_jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.careers_applications ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read careers_jobs" ON public.careers_jobs;
CREATE POLICY "Public read careers_jobs"
  ON public.careers_jobs FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Public insert careers_applications" ON public.careers_applications;
CREATE POLICY "Public insert careers_applications"
  ON public.careers_applications FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);
