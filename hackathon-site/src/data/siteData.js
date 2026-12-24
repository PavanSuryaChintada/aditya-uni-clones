export const EVENT = {
  name: 'HackWithAditya',
  year: 2026,
  tagline: 'A two-level, prototype-based, 48-hour residential hackathon.',
  description:
    'Submit your existing prototype in a free Level 1 screening, get shortlisted, and spend 48 hours on-site at Aditya University turning it into something sharper against assigned enhancement briefs.',
  venue: 'Aditya University',
  organizer: 'Aditya University',
  preparedBy: 'DoTT',
  dates: { start: '2026-12-18', end: '2026-12-20', label: '18–20 December 2026' },
  launchIso: '2026-12-18T17:00:00+05:30',
  teamSize: { min: 4, max: 6 },
  fee: { perMember: 800, currency: 'INR', symbol: '₹' },
  prizePoolDisplay: '₹5,00,000',
  prizePoolShort: '5 Lakhs INR',
}

export const HELP_DESK = [
  { name: 'Arjun', phone: '+91 96766 34497' },
  { name: 'Anil', phone: '+91 83094 47929' },
  { name: 'Naveen', phone: '+91 99592 01077' },
]

export const telHref = (phone) => `tel:${phone.replace(/[^\d+]/g, '')}`

export const THEMES = [
  {
    id: 'ai-bharat',
    title: 'AI for Bharat',
    icon: 'brain',
    color: '#f47025',
    ink: '#c4520f',
    desc: 'AI agents, retrieval-augmented generation (RAG), Telugu and Hindi voice AI, computer vision.',
    tags: ['Agentic AI', 'Generative AI', 'Voice AI'],
  },
  {
    id: 'agritech',
    title: 'AgriTech & Aquaculture',
    icon: 'sprout',
    color: '#0f7b3f',
    ink: '#0b5c2f',
    desc: 'IoT sensors, drone imagery, crop and shrimp disease detection, cold-chain monitoring.',
    tags: ['IoT sensors', 'Drone imagery', 'Cold chain'],
  },
  {
    id: 'healthtech',
    title: 'HealthTech & Bio-Innovation',
    icon: 'heart',
    color: '#c8102e',
    ink: '#a30019',
    desc: 'Wearables, AI triage, point-of-care diagnostics, Ayushman Bharat digital health standards.',
    tags: ['Wearables', 'AI triage', 'Diagnostics'],
  },
  {
    id: 'energy',
    title: 'Energy, EV & Sustainability',
    icon: 'battery',
    color: '#0e9384',
    ink: '#0a6e63',
    desc: 'Solar and battery management systems, EV charging, smart meters, carbon tracking, waste-to-value.',
    tags: ['Solar & BMS', 'EV charging', 'Carbon tracking'],
  },
  {
    id: 'robotics',
    title: 'Robotics, IoT & Smart Manufacturing',
    icon: 'bot',
    color: '#2e7ce4',
    ink: '#1f5fb8',
    desc: 'ROS 2, robotic arms, drones, embedded systems, TinyML, predictive maintenance, 3D printing.',
    tags: ['ROS 2', 'TinyML', 'Embedded'],
  },
  {
    id: 'infrastructure',
    title: 'Smart Infrastructure & Water',
    icon: 'waves',
    color: '#0284c7',
    ink: '#0369a1',
    desc: 'Structural health sensors, GIS and satellite data, flood modelling, smart water networks.',
    tags: ['GIS & satellite', 'Flood modelling', 'Smart water'],
  },
  {
    id: 'cyber',
    title: 'Cybersecurity, FinTech & Digital Trust',
    icon: 'shield',
    color: '#7c4dda',
    ink: '#6b3fc4',
    desc: 'Deepfake and scam detection, UPI fraud alerts, secure login, analytics dashboards.',
    tags: ['Deepfake detection', 'UPI fraud', 'Secure login'],
  },
  {
    id: 'open',
    title: 'Open Innovation',
    icon: 'lightbulb',
    color: '#54504a',
    ink: '#2a2726',
    desc: "Any technology. Bring a strong idea that doesn't fit the tracks above.",
    tags: ['Any technology'],
  },
]

