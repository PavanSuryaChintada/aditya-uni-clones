-- =====================================================================
-- AITAM Tekkali Main & Techno Vision Sites - Supabase Registration Tables
-- =====================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. AITAM Main Site - Admissions / Inquiry Registration
CREATE TABLE IF NOT EXISTS public.aitam_main_registrations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ref_code TEXT UNIQUE NOT NULL DEFAULT ('AITAM-' || upper(substring(replace(gen_random_uuid()::text, '-', ''), 1, 6))),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  mobile TEXT NOT NULL,
  program TEXT NOT NULL DEFAULT 'B.Tech',
  branch TEXT NOT NULL DEFAULT 'CSE',
  city TEXT,
  state TEXT DEFAULT 'Andhra Pradesh',
  qualification TEXT,
  message TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 2. AITAM Techno Vision 2K25 - Event Registration
CREATE TABLE IF NOT EXISTS public.aitam_technovision_registrations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reg_ref TEXT UNIQUE NOT NULL DEFAULT ('TV25-' || upper(substring(replace(gen_random_uuid()::text, '-', ''), 1, 6))),
  full_name TEXT NOT NULL,
  roll_no TEXT NOT NULL,
  email TEXT NOT NULL,
  mobile TEXT NOT NULL,
  college_name TEXT NOT NULL DEFAULT 'AITAM, Tekkali',
  branch_year TEXT,
  team_name TEXT NOT NULL,
  membership_type TEXT DEFAULT 'NON-CSI Member (₹300)',
  contests TEXT[] DEFAULT '{}',
  dietary TEXT DEFAULT 'Vegetarian',
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Row Level Security: INSERT-only for public registration forms
ALTER TABLE public.aitam_main_registrations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.aitam_technovision_registrations ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_insert_aitam_main_reg" ON public.aitam_main_registrations;
CREATE POLICY "public_insert_aitam_main_reg"
  ON public.aitam_main_registrations
  FOR INSERT TO anon, authenticated
  WITH CHECK (true);

DROP POLICY IF EXISTS "public_insert_aitam_tv_reg" ON public.aitam_technovision_registrations;
CREATE POLICY "public_insert_aitam_tv_reg"
  ON public.aitam_technovision_registrations
  FOR INSERT TO anon, authenticated
  WITH CHECK (true);
