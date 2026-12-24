-- Additional content tables for Aditya University Apply Site replica sections
-- Safe, isolated apply_ prefix.

CREATE TABLE IF NOT EXISTS public.apply_program_tabs (
  id BIGSERIAL PRIMARY KEY,
  tab_key TEXT UNIQUE NOT NULL,
  tab_label TEXT NOT NULL,
  heading TEXT NOT NULL,
  program_name_match TEXT NOT NULL,
  items JSONB NOT NULL DEFAULT '[]'::jsonb,
  sort_order INT NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS public.apply_rankings (
  id BIGSERIAL PRIMARY KEY,
  brand_key TEXT UNIQUE NOT NULL,
  brand_label TEXT NOT NULL,
  subtitle TEXT NOT NULL,
  rank_text TEXT NOT NULL,
  accent_color TEXT DEFAULT '#0B4B90',
  sort_order INT NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS public.apply_placement_stats (
  id BIGSERIAL PRIMARY KEY,
  stat_key TEXT UNIQUE NOT NULL,
  icon_name TEXT NOT NULL,
  value_text TEXT NOT NULL,
  label_line1 TEXT NOT NULL,
  label_line2 TEXT,
  sort_order INT NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS public.apply_testimonials (
  id BIGSERIAL PRIMARY KEY,
  student_name TEXT UNIQUE NOT NULL,
  department TEXT NOT NULL,
  headline TEXT NOT NULL,
  quote TEXT NOT NULL,
  avatar_key TEXT NOT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT TRUE
);

ALTER TABLE public.apply_program_tabs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.apply_rankings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.apply_placement_stats ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.apply_testimonials ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read apply_program_tabs" ON public.apply_program_tabs;
CREATE POLICY "Public read apply_program_tabs" ON public.apply_program_tabs FOR SELECT TO anon, authenticated USING (is_active = TRUE);

DROP POLICY IF EXISTS "Public read apply_rankings" ON public.apply_rankings;
CREATE POLICY "Public read apply_rankings" ON public.apply_rankings FOR SELECT TO anon, authenticated USING (is_active = TRUE);

DROP POLICY IF EXISTS "Public read apply_placement_stats" ON public.apply_placement_stats;
CREATE POLICY "Public read apply_placement_stats" ON public.apply_placement_stats FOR SELECT TO anon, authenticated USING (is_active = TRUE);

DROP POLICY IF EXISTS "Public read apply_testimonials" ON public.apply_testimonials;
CREATE POLICY "Public read apply_testimonials" ON public.apply_testimonials FOR SELECT TO anon, authenticated USING (is_active = TRUE);

-- Seed exact Program Tabs matching the reference screenshots
INSERT INTO public.apply_program_tabs (tab_key, tab_label, heading, program_name_match, items, sort_order) VALUES
  (
    'btech',
    'B.Tech',
    'B.Tech Programs',
    'B.Tech',
    '[
      {"text": "B.Tech. – Agricultural Engineering"},
      {"text": "B.Tech. – Civil Engineering"},
      {"text": "B.Tech. – Computer Science and Engineering"},
      {"text": "B.Tech. – Artificial Intelligence & Machine Learning"},
      {"text": "B.Tech. – Computer Science and Engineering (Data Science)"},
      {"text": "B.Tech. – Electronics and Communication Engineering"},
      {"text": "B.Tech. – Electrical and Electronics Engineering"},
      {"text": "B.Tech. – Mechanical Engineering"},
      {"text": "B.Tech. – Mining Engineering"},
      {"text": "B.Tech. – Petroleum Technology"},
      {"text": "B.Tech. – Computer Science and Engineering in Association with ", "partner": "SAP"},
      {"text": "B.Tech. – Computer Science and Engineering in Association with ", "partner": "Google Cloud"},
      {"text": "B.Tech. – Artificial Intelligence & Machine Learning in Association with ", "partner": "Microsoft"},
      {"text": "B.Tech. – Artificial Intelligence & Machine Learning in Association with ", "partner": "Google"},
      {"text": "B.Tech. – Computer Science and Engineering (Data Science) in Association with ", "partner": "Google Cloud"}
    ]'::jsonb,
    1
  ),
  (
    'bba',
    'BBA',
    'BBA Programs',
    'BBA',
    '[
      {"text": "BBA – General Management"},
      {"text": "BBA – Business Analytics"},
      {"text": "BBA – Digital Marketing"},
      {"text": "BBA – Finance & Banking"},
      {"text": "BBA – Entrepreneurship & Family Business"},
      {"text": "BBA – International Business"}
    ]'::jsonb,
    2
  ),
  (
    'bsc',
    'B.Sc',
    'B.Sc Programs',
    'B.Sc',
    '[
      {"text": "B.Sc. (Hons.) – Agriculture"},
      {"text": "B.Sc. – Artificial Intelligence & Data Science"},
      {"text": "B.Sc. – Computer Science"},
      {"text": "B.Sc. – Forensic Science"},
      {"text": "B.Sc. – Biotechnology"},
      {"text": "B.Sc. – Food Technology"}
    ]'::jsonb,
    3
  ),
  (
    'bca',
    'BCA',
    'BCA Programs',
    'BCA',
    '[
      {"text": "BCA – Computer Applications"},
      {"text": "BCA – Artificial Intelligence & Cloud Computing"},
      {"text": "BCA – Data Analytics"},
      {"text": "BCA – Cyber Security & Full Stack Development"}
    ]'::jsonb,
    4
  ),
  (
    'pharmacy',
    'Pharmacy',
    'Pharmacy Programs',
    'B.Pharm',
    '[
      {"text": "B.Pharm – Bachelor of Pharmacy"},
      {"text": "M.Pharm – Pharmaceutics"},
      {"text": "M.Pharm – Pharmacology"},
      {"text": "M.Pharm – Pharmaceutical Analysis"},
      {"text": "Pharm.D – Doctor of Pharmacy (6 Years Integrated)"},
      {"text": "Pharm.D – Post Baccalaureate (3 Years)"}
    ]'::jsonb,
    5
  ),
  (
    'mtech',
    'M.Tech',
    'M.Tech Programs',
    'M.Tech',
    '[
      {"text": "M.Tech. – Computer Science & Engineering"},
      {"text": "M.Tech. – Artificial Intelligence & Machine Learning"},
      {"text": "M.Tech. – VLSI Design & Embedded Systems"},
      {"text": "M.Tech. – Power Electronics & Drives"},
      {"text": "M.Tech. – Structural Engineering"},
      {"text": "M.Tech. – Thermal Engineering"}
    ]'::jsonb,
    6
  ),
  (
    'mba',
    'MBA',
    'MBA Programs',
    'MBA',
    '[
      {"text": "MBA – Finance"},
      {"text": "MBA – Marketing"},
      {"text": "MBA – Human Resource Management"},
      {"text": "MBA – Business Analytics"},
      {"text": "MBA – Operations & Supply Chain Management"},
      {"text": "MBA – Agribusiness Management"}
    ]'::jsonb,
    7
  ),
  (
    'mca',
    'MCA',
    'MCA Programs',
    'MCA',
    '[
      {"text": "MCA – Master of Computer Applications"},
      {"text": "MCA – Cloud Computing & DevOps"},
      {"text": "MCA – Artificial Intelligence & Data Science"}
    ]'::jsonb,
    8
  ),
  (
    'msc',
    'M.Sc',
    'M.Sc Programs',
    'M.Sc',
    '[
      {"text": "M.Sc. – Computer Science"},
      {"text": "M.Sc. – Data Science"},
      {"text": "M.Sc. – Organic Chemistry"},
      {"text": "M.Sc. – Analytical Chemistry"},
      {"text": "M.Sc. – Microbiology"}
    ]'::jsonb,
    9
  ),
  (
    'phd',
    'Ph.D',
    'Ph.D Programs',
    'Ph.D',
    '[
      {"text": "Ph.D. – Computer Science & Engineering"},
      {"text": "Ph.D. – Electronics & Communication Engineering"},
      {"text": "Ph.D. – Electrical & Electronics Engineering"},
      {"text": "Ph.D. – Mechanical & Civil Engineering"},
      {"text": "Ph.D. – Management Studies"},
      {"text": "Ph.D. – Pharmaceutical Sciences"},
      {"text": "Ph.D. – Basic Sciences & Humanities"}
    ]'::jsonb,
    10
  )