export const LEVELS = [
  {
    n: 1,
    title: 'Prototype screening',
    price: 'Free',
    color: '#f47025',
    points: [
      'Free — submit your existing working prototype, no card needed',
      'Teams of 4–6 (team lead + members)',
      'Screened on problem relevance, prototype credibility, feasibility, clarity and originality',
      'Ownership verification: a short viva, commit-history and similarity check',
    ],
  },
  {
    n: 2,
    title: 'Enhancement challenge',
    price: '₹800 / member',
    color: '#7c4dda',
    points: [
      'Only shortlisted teams are invited — same registration, no second form',
      'Pay ₹800 per member and upload the required documents',
      '48-hour on-site build against two mandatory enhancements + one optional stretch goal',
      'Judged live by a technical jury at Aditya University',
    ],
  },
]

export const TIMELINE = [
  {
    date: '15 Oct',
    month: 'Oct',
    day: '15',
    title: 'Registration opens',
    desc: 'Team registration opens for Level 1 submissions.',
    level: 1,
    levelLabel: 'Level 1',
    proposed: true,
  },
  {
    date: '25 Nov',
    month: 'Nov',
    day: '25',
    title: 'Level 1 submission closes',
    desc: 'Last day to submit your prototype. 11:59 p.m. IST.',
    level: 1,
    levelLabel: 'Level 1',
    keyDeadline: true,
  },
  {
    date: '26–30 Nov',
    month: 'Nov',
    day: '26–30',
    title: 'Screening & ownership viva',
    desc: 'Reviewers score every submission; teams may be called for a short ownership viva.',
    level: 1,
    levelLabel: 'Level 1',
  },
  {
    date: '1 Dec',
    month: 'Dec',
    day: '1',
    title: 'Shortlist announced',
    desc: 'Shortlisted teams get a Team ID and unlock Level 2 on the same dashboard.',
    level: 2,
    levelLabel: 'Level 2',
    keyDeadline: true,
  },
  {
    date: 'Closed 2 Dec',
    month: 'Closed Dec',
    day: '2',
    title: 'Payment & documents',
    desc: 'All Level 2 places are filled and payments are now closed. Confirmed teams can see their seat on the dashboard.',
    level: 2,
    levelLabel: 'Level 2',
    keyDeadline: true,
  },
  {
    date: '12–16 Dec',
    month: 'Dec',
    day: '12–16',
    title: 'Optional preparation sessions',
    desc: 'Join optional sessions to get ready for the 48-hour build.',
    level: 3,
    levelLabel: 'On-site',
  },
  {
    date: '17 Dec',
    month: 'Dec',
    day: '17',
    title: 'Baseline freeze',
    desc: 'Your prototype as of this date becomes the baseline the jury measures your enhancements against.',
    level: 3,
    levelLabel: 'On-site',
  },
  {
    date: '18 Dec',
    month: 'Dec',
    day: '18',
    title: 'Arrival & launch',
    desc: 'Check-in, then the 48-hour build launches at 5:00 p.m. with the enhancement briefs.',
    level: 3,
    levelLabel: 'On-site',
    keyDeadline: true,
  },
  {
    date: '20 Dec',
    month: 'Dec',
    day: '20',
    title: 'Submissions freeze',
    desc: 'Coding ends at 5:00 p.m. Valedictory and moonlight dinner run 6–9 p.m.',
    level: 3,
    levelLabel: 'On-site',
    keyDeadline: true,
  },
]

export const PERKS = [
  { title: 'Stay & meals', desc: 'Three days of hostel stay and food on campus.', icon: 'home' },
  { title: 'Event kit', desc: 'A HackWithAditya t-shirt, plus snacks through the build.', icon: 'shirt' },
  { title: 'Certificate', desc: 'A participation certificate for every Level 2 builder.', icon: 'award' },
  { title: 'Mentors & startups', desc: 'Mentors, startup meetings and a possible 30-day pilot.', icon: 'handshake' },
]

