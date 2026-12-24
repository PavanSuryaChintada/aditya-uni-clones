-- =====================================================================
-- Aditya University 360-Degree Feedback System - Supabase Schema
-- Responses are anonymous and confidential (INSERT-only for public).
-- =====================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS public.feedback360_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  designation TEXT NOT NULL,
  school TEXT NOT NULL,
  department TEXT,
  selected_roles JSONB NOT NULL DEFAULT '[]'::jsonb,
  ratings JSONB NOT NULL DEFAULT '{}'::jsonb,
  suggestions TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.feedback360_submissions ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public insert feedback360_submissions" ON public.feedback360_submissions;
CREATE POLICY "Public insert feedback360_submissions"
  ON public.feedback360_submissions FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);
