export const FALLBACK_TRACKS = [
  { track_no: 1, name: 'Learn', tagline: 'Interactive Core Modules', description: 'Structured video lessons, cheat sheets, and guided labs crafted by Aditya DOTT mentors.', module_count: 24, badge: 'Core', accent_color: '#0A569E' },
  { track_no: 2, name: 'Practice', tagline: 'Owl Code Arena', description: 'Daily DSA, SQL, and language-specific challenges with real-time test-case evaluation.', module_count: 450, badge: 'Hot', accent_color: '#F46E21' },
  { track_no: 3, name: 'Assess', tagline: 'Skill Benchmarks', description: 'Timed proctored assessments measuring readiness across coding, aptitude, and communication.', module_count: 60, badge: 'Proctored', accent_color: '#0F766E' },
  { track_no: 4, name: 'Compete', tagline: 'Hackathons & Contests', description: '24-hour flagship hackathons, weekly coding sprints, and national innovation leagues.', module_count: 18, badge: 'New', accent_color: '#DC2626' },
  { track_no: 5, name: 'Communicate', tagline: 'Verbal & Interview Labs', description: 'Mock HR/technical interviews, GD rooms, and business communication modules.', module_count: 32, badge: 'Career', accent_color: '#7C3AED' },
  { track_no: 6, name: 'Build', tagline: 'Real-World Capstones', description: 'Ship deployed full-stack apps, AI pipelines, and cloud architectures for your GitHub portfolio.', module_count: 40, badge: 'Portfolio', accent_color: '#0284C7' },
  { track_no: 7, name: 'Certify', tagline: 'Global Industry Credentials', description: 'Exam bootcamps and subsidized vouchers for Pega, Red Hat, CompTIA, Intel, AWS, and more.', module_count: 14, badge: 'Verified', accent_color: '#B45309' },
  { track_no: 8, name: 'Career', tagline: 'J-Path & Drives', description: 'Track campus placement drives, shortlist alerts, resume reviews, and dream-company roadmaps.', module_count: 25, badge: 'J-Path', accent_color: '#15803D' },
]

export const FALLBACK_SKILLS = [
  { slug: 'full-stack-mern', name: 'Full Stack Development', category: 'Owl Code', level: 'Beginner to Pro', duration_weeks: 20, enrolled_count: 2840, progress_pct: 84, accent_color: '#0A569E', tools: ['React', 'Node.js', 'PostgreSQL', 'Docker'], is_new: false },
  { slug: 'python-gen-ai', name: 'Python & Generative AI', category: 'Cloud & AI', level: 'Intermediate', duration_weeks: 18, enrolled_count: 2190, progress_pct: 76, accent_color: '#F46E21', tools: ['Python', 'PyTorch', 'LangChain', 'FastAPI'], is_new: true },
  { slug: 'java-jpath', name: 'Java Enterprise & J-Path', category: 'J-Path', level: 'Beginner to Pro', duration_weeks: 22, enrolled_count: 3120, progress_pct: 91, accent_color: '#15803D', tools: ['Java 21', 'Spring Boot', 'Microservices', 'SQL'], is_new: false },
  { slug: 'cyber-security', name: 'Cyber Security & Ethical Hacking', category: 'Cloud & AI', level: 'Intermediate', duration_weeks: 16, enrolled_count: 1280, progress_pct: 64, accent_color: '#DC2626', tools: ['Kali Linux', 'Wireshark', 'Burp Suite', 'SIEM'], is_new: false },
  { slug: 'aws-cloud-devops', name: 'AWS Cloud & DevOps', category: 'Cloud & AI', level: 'Intermediate', duration_weeks: 16, enrolled_count: 1650, progress_pct: 72, accent_color: '#B45309', tools: ['AWS', 'Terraform', 'Kubernetes', 'GitHub Actions'], is_new: true },
  { slug: 'flutter-mobile', name: 'Flutter Mobile Apps', category: 'Owl Code', level: 'Beginner to Mid', duration_weeks: 14, enrolled_count: 980, progress_pct: 68, accent_color: '#0284C7', tools: ['Dart', 'Flutter', 'Firebase', 'REST'], is_new: false },
  { slug: 'dsa-competitive', name: 'DSA & Competitive Coding', category: 'Owl Code', level: 'All Levels', duration_weeks: 24, enrolled_count: 3490, progress_pct: 88, accent_color: '#7C3AED', tools: ['C++', 'Java', 'Python', 'DP & Graphs'], is_new: false },
  { slug: 'employability-pro', name: 'Employability & Aptitude Pro', category: 'Employability', level: 'Placement Ready', duration_weeks: 12, enrolled_count: 4120, progress_pct: 94, accent_color: '#0F766E', tools: ['Quants', 'Logical', 'Mock HR', 'Resume Studio'], is_new: false },
]