export const PRIZE_CATEGORIES = [
  { title: 'Overall Winners', desc: 'Top teams across all themes.', icon: 'crown' },
  { title: 'Strongest Engineering', desc: 'Best technical execution and architecture.', icon: 'cpu' },
  { title: 'Best User Impact', desc: 'The most meaningful real-world value for users.', icon: 'heart' },
  { title: 'Hardware Innovation', desc: 'Best use of hardware and embedded systems.', icon: 'harddrive' },
  { title: 'Best Women-Led Team', desc: 'Strongest team led by a woman.', icon: 'star' },
  { title: 'Community Choice', desc: 'Voted for by fellow participants.', icon: 'thumbsup' },
]

export const FUN_AWARDS = [
  { label: 'Best Team Name', icon: 'tag' },
  { label: 'Night Owl', icon: 'moon' },
  { label: 'Best Bug Story', icon: 'bug' },
  { label: 'Team Spirit', icon: 'flame' },
  { label: 'Best Duck', icon: 'feather' },
]

export const STARTUPS = {
  intro: 'Meet the companies and startups in the room — and maybe your next opportunity.',
  featured: {
    title: 'Startup Discovery Walk',
    desc: 'Walk through startup booths on Friday afternoon.',
    time: 'Friday · 1:00 – 2:00 PM',
  },
  items: [
    { no: '01', title: 'Hiring & Mentoring Partners Wall', desc: 'Meet the companies supporting HackWithAditya.', icon: 'briefcase' },
    { no: '02', title: 'Roles Board', desc: 'Open roles and internships shared by partner companies.', icon: 'clipboard' },
    { no: '03', title: 'Reverse Pitches', desc: "Startups pitch problems they'd like student teams to help solve.", icon: 'mic' },
    { no: '04', title: 'Startup Talent Walk', desc: 'A chance for standout teams to connect directly with founders.', icon: 'rocket' },
  ],
  disclaimer: 'These are opportunities to connect and learn — not a promise of a job, internship or funding.',
}

export const COMMUNITY_GROUPS = [
  {
    kicker: 'Anytime',
    sub: 'All weekend',
    accent: false,
    items: [
      { title: 'Hackathon Bingo', desc: 'A bingo card of hackathon moments to collect over the weekend.', icon: 'sparkles' },
      { title: 'QR Quest', desc: 'A campus-wide scavenger hunt in QR codes.', icon: 'qr' },
      { title: 'Fun Zone', desc: 'A space to unwind between builds.', icon: 'gamepad' },
    ],
  },
  {
    kicker: 'Challenges',
    sub: 'Brain breaks',
    accent: false,
    items: [
      { title: 'Rubber Duck Challenge', desc: 'Explain your bug to a rubber duck before you explain it to a human.', icon: 'bug' },
      { title: 'Debug Relay', desc: 'A team relay race against a stack of deliberately broken code.', icon: 'timer' },
      { title: 'Mentors vs Students Quiz', desc: 'A lighthearted quiz pitting mentors against participants.', icon: 'brain' },
    ],
  },
  {
    kicker: 'After dark',
    sub: 'Evenings',
    accent: true,
    items: [
      { title: 'Open Mic', desc: 'Saturday evening open mic for anyone who wants the stage.', icon: 'mic' },
      { title: 'Midnight Maggi & Stargazing', desc: 'Late-night noodles and a look at the night sky.', icon: 'moon' },
      { title: 'Moonlight Dinner', desc: 'The closing dinner under the stars on Sunday evening.', icon: 'utensils' },
    ],
  },
]

export const VENUE = {
  venue: 'Aditya University',
  shuttle: 'Free shuttles run from Samalkot railway station on 18 December, and back on 21 December.',
  note: "Travel to and from the venue is the participant's responsibility, unless support is separately approved.",
}

