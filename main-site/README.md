# Aditya University — Main Site

React + Vite institutional replica of Aditya University (`About Us` -> `Overview` landing page, plus full Academics, Programs, Research, Facilities, Admissions, Login Portal, Search, Slide Drawer, and DB-synced Chat Assistant) integrated with **Supabase PostgreSQL, Auth, and Storage**.

## Features
- **Exact Replica Layout**: Clean white sticky navbar with Aditya University emblem & NAAC A++ badge, sub-navigation bar, `Overview` tri-color left-bar card, side-by-side campus & lab photography, fixed right-edge vertical **Apply Now** tab, and bottom-right floating **Aditya Assistant** chatbot widget.
- **Full Supabase Integration** (`supabase/schema.sql`):
  - **14 Public Content Tables**: `site_pages`, `university_stats`, `campus_images`, `leadership`, `administrative_offices`, `accreditations`, `governance_bodies`, `approvals`, `schools`, `programs`, `campus_facilities`, `placements`, `news_events`, `faqs`.
  - **14 Interactive / Portal Tables**: `profiles`, `admission_applications`, `contact_inquiries`, `campus_visit_bookings`, `callback_requests`, `grievances_feedback`, `newsletter_subscriptions`, `program_inquiries`, `event_registrations`, `research_collaborations`, `scholarship_checks`, `chat_sessions`, `chat_messages`, `search_logs`.
  - **Supabase Storage**: `aditya-uploads` bucket for application documents, proposals, and feedback attachments.
  - **Supabase Auth**: Sign In, Sign Up, Password Reset, and authenticated Portal Dashboard for viewing submissions and editing profiles.
- **All Input Types Covered**: text, email, tel, password, url, search, number, range sliders, date, time, color picker, select dropdowns, radio groups, multi-select checkboxes, toggle switches, star rating, textarea, consent checkbox, and file uploads.

## Local Setup

```bash
cp .env.example .env
# Fill in VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY
npm install
npm run dev
```

Apply `supabase/schema.sql` in your Supabase SQL Editor to create all tables, RLS policies, storage bucket, and seed data.