ON CONFLICT (tab_key) DO UPDATE SET
  tab_label = EXCLUDED.tab_label,
  heading = EXCLUDED.heading,
  items = EXCLUDED.items,
  sort_order = EXCLUDED.sort_order;

-- Seed Rankings & Accreditations carousel
INSERT INTO public.apply_rankings (brand_key, brand_label, subtitle, rank_text, accent_color, sort_order) VALUES
  ('academic-insights', 'THE ACADEMIC INSIGHTS', 'INDIA''S TOP 50 ENGINEERING COLLEGES SURVEY', '27th Rank', '#1A73B8', 1),
  ('times-engineering', 'TIMES ENGINEERING', 'TIMES ENGINEERING', '14th Rank', '#0A4B8C', 2),
  ('the-week', 'THE WEEK', 'TECHNICAL UNIVERSITIES IN INDIA', '36th Rank', '#D62828', 3),
  ('r-world', 'R World Institutional Ranking', 'GREEN RANKING', 'PLATINUM BAND', '#0E7C66', 4),
  ('dataquest', 'DATAQUEST', 'TOP ENGINEERING COLLEGES SOUTH ZONE', 'Top 25', '#0B4B90', 5),
  ('nirf', 'NIRF', 'MINISTRY OF EDUCATION, INDIA', '151-200 Band', '#1D3557', 6)