export const FAQS = [
  {
    q: 'Who can participate?',
    a: 'Any currently enrolled college or university student in India. Teams can include students from different colleges.',
  },
  {
    q: 'How big should a team be?',
    a: 'Every team must have between 4 and 6 members, including the team lead.',
  },
  {
    q: 'What are Level 1 and Level 2?',
    a: "Level 1 is a free screening of a prototype you already have. Shortlisted teams move to Level 2 — a paid, 48-hour on-site build where you enhance that same prototype against assigned briefs. It's one registration throughout; there's no second form.",
  },
  {
    q: 'Is Level 1 really free? What does Level 2 cost?',
    a: 'Level 1 is completely free. Only shortlisted teams pay for Level 2 — ₹800 per member — from the same dashboard, along with uploading the required documents.',
  },
  {
    q: 'Is this an online or in-person event?',
    a: 'Level 2 is on-site and residential at Aditya University, 18–20 December. All team members must be present in person — there are no remote contributors.',
  },
  {
    q: "What's included if we reach Level 2?",
    a: 'Three days of hostel stay and food, a t-shirt and snacks, a participation certificate, and access to mentors and startup meetings.',
  },
  {
    q: 'Can we use AI tools while building?',
    a: "Yes — coding assistants and AI APIs are allowed and must be disclosed. Code your team can't explain won't be accepted.",
  },
  {
    q: 'How do we get to the venue?',
    a: "Free shuttles run from Samalkot railway station on 18 December, and back on 21 December. Travel to Samalkot is the participant's responsibility unless support is separately approved.",
  },
]

export const ADVISORY = {
  leadership: [
    [
      { name: 'Dr. N Sesha Reddy', role: 'Chancellor', initials: 'NR' },
      { name: 'Dr. N Satish Reddy', role: 'Pro-Chancellor', initials: 'NR' },
    ],
    [
      { name: 'Dr. M Sreenivasa Reddy', role: 'Dy. Pro-Chancellor', initials: 'MR' },
      { name: 'Dr. M.B. Srinivas', role: 'Vice Chancellor', initials: 'MS' },
    ],
    [
      { name: 'Dr. A Ramesh', role: 'Pro Vice-Chancellor', initials: 'AR' },
      { name: 'Dr. S Rama Sree', role: 'Pro Vice-Chancellor', initials: 'SS' },
      { name: 'Dr. Thangjam Ravichandra', role: 'Pro Vice-Chancellor', initials: 'TR' },
    ],
  ],
  convenor: { name: 'Dr. G Ramu', role: 'Convenor', initials: 'GR' },
  coConvenors: [
    { name: 'Dr. G Suresh', role: 'Co-convenor', initials: 'GS' },
    { name: 'Dr. M V Rajesh', role: 'Co-convenor', initials: 'MR' },
    { name: 'Dr. G Sridevi', role: 'Co-convenor', initials: 'GS' },
    { name: 'Dr. A Vanathi', role: 'Co-convenor', initials: 'AV' },
  ],
}

export const RULES_DATA = {
  checklist: [
    'Team and member details',
    'Project title, problem statement, target users, abstract and project document',
    'Working prototype with a features and limitations list',
    'GitHub link or files with setup steps',
    'Demo video under 5 minutes',
    'Tech stack, hardware and dependencies',
  ],
  ownership: ['A 10-minute online viva', 'Commit-history checks', 'A similarity check'],
  screeningWeights: [
    { label: 'Problem relevance', value: 25 },
    { label: 'Prototype credibility', value: 25 },
    { label: '48-hour feasibility', value: 20 },
    { label: 'Technical clarity', value: 20 },
    { label: 'Originality', value: 10 },
  ],
  finalWeights: [
    { label: 'Enhancement completion', value: 35 },
    { label: 'Engineering quality', value: 25 },
    { label: 'User value', value: 15 },
    { label: 'Creativity', value: 10 },
    { label: 'Team understanding', value: 10 },
    { label: 'Demo', value: 5 },
  ],
  fairPlay: [
    'All members on site, with no remote contributors',
    "Mentors guide but don't write code",
    'Commit to the shared repository at least every 3 hours',
    'Disclose external code',
  ],
  aiPolicy: [
    'Coding assistants and AI APIs are allowed and must be disclosed',
    "AI code the team can't explain is not accepted",
    'Outside people or paid services building during the event lead to disqualification',
  ],
  ip: 'Teams keep full ownership of the work they build.',
  refunds: 'Refund and change policy — to be announced once approved by finance.',
  conduct: [
    'Zero tolerance for harassment, discrimination or ragging',
    'No alcohol, smoking or drugs',
    'Separate hostels with women wardens',
    'Escorted night movement',
    'A 24-hour helpline and the Internal Complaints Committee contact',
    'Doctor on call, an ambulance and CCTV',
    'Vegetarian, non-vegetarian and Jain food options',
  ],
}

