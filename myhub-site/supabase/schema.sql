-- =====================================================================
-- Aditya University MyHub / Digital Services - Supabase Audit Schema
-- Note: Plaintext passwords are NEVER stored in any table.
-- =====================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. Sign-in attempt logs (never stores passwords)
CREATE TABLE IF NOT EXISTS public.myhub_login_attempts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  employee_id TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending_auth_backend',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2. Forgot password reset request logs (never stores passwords)
CREATE TABLE IF NOT EXISTS public.myhub_password_reset_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  employee_id TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending_auth_backend',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Row Level Security (public INSERT only, NO public SELECT of user IDs)
ALTER TABLE public.myhub_login_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.myhub_password_reset_requests ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public insert myhub_login_attempts" ON public.myhub_login_attempts;
CREATE POLICY "Public insert myhub_login_attempts"
  ON public.myhub_login_attempts FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

DROP POLICY IF EXISTS "Public insert myhub_password_reset_requests" ON public.myhub_password_reset_requests;
CREATE POLICY "Public insert myhub_password_reset_requests"
  ON public.myhub_password_reset_requests FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);
