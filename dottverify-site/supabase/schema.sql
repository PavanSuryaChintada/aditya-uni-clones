-- =====================================================================
-- DoTT Certificate Verification Portal (dottverify-site) - Supabase Schema
-- =====================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. Certificates catalog (public SELECT only)
CREATE TABLE IF NOT EXISTS public.dottverify_certificates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  certificate_id TEXT UNIQUE NOT NULL,
  holder_name TEXT NOT NULL,
  holder_roll_no TEXT NOT NULL,
  credential_type TEXT NOT NULL CHECK (
    credential_type IN (
      'Global Certification',
      'Training Certificate',
      'Digital Badge',
      'Internship Certificate'
    )
  ),
  credential_title TEXT NOT NULL,
  issuer TEXT NOT NULL,
  issued_date DATE,
  badge_url TEXT,
  soft_copy_url TEXT,
  status TEXT NOT NULL DEFAULT 'Verified',
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_dottverify_roll_no
  ON public.dottverify_certificates (upper(holder_roll_no));

CREATE INDEX IF NOT EXISTS idx_dottverify_cert_id
  ON public.dottverify_certificates (upper(certificate_id));

-- 2. Verification lookup audit log (INSERT only)
CREATE TABLE IF NOT EXISTS public.dottverify_lookup_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  query_input TEXT NOT NULL,
  matched_count INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 3. Row Level Security
ALTER TABLE public.dottverify_certificates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.dottverify_lookup_logs ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_read_dottverify_certificates" ON public.dottverify_certificates;
CREATE POLICY "public_read_dottverify_certificates"
  ON public.dottverify_certificates
  FOR SELECT TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "public_insert_dottverify_lookup_logs" ON public.dottverify_lookup_logs;
CREATE POLICY "public_insert_dottverify_lookup_logs"
  ON public.dottverify_lookup_logs
  FOR INSERT TO anon, authenticated
  WITH CHECK (true);

-- 4. Sample idempotent seed data across all 4 credential types
INSERT INTO public.dottverify_certificates
  (certificate_id, holder_name, holder_roll_no, credential_type, credential_title, issuer, issued_date, badge_url, soft_copy_url, status)
VALUES
  ('20000008', 'Demo Student A', '22A91A0501', 'Global Certification', 'Oracle Cloud Infrastructure 2025 Certified Foundations Associate', 'Oracle Academy', '2025-11-18', 'https://education.oracle.com/', NULL, 'Verified'),
  ('20000009', 'Demo Student A', '22A91A0501', 'Training Certificate', 'Full-Stack Web Development & REST API Bootcamp', 'Department of Technical Training', '2026-01-24', NULL, NULL, 'Verified'),
  ('20000010', 'Demo Student A', '22A91A0501', 'Digital Badge', 'AWS Academy Cloud Foundations', 'Amazon Web Services', '2026-02-12', 'https://www.credly.com/', NULL, 'Verified'),
  ('20000011', 'Demo Student A', '22A91A0501', 'Internship Certificate', 'Applied AI & Python Engineering Internship', 'DoTT Technical Lab', '2026-05-30', NULL, NULL, 'Verified'),
  ('20000012', 'Demo Faculty B', 'EMP-1042', 'Global Certification', 'Cisco Certified Network Associate — Enterprise Readiness', 'Cisco Networking Academy', '2025-09-10', 'https://www.netacad.com/', NULL, 'Verified'),
  ('20000013', 'Demo Faculty B', 'EMP-1042', 'Training Certificate', 'Outcome-Based Curriculum & Cloud Pedagogy FDP', 'Department of Technical Training', '2026-03-05', NULL, NULL, 'Verified')
ON CONFLICT (certificate_id) DO UPDATE SET
  credential_title = EXCLUDED.credential_title,
  issuer = EXCLUDED.issuer,
  status = EXCLUDED.status;