export const SCHEDULE_CATS = [
  { id: 'build', label: 'Build', color: '#f47025' },
  { id: 'mentor', label: 'Mentors & talks', color: '#2e7ce4' },
  { id: 'challenge', label: 'Challenges & milestones', color: '#c8102e' },
  { id: 'fun', label: 'Fun & culture', color: '#7c4dda' },
  { id: 'meal', label: 'Meals & stay', color: '#0f7b3f' },
]

export const SCHEDULE_DAYS = [
  {
    id: 'd1',
    num: '01',
    kicker: 'Day 1',
    name: 'Connect & Create',
    date: 'Friday, 18 December',
    short: 'Fri 18 Dec',
    items: [
      { time: 'Morning onwards', title: 'Arrival & hostel check-in', detail: 'Accommodation, luggage and freshening up', cat: 'meal' },
      { time: '7:00–8:30 AM', title: 'Breakfast', detail: 'For early arrivals', cat: 'meal' },
      { time: '10:00 AM–2:30 PM', title: 'Registration & kit collection', detail: 'T-shirts, ID cards, goodies and desk allocation', cat: 'meal' },
      { time: '12:00–2:00 PM', title: 'Lunch', cat: 'meal' },
      { time: '2:30–3:00 PM', title: 'Participants assembly', detail: 'Wear your HackWithAditya T-shirt', cat: 'meal' },
      { time: '3:00–4:00 PM', title: 'Inauguration', detail: 'Welcome, leadership and partner messages', cat: 'mentor' },
      { time: '4:00–4:30 PM', title: 'Hackathon briefing', detail: 'Rules, evaluation, instructions and suggestions', cat: 'mentor' },
      { time: '4:30–5:00 PM', title: 'Team settlement', detail: 'Laptop setup, desks and connectivity', cat: 'meal' },
      { time: '5:00 PM', title: 'Hackathon begins', detail: 'Official 48-hour countdown starts', cat: 'challenge', ms: true },
      { time: '5:00–8:00 PM', title: 'Build session 01', detail: 'Problem analysis, design and development', cat: 'build' },
      { time: '8:00–9:00 PM', title: 'Dinner', cat: 'meal' },
      { time: '9:00–9:45 PM', title: 'Tambola night', detail: 'Recreational game with prizes', cat: 'fun', opt: true },
      { time: '9:45 PM–12:00 AM', title: 'Build session 02', detail: 'Prototype development', cat: 'build' },
      { time: '10:00 PM–12:00 AM', title: 'Mentor connect 01', detail: 'Desk-based review of your idea and architecture', cat: 'mentor', par: true },
      { time: '12:00–12:30 AM', title: 'Midnight Café', detail: 'Hot beverages and light snacks', cat: 'meal' },
      { time: '12:30–7:00 AM', title: 'Build & recharge', detail: 'Build on, or rest in the hostel. Night mentors, help desk and security on duty', cat: 'build' },
    ],
  },
  {
    id: 'd2',
    num: '02',
    kicker: 'Day 2',
    name: 'Build & Explore',
    date: 'Saturday, 19 December',
    short: 'Sat 19 Dec',
    items: [
      { time: '6:30–7:00 AM', title: 'Morning recharge', detail: 'Yoga, stretching and walking', cat: 'fun', opt: true },
      { time: '7:00–8:30 AM', title: 'Breakfast', cat: 'meal' },
      { time: '8:30–9:00 AM', title: 'Team planning', detail: 'Progress review and plan for the day', cat: 'build' },
      { time: '9:00 AM', title: 'Surprise challenge 01', detail: 'Announced in the hall · reviewed at Mentor connect 03', cat: 'challenge' },
      { time: '9:00 AM–12:30 PM', title: 'Build session 03', detail: 'Core product development', cat: 'build' },
      { time: '10:00 AM–12:00 PM', title: 'Mentor connect 02', detail: 'Prototype review and support at your desk', cat: 'mentor', par: true },
      { time: '12:30–2:00 PM', title: 'Lunch', cat: 'meal' },
      { time: '2:00–5:00 PM', title: 'Build session 04', detail: 'Feature development and integration', cat: 'build' },
      { time: '2:30–3:30 PM', title: 'Industry connect', detail: 'Interaction with industry experts', cat: 'mentor', opt: true, par: true },
      { time: '3:30–4:30 PM', title: 'Fun zone', detail: 'Games alongside the build', cat: 'fun', opt: true, par: true },
      { time: '4:00 PM', title: 'Surprise challenge 02', detail: 'Announced in the hall · reviewed at Mentor connect 04', cat: 'challenge' },
      { time: '5:00 PM', title: '24-hour milestone', detail: 'Halfway celebration and refreshments', cat: 'challenge', ms: true },
      { time: '5:15–6:00 PM', title: 'Recreation break', detail: 'Outdoor games and networking', cat: 'fun', opt: true },
      { time: '6:00–8:00 PM', title: 'Build session 05', detail: 'Integration and testing', cat: 'build' },
      { time: '6:00–8:00 PM', title: 'Mentor connect 03', detail: 'Integration review and Challenge 01 check', cat: 'mentor', par: true },
      { time: '8:00–9:00 PM', title: 'Dinner', cat: 'meal' },
      { time: '9:00–9:45 PM', title: "Hackers’ game night", detail: 'Simple group games', cat: 'fun', opt: true },
      { time: '9:45–11:30 PM', title: 'Build session 06', detail: 'Debugging and improvements', cat: 'build' },
      { time: '11:30 PM–12:30 AM', title: 'Campfire night', detail: 'Stand-up comedy, music and open mic around the campfire · Midnight Café serves hot beverages and Maggi', cat: 'fun', opt: true, hl: true },
      { time: '12:30–7:00 AM', title: 'Build & recharge', detail: 'Build on, or rest in the hostel. Night mentors, help desk and security on duty', cat: 'build' },
    ],
  },
  {
    id: 'd3',
    num: '03',
    kicker: 'Day 3',
    name: 'Showcase & Celebrate',
    date: 'Sunday, 20 December',
    short: 'Sun 20 Dec',
    items: [
      { time: '6:30–7:00 AM', title: 'Morning recharge', detail: 'Wellness activities', cat: 'fun', opt: true },
      { time: '7:00–8:30 AM', title: 'Breakfast', cat: 'meal' },
      { time: '8:30–9:00 AM', title: 'Team planning', detail: 'Final-day development strategy', cat: 'build' },
      { time: '9:00 AM', title: 'Surprise challenge 03', detail: 'Small task · shown at the final evaluation', cat: 'challenge' },
      { time: '9:00–11:00 AM', title: 'Build session 07', detail: 'Final feature completion', cat: 'build' },
      { time: '9:00–11:00 AM', title: 'Mentor connect 04', detail: 'Technical review, Challenge 02 check and demo readiness', cat: 'mentor', par: true },
      { time: '11:00 AM–12:30 PM', title: 'Product testing', detail: 'Functionality, reliability and usability', cat: 'build' },
      { time: '12:30–1:30 PM', title: 'Lunch', cat: 'meal' },
      { time: '1:30–4:30 PM', title: 'Final build session', detail: 'Final corrections, documentation and demo preparation', cat: 'build' },
      { time: '4:30–4:55 PM', title: 'Project submission', detail: 'Final repository and supporting materials', cat: 'challenge' },
      { time: '4:55–5:00 PM', title: 'Final countdown', detail: 'Celebrate the 48-hour journey', cat: 'fun' },
      { time: '5:00 PM', title: 'Hackathon concludes', detail: 'Code freeze', cat: 'challenge', ms: true },
      { time: '5:00–6:30 PM', title: 'Project demonstrations & evaluation', detail: 'Desk-based judging of frozen submissions', cat: 'mentor' },
      { time: '6:30–7:00 PM', title: 'Refresh & get ready', detail: 'Return to hostels and get ready for the evening', cat: 'meal' },
      { time: '6:30–7:30 PM', title: 'Results consolidation', detail: 'Judges verify scores and finalise results', cat: 'mentor', par: true },
      { time: '7:00–11:00 PM', title: 'FLOSSA & Moonlight Gala Dinner', detail: 'Grand finale at the Open Auditorium', cat: 'fun', ms: true },
      { time: '11:00 PM', title: 'Return to hostels', detail: 'Overnight rest', cat: 'meal' },
    ],
  },
  {
    id: 'flossa',
    num: '★',
    kicker: 'Grand finale',
    name: 'FLOSSA',
    date: 'Sunday, 20 December · Open Auditorium',
    short: 'Sun 7–11 PM',
    items: [
      { time: '7:00–7:10 PM', title: 'Welcome & highlights', detail: 'The hackathon journey', cat: 'mentor' },
      { time: '7:10–7:20 PM', title: 'Cultural dance', detail: 'Opening performance', cat: 'fun' },
      { time: '7:20–7:35 PM', title: 'Innovation showcase', detail: 'Selected project presentations', cat: 'build' },
      { time: '7:35–7:45 PM', title: 'Musical performance', detail: 'Singing', cat: 'fun' },
      { time: '7:45–8:00 PM', title: 'Innovation showcase', detail: 'Selected project presentations', cat: 'build' },
      { time: '8:00–8:10 PM', title: 'Cultural performance', detail: 'Student entertainment', cat: 'fun' },
      { time: '8:10–8:30 PM', title: 'Leadership messages', detail: 'Chief guest and leadership', cat: 'mentor' },
      { time: '8:30–8:45 PM', title: 'Special category awards', detail: 'Recognition', cat: 'challenge' },
      { time: '8:45–8:55 PM', title: 'Cultural performances', detail: 'Dance and music', cat: 'fun' },
      { time: '8:55–9:05 PM', title: 'Student experiences', detail: 'Experience sharing', cat: 'mentor' },
      { time: '9:05–9:25 PM', title: 'Grand awards', detail: 'Winners and prize distribution', cat: 'challenge', ms: true },
      { time: '9:25–9:40 PM', title: 'Group photograph', detail: 'Closing', cat: 'meal' },
      { time: '9:40–11:00 PM', title: 'Moonlight Gala Dinner', detail: 'Farewell dinner and networking', cat: 'meal' },
      { time: '11:00 PM', title: 'Return to hostels', detail: 'Overnight rest', cat: 'meal' },
    ],
  },
  {
    id: 'd4',
    num: '04',
    kicker: 'Day 4',
    name: 'Farewell',
    date: 'Monday, 21 December',
    short: 'Mon 21 Dec',
    items: [
      { time: '7:00–8:30 AM', title: 'Breakfast', cat: 'meal' },
      { time: '8:30 AM onwards', title: 'Hostel checkout', detail: 'Departure · safe journey home', cat: 'meal' },
    ],
  },
]

