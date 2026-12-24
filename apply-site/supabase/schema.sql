-- Aditya University Apply / Admissions Portal Schema (apply_ prefix)
-- Isolated from other subdomain tables in the shared Supabase project.

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Reference Tables: States & Cities
CREATE TABLE IF NOT EXISTS public.apply_states (
  id BIGSERIAL PRIMARY KEY,
  code TEXT UNIQUE NOT NULL,
  name TEXT UNIQUE NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.apply_cities (
  id BIGSERIAL PRIMARY KEY,
  state_id BIGINT NOT NULL REFERENCES public.apply_states(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (state_id, name)
);

-- 2. Reference Tables: Programs & Specializations
CREATE TABLE IF NOT EXISTS public.apply_programs (
  id BIGSERIAL PRIMARY KEY,
  code TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  degree_level TEXT NOT NULL CHECK (degree_level IN ('UG', 'PG', 'Diploma', 'PhD', 'Integrated')),
  duration TEXT NOT NULL,
  tuition_per_year NUMERIC(12, 2),
  eligibility TEXT,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.apply_specializations (
  id BIGSERIAL PRIMARY KEY,
  program_id BIGINT NOT NULL REFERENCES public.apply_programs(id) ON DELETE CASCADE,
  code TEXT NOT NULL,
  name TEXT NOT NULL,
  seats INT DEFAULT 60,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (program_id, name)
);

-- 3. Admissions Registrations (Hero Register Card)
CREATE TABLE IF NOT EXISTS public.apply_registrations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  application_no TEXT UNIQUE NOT NULL,
  auth_user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  country_code TEXT NOT NULL DEFAULT '+91',
  mobile_number TEXT NOT NULL,
  otp_verified BOOLEAN NOT NULL DEFAULT FALSE,
  state_id BIGINT REFERENCES public.apply_states(id),
  state_name TEXT,
  city_id BIGINT REFERENCES public.apply_cities(id),
  city_name TEXT,
  program_id BIGINT REFERENCES public.apply_programs(id),
  program_name TEXT,
  specialization_id BIGINT REFERENCES public.apply_specializations(id),
  specialization_name TEXT,
  captcha_verified BOOLEAN NOT NULL DEFAULT TRUE,
  consent_agreed BOOLEAN NOT NULL DEFAULT TRUE,
  email_verified BOOLEAN NOT NULL DEFAULT FALSE,
  status TEXT NOT NULL DEFAULT 'Registered' CHECK (status IN ('Registered', 'In Progress', 'Submitted', 'Under Review', 'Approved', 'Rejected')),
  source TEXT NOT NULL DEFAULT 'apply-site',
  last_login_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_apply_reg_email ON public.apply_registrations(LOWER(email));
CREATE INDEX IF NOT EXISTS idx_apply_reg_mobile ON public.apply_registrations(mobile_number);
CREATE INDEX IF NOT EXISTS idx_apply_reg_app_no ON public.apply_registrations(application_no);

-- 4. Full Multi-Step Applications
CREATE TABLE IF NOT EXISTS public.apply_applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  registration_id UUID UNIQUE NOT NULL REFERENCES public.apply_registrations(id) ON DELETE CASCADE,
  application_no TEXT UNIQUE NOT NULL,
  -- Personal Details
  first_name TEXT,
  middle_name TEXT,
  last_name TEXT,
  date_of_birth DATE,
  gender TEXT,
  blood_group TEXT,
  nationality TEXT DEFAULT 'Indian',
  religion TEXT,
  social_category TEXT,
  differently_abled BOOLEAN DEFAULT FALSE,
  aadhaar_number TEXT,
  alternate_mobile TEXT,
  -- Parent / Guardian Details
  father_name TEXT,
  father_occupation TEXT,
  father_mobile TEXT,
  father_email TEXT,
  mother_name TEXT,
  mother_occupation TEXT,
  mother_mobile TEXT,
  annual_family_income TEXT,
  -- Address Details
  correspondence_address TEXT,
  correspondence_city TEXT,
  correspondence_state TEXT,
  correspondence_pincode TEXT,
  same_as_correspondence BOOLEAN DEFAULT TRUE,
  permanent_address TEXT,
  permanent_city TEXT,
  permanent_state TEXT,
  permanent_pincode TEXT,
  -- Academic Details: 10th / SSC
  ssc_board TEXT,
  ssc_school TEXT,
  ssc_passing_year TEXT,
  ssc_hall_ticket TEXT,
  ssc_percentage TEXT,
  -- Academic Details: 12th / Intermediate / Diploma
  inter_board TEXT,
  inter_college TEXT,
  inter_stream TEXT,
  inter_passing_year TEXT,
  inter_hall_ticket TEXT,
  inter_percentage TEXT,
  -- Academic Details: Graduation (PG / PhD)
  ug_university TEXT,
  ug_college TEXT,
  ug_degree TEXT,
  ug_passing_year TEXT,
  ug_percentage TEXT,
  -- Entrance Exam & Preferences
  entrance_exam_name TEXT,
  entrance_hall_ticket TEXT,
  entrance_rank TEXT,
  entrance_score TEXT,
  campus_preference TEXT DEFAULT 'Surampalem Main Campus',
  study_mode TEXT DEFAULT 'Full-Time',
  hostel_required BOOLEAN DEFAULT FALSE,
  transport_required BOOLEAN DEFAULT FALSE,
  scholarship_applied BOOLEAN DEFAULT FALSE,
  how_heard_about_us TEXT,
  statement_of_purpose TEXT,
  portfolio_url TEXT,
  -- Documents (Supabase Storage URLs)
  photo_url TEXT,
  signature_url TEXT,
  ssc_marksheet_url TEXT,
  inter_marksheet_url TEXT,
  id_proof_url TEXT,
  -- Declaration & Progress
  declaration_accepted BOOLEAN DEFAULT FALSE,
  declaration_place TEXT,
  declaration_date DATE,
  current_step INT DEFAULT 1,
  completion_percent INT DEFAULT 15,
  application_fee_status TEXT DEFAULT 'Pending' CHECK (application_fee_status IN ('Pending', 'Paid', 'Waived')),
  status TEXT NOT NULL DEFAULT 'Draft' CHECK (status IN ('Draft', 'Submitted', 'Under Review', 'Shortlisted', 'Approved')),
  submitted_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. OTP Verifications Table
CREATE TABLE IF NOT EXISTS public.apply_otp_verifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  country_code TEXT NOT NULL DEFAULT '+91',
  mobile_number TEXT NOT NULL,
  email TEXT,
  otp_code TEXT NOT NULL,
  purpose TEXT NOT NULL DEFAULT 'registration' CHECK (purpose IN ('registration', 'login')),
  is_verified BOOLEAN NOT NULL DEFAULT FALSE,
  attempts INT NOT NULL DEFAULT 0,
  expires_at TIMESTAMPTZ NOT NULL DEFAULT (NOW() + INTERVAL '10 minutes'),
  verified_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_apply_otp_mobile ON public.apply_otp_verifications(mobile_number, created_at DESC);

-- 6. Resend Verification Email Logs
CREATE TABLE IF NOT EXISTS public.apply_verification_email_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL,
  registration_id UUID REFERENCES public.apply_registrations(id) ON DELETE SET NULL,
  status TEXT NOT NULL DEFAULT 'Sent',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. Brochure Downloads Log
CREATE TABLE IF NOT EXISTS public.apply_brochure_downloads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT,
  email TEXT,
  mobile_number TEXT,
  program_interest TEXT,
  downloaded_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 8. Admissions Help Desk Inquiries
CREATE TABLE IF NOT EXISTS public.apply_contact_inquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  mobile_number TEXT NOT NULL,
  program_interest TEXT,
  query_type TEXT DEFAULT 'Admissions',
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'Open',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 9. Updated_at trigger
CREATE OR REPLACE FUNCTION public.apply_set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_apply_registrations_updated_at ON public.apply_registrations;
CREATE TRIGGER trg_apply_registrations_updated_at
  BEFORE UPDATE ON public.apply_registrations
  FOR EACH ROW EXECUTE FUNCTION public.apply_set_updated_at();

DROP TRIGGER IF EXISTS trg_apply_applications_updated_at ON public.apply_applications;
CREATE TRIGGER trg_apply_applications_updated_at
  BEFORE UPDATE ON public.apply_applications
  FOR EACH ROW EXECUTE FUNCTION public.apply_set_updated_at();

-- 10. OTP Verification RPC
CREATE OR REPLACE FUNCTION public.apply_verify_mobile_otp(
  p_mobile TEXT,
  p_otp TEXT,
  p_purpose TEXT DEFAULT 'registration'
)
RETURNS BOOLEAN AS $$
DECLARE
  v_id UUID;
BEGIN
  SELECT id INTO v_id
  FROM public.apply_otp_verifications
  WHERE mobile_number = p_mobile
    AND otp_code = p_otp
    AND purpose = p_purpose
    AND is_verified = FALSE
    AND expires_at > NOW()
  ORDER BY created_at DESC
  LIMIT 1;

  IF v_id IS NULL THEN
    UPDATE public.apply_otp_verifications
    SET attempts = attempts + 1
    WHERE mobile_number = p_mobile AND is_verified = FALSE;
    RETURN FALSE;
  END IF;

  UPDATE public.apply_otp_verifications
  SET is_verified = TRUE, verified_at = NOW()
  WHERE id = v_id;

  RETURN TRUE;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 11. Row Level Security
ALTER TABLE public.apply_states ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.apply_cities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.apply_programs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.apply_specializations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.apply_registrations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.apply_applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.apply_otp_verifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.apply_verification_email_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.apply_brochure_downloads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.apply_contact_inquiries ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read apply_states" ON public.apply_states;
CREATE POLICY "Public read apply_states" ON public.apply_states FOR SELECT TO anon, authenticated USING (is_active = TRUE);

DROP POLICY IF EXISTS "Public read apply_cities" ON public.apply_cities;
CREATE POLICY "Public read apply_cities" ON public.apply_cities FOR SELECT TO anon, authenticated USING (is_active = TRUE);

DROP POLICY IF EXISTS "Public read apply_programs" ON public.apply_programs;
CREATE POLICY "Public read apply_programs" ON public.apply_programs FOR SELECT TO anon, authenticated USING (is_active = TRUE);

DROP POLICY IF EXISTS "Public read apply_specializations" ON public.apply_specializations;
CREATE POLICY "Public read apply_specializations" ON public.apply_specializations FOR SELECT TO anon, authenticated USING (is_active = TRUE);

DROP POLICY IF EXISTS "Allow all apply_registrations" ON public.apply_registrations;
CREATE POLICY "Allow all apply_registrations" ON public.apply_registrations FOR ALL TO anon, authenticated USING (TRUE) WITH CHECK (TRUE);

DROP POLICY IF EXISTS "Allow all apply_applications" ON public.apply_applications;
CREATE POLICY "Allow all apply_applications" ON public.apply_applications FOR ALL TO anon, authenticated USING (TRUE) WITH CHECK (TRUE);

DROP POLICY IF EXISTS "Allow all apply_otp" ON public.apply_otp_verifications;
CREATE POLICY "Allow all apply_otp" ON public.apply_otp_verifications FOR ALL TO anon, authenticated USING (TRUE) WITH CHECK (TRUE);

DROP POLICY IF EXISTS "Allow insert apply_verification_logs" ON public.apply_verification_email_logs;
CREATE POLICY "Allow insert apply_verification_logs" ON public.apply_verification_email_logs FOR INSERT TO anon, authenticated WITH CHECK (TRUE);

DROP POLICY IF EXISTS "Allow select apply_verification_logs" ON public.apply_verification_email_logs;
CREATE POLICY "Allow select apply_verification_logs" ON public.apply_verification_email_logs FOR SELECT TO anon, authenticated USING (TRUE);

DROP POLICY IF EXISTS "Allow insert apply_brochure_downloads" ON public.apply_brochure_downloads;
CREATE POLICY "Allow insert apply_brochure_downloads" ON public.apply_brochure_downloads FOR INSERT TO anon, authenticated WITH CHECK (TRUE);

DROP POLICY IF EXISTS "Allow insert apply_contact_inquiries" ON public.apply_contact_inquiries;
CREATE POLICY "Allow insert apply_contact_inquiries" ON public.apply_contact_inquiries FOR INSERT TO anon, authenticated WITH CHECK (TRUE);

-- 12. Seed States
INSERT INTO public.apply_states (code, name) VALUES
  ('AP', 'Andhra Pradesh'),
  ('TS', 'Telangana'),
  ('TN', 'Tamil Nadu'),
  ('KA', 'Karnataka'),
  ('KL', 'Kerala'),
  ('MH', 'Maharashtra'),
  ('OD', 'Odisha'),
  ('WB', 'West Bengal'),
  ('DL', 'Delhi'),
  ('UP', 'Uttar Pradesh'),
  ('GJ', 'Gujarat'),
  ('RJ', 'Rajasthan'),
  ('MP', 'Madhya Pradesh'),
  ('BR', 'Bihar'),
  ('JH', 'Jharkhand'),
  ('CG', 'Chhattisgarh'),
  ('PB', 'Punjab'),
  ('HR', 'Haryana'),
  ('AS', 'Assam'),
  ('UK', 'Uttarakhand'),
  ('GA', 'Goa'),
  ('PY', 'Puducherry')
ON CONFLICT (code) DO NOTHING;

-- 13. Seed Cities
INSERT INTO public.apply_cities (state_id, name)
SELECT s.id, c.city_name
FROM (VALUES
  ('AP', 'Kakinada'), ('AP', 'Rajahmundry'), ('AP', 'Visakhapatnam'), ('AP', 'Vijayawada'), ('AP', 'Guntur'), ('AP', 'Tirupati'), ('AP', 'Nellore'), ('AP', 'Kurnool'), ('AP', 'Anantapur'), ('AP', 'Eluru'), ('AP', 'Amalapuram'), ('AP', 'Bhimavaram'), ('AP', 'Surampalem'), ('AP', 'Peddapuram'), ('AP', 'Srikakulam'), ('AP', 'Vizianagaram'), ('AP', 'Ongole'), ('AP', 'Kadapa'),
  ('TS', 'Hyderabad'), ('TS', 'Warangal'), ('TS', 'Nizamabad'), ('TS', 'Khammam'), ('TS', 'Karimnagar'), ('TS', 'Secunderabad'), ('TS', 'Nalgonda'), ('TS', 'Mahbubnagar'),
  ('TN', 'Chennai'), ('TN', 'Coimbatore'), ('TN', 'Madurai'), ('TN', 'Tiruchirappalli'), ('TN', 'Salem'), ('TN', 'Vellore'), ('TN', 'Erode'),
  ('KA', 'Bengaluru'), ('KA', 'Mysuru'), ('KA', 'Mangaluru'), ('KA', 'Hubballi'), ('KA', 'Belagavi'), ('KA', 'Kalaburagi'),
  ('KL', 'Kochi'), ('KL', 'Thiruvananthapuram'), ('KL', 'Kozhikode'), ('KL', 'Thrissur'), ('KL', 'Kollam'),
  ('MH', 'Mumbai'), ('MH', 'Pune'), ('MH', 'Nagpur'), ('MH', 'Nashik'), ('MH', 'Aurangabad'), ('MH', 'Thane'),
  ('OD', 'Bhubaneswar'), ('OD', 'Cuttack'), ('OD', 'Berhampur'), ('OD', 'Rourkela'), ('OD', 'Sambalpur'), ('OD', 'Puri'),
  ('WB', 'Kolkata'), ('WB', 'Howrah'), ('WB', 'Siliguri'), ('WB', 'Durgapur'), ('WB', 'Asansol'), ('WB', 'Kharagpur'),
  ('DL', 'New Delhi'), ('DL', 'Central Delhi'), ('DL', 'South Delhi'), ('DL', 'Dwarka'), ('DL', 'Rohini'),
  ('UP', 'Lucknow'), ('UP', 'Noida'), ('UP', 'Kanpur'), ('UP', 'Varanasi'), ('UP', 'Prayagraj'), ('UP', 'Agra'), ('UP', 'Ghaziabad'),
  ('GJ', 'Ahmedabad'), ('GJ', 'Surat'), ('GJ', 'Vadodara'), ('GJ', 'Rajkot'), ('GJ', 'Gandhinagar'),
  ('RJ', 'Jaipur'), ('RJ', 'Udaipur'), ('RJ', 'Jodhpur'), ('RJ', 'Kota'), ('RJ', 'Ajmer'),
  ('MP', 'Bhopal'), ('MP', 'Indore'), ('MP', 'Gwalior'), ('MP', 'Jabalpur'), ('MP', 'Ujjain'),
  ('BR', 'Patna'), ('BR', 'Gaya'), ('BR', 'Bhagalpur'), ('BR', 'Muzaffarpur'), ('BR', 'Darbhanga'),
  ('JH', 'Ranchi'), ('JH', 'Jamshedpur'), ('JH', 'Dhanbad'), ('JH', 'Bokaro'),
  ('CG', 'Raipur'), ('CG', 'Bilaspur'), ('CG', 'Bhilai'), ('CG', 'Durg'),
  ('PB', 'Chandigarh'), ('PB', 'Ludhiana'), ('PB', 'Amritsar'), ('PB', 'Jalandhar'), ('PB', 'Patiala'),
  ('HR', 'Gurugram'), ('HR', 'Faridabad'), ('HR', 'Panipat'), ('HR', 'Ambala'), ('HR', 'Hisar'),
  ('AS', 'Guwahati'), ('AS', 'Silchar'), ('AS', 'Dibrugarh'), ('AS', 'Jorhat'),
  ('UK', 'Dehradun'), ('UK', 'Haridwar'), ('UK', 'Roorkee'), ('UK', 'Haldwani'),
  ('GA', 'Panaji'), ('GA', 'Margao'), ('GA', 'Vasco da Gama'),
  ('PY', 'Puducherry'), ('PY', 'Karaikal'), ('PY', 'Yanam')
) AS c(state_code, city_name)
JOIN public.apply_states s ON s.code = c.state_code
ON CONFLICT (state_id, name) DO NOTHING;

-- 14. Seed Programs
INSERT INTO public.apply_programs (code, name, degree_level, duration, tuition_per_year, eligibility, sort_order) VALUES
  ('BTECH', 'B.Tech', 'UG', '4 Years', 195000, '10+2 with PCM (min 45%) / EAPCET / JEE Main', 1),
  ('MTECH', 'M.Tech', 'PG', '2 Years', 120000, 'B.E./B.Tech in relevant branch / GATE / PGECET', 2),
  ('BBA', 'BBA', 'UG', '3 Years', 95000, '10+2 in any stream (min 45%)', 3),
  ('MBA', 'MBA', 'PG', '2 Years', 150000, 'Graduation in any discipline / ICET / CAT / MAT', 4),
  ('BCA', 'BCA', 'UG', '3 Years', 90000, '10+2 with Mathematics / Computer Science', 5),
  ('MCA', 'MCA', 'PG', '2 Years', 110000, 'BCA / B.Sc CS / Graduation with Maths', 6),
  ('BSC', 'B.Sc', 'UG', '3 Years', 75000, '10+2 in Science stream', 7),
  ('MSC', 'M.Sc', 'PG', '2 Years', 85000, 'B.Sc in relevant discipline', 8),
  ('BPHARM', 'B.Pharm', 'UG', '4 Years', 135000, '10+2 with PCB / PCM', 9),
  ('MPHARM', 'M.Pharm', 'PG', '2 Years', 145000, 'B.Pharm from PCI approved institute / GPAT', 10),
  ('PHARMD', 'Pharm.D', 'Integrated', '6 Years', 165000, '10+2 with PCB / PCM', 11),
  ('DIPLOMA', 'Diploma', 'Diploma', '3 Years', 55000, '10th / SSC Pass', 12),
  ('PHD', 'Ph.D', 'PhD', '3-5 Years', 100000, 'Master''s Degree with min 55% / NET / Entrance', 13)
ON CONFLICT (code) DO NOTHING;

-- 15. Seed Specializations
INSERT INTO public.apply_specializations (program_id, code, name, seats)
SELECT p.id, sp.spec_code, sp.spec_name, sp.seats
FROM (VALUES
  ('BTECH', 'CSE', 'Computer Science & Engineering', 360),
  ('BTECH', 'CSE-AIML', 'CSE (AI & Machine Learning)', 240),
  ('BTECH', 'CSE-DS', 'CSE (Data Science)', 180),
  ('BTECH', 'CSE-CS', 'CSE (Cyber Security)', 120),
  ('BTECH', 'CSE-IOT', 'CSE (Internet of Things)', 60),
  ('BTECH', 'IT', 'Information Technology', 180),
  ('BTECH', 'ECE', 'Electronics & Communication Engineering', 240),
  ('BTECH', 'EEE', 'Electrical & Electronics Engineering', 120),
  ('BTECH', 'MECH', 'Mechanical Engineering', 120),
  ('BTECH', 'CIVIL', 'Civil Engineering', 120),
  ('BTECH', 'MINING', 'Mining Engineering', 60),
  ('BTECH', 'PT', 'Petroleum Technology', 60),
  ('BTECH', 'AGRI', 'Agricultural Engineering', 60),
  ('MTECH', 'CSE', 'Computer Science & Engineering', 24),
  ('MTECH', 'AIML', 'Artificial Intelligence & ML', 24),
  ('MTECH', 'VLSI', 'VLSI Design & Embedded Systems', 24),
  ('MTECH', 'PE', 'Power Electronics & Drives', 18),
  ('MTECH', 'STRUCT', 'Structural Engineering', 18),
  ('MTECH', 'THERMAL', 'Thermal Engineering', 18),
  ('BBA', 'GEN', 'General Management', 120),
  ('BBA', 'BA', 'Business Analytics', 60),
  ('BBA', 'DM', 'Digital Marketing', 60),
  ('BBA', 'FIN', 'Finance & Banking', 60),
  ('MBA', 'FIN', 'Finance', 60),
  ('MBA', 'MKT', 'Marketing', 60),
  ('MBA', 'HRM', 'Human Resource Management', 60),
  ('MBA', 'BA', 'Business Analytics', 60),
  ('MBA', 'OPS', 'Operations & Supply Chain', 30),
  ('BCA', 'GEN', 'Computer Applications', 120),
  ('BCA', 'AI', 'AI & Cloud Computing', 60),
  ('BCA', 'DS', 'Data Analytics', 60),
  ('MCA', 'GEN', 'Master of Computer Applications', 120),
  ('MCA', 'CLOUD', 'Cloud Computing & DevOps', 60),
  ('BSC', 'AI', 'Artificial Intelligence & Data Science', 60),
  ('BSC', 'CS', 'Computer Science', 60),
  ('BSC', 'AGRI', 'Agriculture (Hons.)', 120),
  ('BSC', 'FS', 'Forensic Science', 60),
  ('MSC', 'CS', 'Computer Science', 30),
  ('MSC', 'DS', 'Data Science', 30),
  ('MSC', 'ORGCHEM', 'Organic Chemistry', 30),
  ('BPHARM', 'GEN', 'Pharmaceutical Sciences', 100),
  ('MPHARM', 'PA', 'Pharmaceutical Analysis', 15),
  ('MPHARM', 'PCOL', 'Pharmacology', 15),
  ('MPHARM', 'PCEUT', 'Pharmaceutics', 15),
  ('PHARMD', 'GEN', 'Doctor of Pharmacy', 30),
  ('DIPLOMA', 'CSE', 'Computer Engineering', 120),
  ('DIPLOMA', 'ECE', 'Electronics & Communication', 120),
  ('DIPLOMA', 'EEE', 'Electrical Engineering', 60),
  ('DIPLOMA', 'MECH', 'Mechanical Engineering', 60),
  ('DIPLOMA', 'CIVIL', 'Civil Engineering', 60),
  ('PHD', 'CSE', 'Computer Science & Engineering', 20),
  ('PHD', 'ECE', 'Electronics & Communication', 15),
  ('PHD', 'MGMT', 'Management Studies', 15),
  ('PHD', 'PHARM', 'Pharmaceutical Sciences', 15),
  ('PHD', 'MECH', 'Mechanical Engineering', 10)
) AS sp(prog_code, spec_code, spec_name, seats)
JOIN public.apply_programs p ON p.code = sp.prog_code
ON CONFLICT (program_id, name) DO NOTHING;

-- 16. Storage bucket for application documents
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'application-documents',
  'application-documents',
  TRUE,
  5242880,
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'application/pdf']
)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "Public upload application docs" ON storage.objects;
CREATE POLICY "Public upload application docs" ON storage.objects
  FOR INSERT TO anon, authenticated
  WITH CHECK (bucket_id = 'application-documents');

DROP POLICY IF EXISTS "Public read application docs" ON storage.objects;
CREATE POLICY "Public read application docs" ON storage.objects
  FOR SELECT TO anon, authenticated
  USING (bucket_id = 'application-documents');