export const FALLBACK_LEADERBOARD = [
  { roll_no: '23A91A0501', student_name: 'Karthikeya Reddy', branch: 'CSE', year_label: 'III B.Tech', track_focus: 'Owl Code · DSA', xp_points: 9840, problems_solved: 412, badges_count: 18, streak_days: 64, rank_order: 1 },
  { roll_no: '23A91A0542', student_name: 'Ananya Deshmukh', branch: 'AI & ML', year_label: 'III B.Tech', track_focus: 'Python & GenAI', xp_points: 9420, problems_solved: 389, badges_count: 16, streak_days: 51, rank_order: 2 },
  { roll_no: '23A91A1208', student_name: 'Sai Tejeshwara', branch: 'IT', year_label: 'IV B.Tech', track_focus: 'Full Stack MERN', xp_points: 9180, problems_solved: 365, badges_count: 15, streak_days: 47, rank_order: 3 },
  { roll_no: '23A91A0419', student_name: 'Meghana Pyla', branch: 'ECE', year_label: 'III B.Tech', track_focus: 'AWS & Cloud', xp_points: 8860, problems_solved: 341, badges_count: 14, streak_days: 39, rank_order: 4 },
  { roll_no: '23A91A0587', student_name: 'Harsha Vardhan', branch: 'CSE', year_label: 'III B.Tech', track_focus: 'Java J-Path', xp_points: 8640, problems_solved: 328, badges_count: 13, streak_days: 33, rank_order: 5 },
  { roll_no: '23A91A4215', student_name: 'Divya Sri Lanka', branch: 'Data Sci', year_label: 'III B.Tech', track_focus: 'Python & GenAI', xp_points: 8390, problems_solved: 304, badges_count: 12, streak_days: 29, rank_order: 6 },
]

export const FALLBACK_CERTS = [
  { slug: 'pega', provider: 'Pega Systems', title: 'Certified Pega System Architect (PCSA)', category: 'Low-Code / Enterprise', voucher_available: true, accent_color: '#0A569E' },
  { slug: 'redhat', provider: 'Red Hat', title: 'RHCSA · System Administrator', category: 'Linux & Cloud', voucher_available: true, accent_color: '#DC2626' },
  { slug: 'comptia', provider: 'CompTIA', title: 'CompTIA Security+ & Network+', category: 'Cyber Security', voucher_available: true, accent_color: '#B91C1C' },
  { slug: 'intel', provider: 'Intel', title: 'Intel oneAPI & Edge AI Developer', category: 'AI & Compute', voucher_available: true, accent_color: '#0284C7' },
  { slug: 'automation-anywhere', provider: 'Automation Anywhere', title: 'Certified Essentials RPA Pro', category: 'Automation', voucher_available: true, accent_color: '#F46E21' },
  { slug: 'aws-academy', provider: 'AWS Academy', title: 'Cloud Practitioner & Solutions Architect', category: 'Cloud', voucher_available: true, accent_color: '#D97706' },
]

export const FALLBACK_APPS = [
  { slug: 'dott-lens', name: 'DoTT Lens', tagline: 'Live attendance, lab tracking, and technical mentor analytics.', platform: 'Android & iOS', is_new: true, downloads_label: '15K+' },
  { slug: 'maya-mobile', name: 'Maya Student App', tagline: 'Courses, Owl Code streaks, and drive alerts on the go.', platform: 'Android & iOS', is_new: true, downloads_label: '28K+' },
  { slug: 'owl-judge', name: 'Owl Code Sandbox', tagline: 'Fast mobile compiler & daily streak notifications.', platform: 'Web · PWA', is_new: false, downloads_label: '12K+' },
  { slug: 'jpath-tracker', name: 'J-Path Drive Radar', tagline: 'Instant shortlist status, interview slots & offer history.', platform: 'Android & Web', is_new: false, downloads_label: '19K+' },
]

export const FALLBACK_PROBLEMS = [
  { code: 'OWL-101', title: 'Two Sum with Sorted Pairs', difficulty: 'Easy', topic: 'Arrays & HashMap', points: 30, acceptance_pct: 88 },
  { code: 'OWL-142', title: 'LRU Cache with TTL Expiry', difficulty: 'Medium', topic: 'Design & LinkedList', points: 60, acceptance_pct: 62 },
  { code: 'OWL-219', title: 'Campus Bus Shortest Route (Dijkstra)', difficulty: 'Medium', topic: 'Graphs', points: 75, acceptance_pct: 58 },
  { code: 'OWL-305', title: 'Detect Deadlock in Microservices', difficulty: 'Hard', topic: 'Topological Sort', points: 120, acceptance_pct: 39 },
  { code: 'OWL-318', title: 'SQL Cohort Retention Window', difficulty: 'Medium', topic: 'SQL Analytics', points: 65, acceptance_pct: 67 },
]