export const SCHEDULE_CHECKPOINTS = [
  { pos: 0, label: 'Hackathon begins', time: '5:00 PM', kind: 'ms', day: 'd1', match: 'Hackathon begins' },
  { pos: 10, label: 'Mentor connect 01', time: '10:00 PM–12:00 AM', kind: 'mentor', day: 'd1', match: 'Mentor connect 01' },
  { pos: 33, label: 'Surprise challenge 01', time: '9:00 AM', kind: 'challenge', day: 'd2', match: 'Surprise challenge 01' },
  { pos: 35, label: 'Mentor connect 02', time: '10:00 AM–12:00 PM', kind: 'mentor', day: 'd2', match: 'Mentor connect 02' },
  { pos: 48, label: 'Surprise challenge 02', time: '4:00 PM', kind: 'challenge', day: 'd2', match: 'Surprise challenge 02' },
  { pos: 50, label: '24-hour milestone', time: '5:00 PM', kind: 'ms', day: 'd2', match: '24-hour milestone' },
  { pos: 52, label: 'Mentor connect 03', time: '6:00–8:00 PM', kind: 'mentor', day: 'd2', match: 'Mentor connect 03' },
  { pos: 64, label: 'Campfire night', time: '11:30 PM–12:30 AM', kind: 'fun', day: 'd2', match: 'Campfire night' },
  { pos: 83, label: 'Surprise challenge 03', time: '9:00 AM', kind: 'challenge', day: 'd3', match: 'Surprise challenge 03' },
  { pos: 85, label: 'Mentor connect 04', time: '9:00–11:00 AM', kind: 'mentor', day: 'd3', match: 'Mentor connect 04' },
  { pos: 100, label: 'Hackathon concludes', time: '5:00 PM', kind: 'ms', day: 'd3', match: 'Hackathon concludes' },
]