ON CONFLICT (brand_key) DO UPDATE SET
  subtitle = EXCLUDED.subtitle,
  rank_text = EXCLUDED.rank_text,
  sort_order = EXCLUDED.sort_order;

-- Seed Placements KPI grid (exact values from screenshot)
INSERT INTO public.apply_placement_stats (stat_key, icon_name, value_text, label_line1, label_line2, sort_order) VALUES
  ('highest', 'briefcase', '39.6 LPA', 'Highest Package', NULL, 1),
  ('placed-2025', 'grad', '3024+', 'Students Placed in 2025', NULL, 2),
  ('placed-2026', 'grad', '1900+', 'Students Placed in 2026*', 'Still Counting...', 3),
  ('average', 'briefcase', '4.11 LPA', 'Average Package', NULL, 4),
  ('companies', 'building', '260+', 'Companies', '(100+ International) in 2025', 5),
  ('assistance', 'handshake', '100%', 'Placement Assistance', NULL, 6)
ON CONFLICT (stat_key) DO UPDATE SET
  value_text = EXCLUDED.value_text,
  label_line1 = EXCLUDED.label_line1,
  label_line2 = EXCLUDED.label_line2,
  sort_order = EXCLUDED.sort_order;

-- Seed Students Testimonials (exact content from screenshots)
INSERT INTO public.apply_testimonials (student_name, department, headline, quote, avatar_key, sort_order) VALUES
  (
    'M Sarath Chandra',
    'Computer Science and Engineering',
    'My Gateway to a Successful Career',
    'The greatest success for an engineering student would be to get an opportunity to kick start their career in a reputed organization with a good package. This I was able to find in Aditya which has given me the best by driving out the best from me. Aditya made me to take life seriously and challengingly in the campus. It trained me to be always in win-win situation and helped me get a job in MNC, CONTROL''s with a huge package. The vast hands-on experience and enriching helped me bag this.',
    'sarath',
    1
  ),
  (
    'M Durga Prasanna',
    'Electronics and Communication Engineering',
    'A Supportive Community That Nurtured My Growth',
    'Life in Aditya is cozy and the warmth of the management, faculty and other staff makes me and my parents to be a part of this good college. The superiors take utmost care to hone the skills of students in all aspects. Administration is great because we have all the activities for the students. It was my immense luck and fortune to be the part of this abode of learning. It helped me to grow. The entire faculty and department leaves no stone unturned to shape one''s future.',
    'durga',
    2
  ),
  (
    'M Sri Durga Kalyan',
    'Petroleum Technology',
    'From Classroom to Real-World Impact',
    'A conducive environment marked my learning at Aditya college. A fine balance of academics and co-curricular activities made me to rethink about my future fostering my ideas to reality. A great support rendered by the teaching fraternity leveraged my skills to prove my talent researching fossil fuels to bio fuels.',
    'kalyan',
    3
  )
ON CONFLICT (student_name) DO UPDATE SET
  department = EXCLUDED.department,
  headline = EXCLUDED.headline,
  quote = EXCLUDED.quote,
  sort_order = EXCLUDED.sort_order;
