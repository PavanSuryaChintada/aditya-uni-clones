-- =====================================================================
-- Digital Services (digitalservices-site) - Safe Supabase Schema
-- ZERO credential capture: service catalog, requests, feedback & alerts
-- =====================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. PUBLIC READ SERVICE CATALOG
CREATE TABLE IF NOT EXISTS public.digitalservices_catalog (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  service_code TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  sla_text TEXT DEFAULT '24 hrs',
  description TEXT NOT NULL,
  sort_order INT DEFAULT 0
);

-- 2. NON-SENSITIVE DB-INTEGRATED SUBMISSION TABLES
CREATE TABLE IF NOT EXISTS public.digitalservices_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  request_ref TEXT UNIQUE NOT NULL DEFAULT ('DSR-' || upper(substring(replace(gen_random_uuid()::text, '-', ''), 1, 6))),
  requester_name TEXT NOT NULL,
  department TEXT NOT NULL,
  email TEXT NOT NULL,
  mobile TEXT,
  service_category TEXT NOT NULL,
  request_type TEXT DEFAULT 'Academic Resource',
  campus_block TEXT DEFAULT 'Main Admin Block',
  urgency_level INT DEFAULT 3 CHECK (urgency_level BETWEEN 1 AND 5),
  devices_count INT DEFAULT 1 CHECK (devices_count BETWEEN 1 AND 50),
  preferred_date DATE,
  preferred_time TIME,
  reference_url TEXT,
  tag_color TEXT DEFAULT '#9E751E',
  channels_needed TEXT[] DEFAULT '{}',
  access_scopes TEXT[] DEFAULT '{}',
  sms_updates BOOLEAN DEFAULT true,
  hod_approved BOOLEAN DEFAULT false,
  details TEXT NOT NULL,
  attachment_url TEXT,
  attachment_name TEXT,
  attachment_size_bytes BIGINT,
  status TEXT DEFAULT 'Submitted',
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.digitalservices_feedback (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_ref TEXT UNIQUE NOT NULL DEFAULT ('DSF-' || upper(substring(replace(gen_random_uuid()::text, '-', ''), 1, 6))),
  is_anonymous BOOLEAN DEFAULT false,
  full_name TEXT,
  email TEXT,
  rating INT DEFAULT 5 CHECK (rating BETWEEN 1 AND 5),
  nps_score INT DEFAULT 9 CHECK (nps_score BETWEEN 0 AND 10),
  message TEXT NOT NULL,
  attachment_url TEXT,
  attachment_name TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.digitalservices_newsletter (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  frequency TEXT DEFAULT 'Weekly',
  topics TEXT[] DEFAULT '{Maintenance,New Tools}',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 3. ROW LEVEL SECURITY
ALTER TABLE public.digitalservices_catalog ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "public_read_ds_catalog" ON public.digitalservices_catalog;
CREATE POLICY "public_read_ds_catalog" ON public.digitalservices_catalog FOR SELECT TO anon, authenticated USING (true);

DO $$
DECLARE t TEXT;
BEGIN
  FOREACH t IN ARRAY ARRAY['digitalservices_requests', 'digitalservices_feedback', 'digitalservices_newsletter'] LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY;', t);
    EXECUTE format('DROP POLICY IF EXISTS "public_insert_%s" ON public.%I;', t, t);
    EXECUTE format('CREATE POLICY "public_insert_%s" ON public.%I FOR INSERT TO anon, authenticated WITH CHECK (true);', t, t);
  END LOOP;
END $$;

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'digitalservices-uploads',
  'digitalservices-uploads',
  true,
  5242880,
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "public_upload_ds" ON storage.objects;
CREATE POLICY "public_upload_ds" ON storage.objects FOR INSERT TO anon, authenticated WITH CHECK (bucket_id = 'digitalservices-uploads');
DROP POLICY IF EXISTS "public_read_ds" ON storage.objects;
CREATE POLICY "public_read_ds" ON storage.objects FOR SELECT TO anon, authenticated USING (bucket_id = 'digitalservices-uploads');

-- 4. IDEMPOTENT SEED DATA
INSERT INTO public.digitalservices_catalog (service_code, title, category, sla_text, description, sort_order) VALUES
  ('DS-01', 'Faculty LMS & Course Portal Access', 'Academic', '4 hrs', 'Provisioning and role mapping for semester subjects, syllabus PDFs, and digital attendance.', 1),
  ('DS-02', 'Institutional Email & Workspace', 'Identity', '24 hrs', 'Request department group aliases, shared drives, and official collaboration accounts.', 2),
  ('DS-03', 'Examination & Evaluation Resources', 'Academics', '12 hrs', 'Question bank templates, internal marks upload tools, and moderation workflows.', 3),
  ('DS-04', 'Research Journal & E-Library VPN', 'Library', '24 hrs', 'Remote IEEE, Springer, and Scopus journal access for faculty and doctoral scholars.', 4),
  ('DS-05', 'Campus Circular & Notice Dispatch', 'Governance', '6 hrs', 'Broadcast verified notices across departments, hostels, and student dashboards.', 5),
  ('DS-06', 'Classroom AV & Smartboard Setup', 'Infrastructure', '2 hrs', 'Book projector calibration, live lecture recording, and seminar hall conferencing.', 6)
ON CONFLICT (service_code) DO UPDATE SET description = EXCLUDED.description;