export const SCHEDULE_HOW_IT_WORKS = [
  { title: '4 mentor connects', body: 'Mentors review your progress at your desk on Friday night, Saturday morning, Saturday evening and Sunday morning.', cat: 'mentor' },
  { title: '3 surprise challenges', body: 'Small tasks announced in the hall on Saturday at 9 AM and 4 PM, and Sunday at 9 AM. Each one is reviewed at the next mentor connect.', cat: 'challenge' },
  { title: 'Code freeze at 5 PM Sunday', body: 'Submit by 4:55 PM. Judges evaluate only your frozen submission, from 5:00 to 6:30 PM.', cat: 'build' },
  { title: 'Support, day and night', body: 'Night mentors, help desk and security stay on duty. Fun activities are optional, so build or rest as you need.', cat: 'fun' },
]

export const VIDEOS = [
  { id: 'v1', label: 'Video 1', youtubeId: '_NKkgz_nemc', source: 'YouTube' },
  { id: 'v2', label: 'Video 2', youtubeId: 'zI7alAFCM4U', source: 'YouTube' },
]

export const REFERRAL_SOURCES = [
  'Unstop', 'Devfolio', 'Hack2skill', 'Devpost', 'Knowafest', 'AllEvents',
  'Reskilll', 'HackerEarth', 'LinkedIn', 'Instagram', 'Facebook', 'WhatsApp',
  'YouTube', 'X (Twitter)', 'Telegram', 'College / faculty', 'Friend or classmate',
  'Email', 'Aditya University website', 'Poster or campus event', 'Other (please specify)',
]

