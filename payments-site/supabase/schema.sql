-- =====================================================================
-- Aditya University Payments Portal - Supabase Audit/Request Schema
-- Note: Plaintext passwords are NEVER stored in any table.
-- =====================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. Sign-in attempt audit logs (never stores passwords)
CREATE TABLE IF NOT EXISTS public.payments_login_attempts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id_input TEXT NOT NULL,
  remember_me BOOLEAN NOT NULL DEFAULT false,
  status TEXT NOT NULL DEFAULT 'pending_auth_backend',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2. OTP request / verification logs (for Forgot Password flow)
CREATE TABLE IF NOT EXISTS public.payments_otp_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  employee_id TEXT NOT NULL,
  request_type TEXT NOT NULL CHECK (request_type IN ('send_otp', 'verify_otp')),
  status TEXT NOT NULL DEFAULT 'pending_sms_provider',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 3. Password reset request logs (never stores passwords)
CREATE TABLE IF NOT EXISTS public.payments_password_reset_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  employee_id TEXT,
  status TEXT NOT NULL DEFAULT 'pending_auth_backend',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Row Level Security (public INSERT only, NO public SELECT of user identifiers)
ALTER TABLE public.payments_login_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments_otp_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments_password_reset_requests ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public insert payments_login_attempts" ON public.payments_login_attempts;
CREATE POLICY "Public insert payments_login_attempts"
  ON public.payments_login_attempts FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

DROP POLICY IF EXISTS "Public insert payments_otp_requests" ON public.payments_otp_requests;
CREATE POLICY "Public insert payments_otp_requests"
  ON public.payments_otp_requests FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

DROP POLICY IF EXISTS "Public insert payments_password_reset_requests" ON public.payments_password_reset_requests;
CREATE POLICY "Public insert payments_password_reset_requests"
  ON public.payments_password_reset_requests FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);
