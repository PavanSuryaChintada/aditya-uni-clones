-- =====================================================================
-- Aditya University Curriculum Portal (OBCP) - Supabase Audit Schema
-- Note: Plaintext passwords are NEVER stored in any table.
-- =====================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS public.curriculum_login_attempts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  university_email TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending_auth_backend',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.curriculum_login_attempts ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public insert curriculum_login_attempts" ON public.curriculum_login_attempts;
CREATE POLICY "Public insert curriculum_login_attempts"
  ON public.curriculum_login_attempts FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);
