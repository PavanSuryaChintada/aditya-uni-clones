-- =====================================================================
-- AITAM Blog (aitam-blog-site)
-- Supabase Schema & Seed Data (blog.aitamtekkali.site)
-- Safe phishing-awareness demo: NO passwords stored in DB.
-- =====================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS public.blog_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('Exams', 'Placements', 'Student Life')),
  author_name TEXT NOT NULL,
  published_label TEXT NOT NULL,
  read_time TEXT DEFAULT '4 min read',
  excerpt TEXT NOT NULL,
  body TEXT NOT NULL,
  sort_order INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS public.blog_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sub_ref TEXT UNIQUE NOT NULL DEFAULT ('BLG-' || upper(substring(replace(gen_random_uuid()::text, '-', ''), 1, 6))),
  author_name TEXT NOT NULL,
  roll_number TEXT,
  email TEXT NOT NULL,
  department TEXT DEFAULT 'CSE',
  category TEXT NOT NULL CHECK (category IN ('Exams', 'Placements', 'Student Life')),
  title TEXT NOT NULL,
  excerpt TEXT NOT NULL,
  body TEXT NOT NULL,
  cover_url TEXT,
  cover_name TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.blog_subscribers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE public.blog_posts ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "public_read_blog_posts" ON public.blog_posts;
CREATE POLICY "public_read_blog_posts" ON public.blog_posts FOR SELECT TO anon, authenticated USING (true);

ALTER TABLE public.blog_submissions ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "public_insert_blog_submissions" ON public.blog_submissions;
CREATE POLICY "public_insert_blog_submissions" ON public.blog_submissions FOR INSERT TO anon, authenticated WITH CHECK (true);

ALTER TABLE public.blog_subscribers ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "public_insert_blog_subscribers" ON public.blog_subscribers;
CREATE POLICY "public_insert_blog_subscribers" ON public.blog_subscribers FOR INSERT TO anon, authenticated WITH CHECK (true);

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('blog-uploads', 'blog-uploads', true, 5242880, ARRAY['image/jpeg', 'image/png', 'image/webp'])
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "public_upload_blog" ON storage.objects;
CREATE POLICY "public_upload_blog" ON storage.objects FOR INSERT TO anon, authenticated WITH CHECK (bucket_id = 'blog-uploads');
DROP POLICY IF EXISTS "public_read_blog" ON storage.objects;
CREATE POLICY "public_read_blog" ON storage.objects FOR SELECT TO anon, authenticated USING (bucket_id = 'blog-uploads');

INSERT INTO public.blog_posts (slug, title, category, author_name, published_label, read_time, excerpt, body, sort_order) VALUES
  ('exam-prep-ar23', 'Smart Preparation Guide for AR23 Semester Examinations', 'Exams', 'Academic Cell, AITAM', '18 Dec 2025', '5 min read', 'Practical revision timelines, previous paper patterns, and exam hall checklist for B.Tech students.', 'Plan your final 14 days with topic-weighted sprints, solve at least two previous JNTU-GV / Autonomous sets, and verify your hall ticket details early via the Examination Portal.', 1),
  ('campus-placements-2026', 'How AITAM Students Cracked Product & Core Placement Drives', 'Placements', 'Training & Placement Cell', '10 Dec 2025', '6 min read', 'DSA practice schedules, core fundamentals, and mock interview takeaways from recent offers.', 'Top placed students combined daily problem-solving with clean project documentation and department mock panels conducted by alumni mentors.', 2),
  ('avishkaar-hackathon-recap', 'Inside Avishkaar & Student Club Culture at AITAM Tekkali', 'Student Life', 'Student Editorial Board', '02 Dec 2025', '4 min read', 'Highlights from 48-hour coding sprints, IDEA Lab prototyping nights, and campus festivals.', 'From hardware builds inside the AICTE IDEA Lab to go-karting track testing and cultural showcases, student life thrives across multidisciplinary clubs.', 3)
ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, excerpt = EXCLUDED.excerpt;
