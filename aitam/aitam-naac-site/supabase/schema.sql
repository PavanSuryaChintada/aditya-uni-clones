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
