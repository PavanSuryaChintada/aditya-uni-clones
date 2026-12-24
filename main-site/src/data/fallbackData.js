export const NAV_ITEMS = [
  {
    key: 'about',
    label: 'About Us',
    subTabs: [
      { key: 'overview', label: 'Overview' },
      { key: 'leadership', label: 'Leadership' },
      { key: 'offices', label: 'Administrative Offices' },
      { key: 'accreditations', label: 'Accreditations, Rankings & Recognitions' },
      { key: 'governance', label: 'Governance' },
      { key: 'approvals', label: 'Approvals' },
    ],
  },
  {
    key: 'academics',
    label: 'Academics',
    subTabs: [
      { key: 'schools', label: 'Schools & Departments' },
      { key: 'calendar', label: 'Academic Calendar' },
      { key: 'curriculum', label: 'Regulations & Curriculum' },
      { key: 'examinations', label: 'Examinations' },
    ],
  },
  {
    key: 'programs',
    label: 'Programs',
    subTabs: [
      { key: 'all', label: 'All Programs' },
      { key: 'UG', label: 'UG Programs' },
      { key: 'PG', label: 'PG Programs' },
      { key: 'Ph.D.', label: 'Ph.D. Programs' },
      { key: 'Executive', label: 'Executive & Diploma' },
    ],
  },
  {
    key: 'research',
    label: 'Research',
    subTabs: [
      { key: 'overview', label: 'Research Overview' },
      { key: 'collaborate', label: 'Submit Collaboration' },
    ],
  },
  {
    key: 'facilities',
    label: 'Facilities',
    subTabs: [
      { key: 'campus', label: 'Campus & Infrastructure' },
      { key: 'visit', label: 'Book a Campus Visit' },
    ],
  },
  {
    key: 'admissions',
    label: 'Admissions',
    isButton: true,
    subTabs: [
      { key: 'apply', label: 'Online Application' },
      { key: 'scholarship', label: 'Scholarship Check' },
      { key: 'callback', label: 'Request Callback' },
      { key: 'contact', label: 'Contact & Enquiry' },
      { key: 'feedback', label: 'Grievance & Feedback' },
    ],
  },
]

export const FALLBACK_OVERVIEW = {
  slug: 'about-overview',
  section: 'About Us',
  title: 'Overview',
  lead_text:
    'Aditya University is a State Private University located at Surampalem in Kakinada District, Andhra Pradesh. Established under the Andhra Pradesh Private Universities Act, 2016, the university has evolved from the well-known Aditya Engineering College, which was founded in 2001 under the Aditya Academy educational group.',
  body_text:
    'With a legacy of more than four decades in education, Aditya University has emerged as a multidisciplinary institution committed to academic excellence, innovation, and holistic student development. The university campus is spread across a vast, green, and eco-friendly area, providing a peaceful and intellectually stimulating environment for learning.',
  highlights: [
    {
      title: 'Legacy of Excellence',
      text: 'Over four decades of educational leadership rooted in the Aditya Academy educational group.',
    },
    {
      title: 'Multidisciplinary Vision',
      text: 'Integrated programs spanning Engineering, Computing, Business, Sciences, and Pharmacy.',
    },
    {
      title: 'Green Eco-Friendly Campus',
      text: 'Expansive residential campus at Surampalem designed for collaborative research and student wellbeing.',
    },
  ],
}

const STORAGE_CAMPUS_BASE =
  'https://anjxmbyuylvrkncgtuyl.supabase.co/storage/v1/object/public/aditya-uploads/campus'

export const FALLBACK_IMAGES = [
  {
    slot_key: 'overview_left',
    title: 'Aditya University Academic Block',
    caption: 'Modern architectural campus infrastructure at Surampalem, Kakinada District.',
    image_url: `${STORAGE_CAMPUS_BASE}/campus-building.jpg`,
    section: 'overview',
  },
  {
    slot_key: 'overview_right',
    title: 'Collaborative Research Laboratory',
    caption: 'Students engaged in hands-on multidisciplinary laboratory research.',
    image_url: `${STORAGE_CAMPUS_BASE}/research-lab.jpg`,
    section: 'overview',
  },
  {
    slot_key: 'campus_green',
    title: 'Eco-Friendly Campus Walkways',
    caption: 'Lush green residential campus fostering peaceful and focused learning.',
    image_url: `${STORAGE_CAMPUS_BASE}/campus-green.jpg`,
    section: 'facilities',
  },
  {
    slot_key: 'campus_walk',
    title: 'Vibrant Campus Life & Infrastructure',
    caption: 'Students walking along manicured gardens and academic blocks at Surampalem.',
    image_url: `${STORAGE_CAMPUS_BASE}/campus-walk.jpg`,
    section: 'overview',
  },
  {
    slot_key: 'business_collab',
    title: 'School of Business Collaboration',
    caption: 'BBA and MBA students collaborating on live case studies and analytics.',
    image_url: `${STORAGE_CAMPUS_BASE}/business-collab.jpg`,
    section: 'overview',
  },
  {
    slot_key: 'pharmacy_lab',
    title: 'School of Pharmacy & Research Labs',
    caption: 'Hands-on pharmaceutical formulation and analytical titration laboratories.',
    image_url: `${STORAGE_CAMPUS_BASE}/pharmacy-lab.jpg`,
    section: 'overview',
  },
]

export const ACADEMIC_CALENDAR_ITEMS = [
  { term: 'Odd Semester 2026-27', milestone: 'Commencement of Classes', date: 'Jul 20, 2026', type: 'Academic' },
  { term: 'Odd Semester 2026-27', milestone: 'Mid-Semester Assessment I', date: 'Sep 14 - 19, 2026', type: 'Examination' },
  { term: 'Odd Semester 2026-27', milestone: 'End-Semester Theory Exams', date: 'Nov 23 - Dec 05, 2026', type: 'Examination' },
  { term: 'Even Semester 2026-27', milestone: 'Registration & Orientation', date: 'Dec 21 - 24, 2026', type: 'Admissions' },
  { term: 'Admissions 2027-28', milestone: 'ASAT 2027 Phase I Entrance Test', date: 'Jan 18, 2027', type: 'Admissions' },
  { term: 'Even Semester 2026-27', milestone: 'Colours 2027 Annual Fest', date: 'Feb 14 - 16, 2027', type: 'Campus Life' },
]
