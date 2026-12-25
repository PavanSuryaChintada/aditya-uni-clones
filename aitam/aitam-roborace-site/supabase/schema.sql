-- =====================================================================
-- AITAM Tech Robot Race 2025 (aitam-roborace-site) - Supabase Schema
-- =====================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS public.aitam_roborace_registrations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  team_ref TEXT UNIQUE NOT NULL DEFAULT ('ROBO-' || upper(substring(replace(gen_random_uuid()::text, '-', ''), 1, 6))),
  team_name TEXT NOT NULL,
  leader_name TEXT NOT NULL,
  leader_roll_no TEXT NOT NULL,
  leader_email TEXT NOT NULL,
  leader_mobile TEXT NOT NULL,
  college_name TEXT NOT NULL DEFAULT 'AITAM, Tekkali',
  branch_year TEXT,
  team_size INT DEFAULT 4 CHECK (team_size BETWEEN 2 AND 4),
  member_names TEXT,
  robot_name TEXT,
  control_type TEXT DEFAULT 'RF Wireless (Dual Frequency)',
  battery_voltage TEXT DEFAULT '12V LiPo',
  weight_kg TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE public.aitam_roborace_registrations ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_insert_aitam_roborace_reg" ON public.aitam_roborace_registrations;
CREATE POLICY "public_insert_aitam_roborace_reg"
  ON public.aitam_roborace_registrations
  FOR INSERT TO anon, authenticated
  WITH CHECK (true);