export const STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat',
  'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh',
  'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
  'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh',
  'Uttarakhand', 'West Bengal', 'Andaman and Nicobar Islands', 'Chandigarh',
  'Dadra and Nagar Haveli and Daman and Diu', 'Delhi', 'Jammu and Kashmir', 'Ladakh',
  'Lakshadweep', 'Puducherry', 'Outside India',
]

export const COLLEGES = [
  'Aditya University',
  'Indian Institute of Technology Madras',
  'Indian Institute of Technology Bombay',
  'Indian Institute of Technology Delhi',
  'Indian Institute of Technology Kanpur',
  'Indian Institute of Technology Kharagpur',
  'Indian Institute of Technology Guwahati',
  'Indian Institute of Science',
  'National Institute of Technology Trichy',
  'Birla Institute of Technology and Science, Pilani',
  'Vellore Institute of Technology',
  'Delhi Technological University',
  'Manipal Institute of Technology',
  'Anna University',
  'Jadavpur University',
  'VNIT Nagpur',
  'BIT Mesra',
  'PSG College of Technology',
  'College of Engineering, Pune',
  'SRM Institute of Science and Technology',
  'Thapar Institute of Engineering and Technology',
]

export const DIETARY_OPTIONS = ['Vegetarian', 'Non-vegetarian']
export const TSHIRT_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL']
export const ARRIVAL_WINDOWS = [
  'Morning (8 – 11 AM)',
  'Midday (11 AM – 2 PM)',
  'Afternoon (2 – 5 PM)',
  'Evening (after 5 PM)',
]
