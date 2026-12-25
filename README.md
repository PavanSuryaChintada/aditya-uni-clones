# Aditya University Subdomain Clones

This repository contains 29 React projects (built with Vite) that clone the Aditya University subdomains as an **educational phishing-prevention demonstration** (each site includes a sharp-edged Aditya security notice popup and disclaimer footer linking to the official `adityauniversity.in` domain).

## Deployed URLs & Status

Of the **27** locally audited Aditya site folders:
- **22 / 27** have **input fields** (`<input>`, `<select>`, `<textarea>`)
- **20 / 27** are **connected to Supabase DB**

| Project | Custom Domain URL | Inputs | Supabase DB |
|---------|-------------------|--------|-------------|
| main-site ✅ | https://adityauniversty.in | ✅ | ✅ |
| apply-site ✅ | https://apply.adityauniversty.in | ✅ | ✅ |
| online-site ✅ | https://online.adityauniversty.in | ✅ | ✅ |
| global-site ❌ | https://global.adityauniversty.in | ✅ | ❌ |
| erp-site ❌ | https://erp.adityauniversty.in | ✅ | ❌ |
| maya-site ✅ | https://maya.adityauniversty.in | ✅ | ✅ |
| aura-site ✅ | https://aura.adityauniversty.in | ✅ | ✅ *(demo forms only)* |
| codeforge-site ✅ | https://codeforge.adityauniversty.in | ✅ | ✅ |
| ignitecoder-site ✅ | https://ignitecoder.adityauniversty.in | ✅ | ✅ |
| driveready-site ❌ | https://driveready.adityauniversty.in | ❌ | ❌ |
| skillup-site ❌ | https://skillup.adityauniversty.in | ❌ | ❌ |
| upskill-site ❌ | https://upskill.adityauniversty.in | ✅ | ❌ |
| internship-site ❌ | https://internship.adityauniversty.in | ❌ | ❌ |
| sabl-site ✅ | https://sabl.adityauniversty.in | ✅ | ✅ |
| 360feedback-site ✅ | https://360feedback.adityauniversty.in | ✅ | ✅ |
| curriculumportal-site ✅ | https://curriculumportal.adityauniversty.in | ✅ | ✅ |
| mycampus-site ❌ | https://mycampus.adityauniversty.in | ❌ | ❌ |
| myhub-site | https://myhub.adityauniversty.in | ✅ | ✅ |
| payments-site ✅ | https://payments.adityauniversty.in | ✅ | ✅ |
| blooddonation-site ✅ | https://blooddonation.adityauniversty.in | ✅ | ✅ |
| q-cert-site | https://q-cert.adityauniversty.in | — | — *(no folder yet)* |
| aic-site ✅ | https://aic.adityauniversty.in | ✅ | ✅ |
| digitalservices-site ✅ | https://digitalservices.adityauniversty.in | ✅ | ✅ *(demo forms only)* |
| itsupport-site ❌ | https://itsupport.adityauniversty.in | — | — *(no folder yet)* |
| careers-site ✅ | https://careers.adityauniversty.in | ✅ | ✅ |
| apps-site ✅ | https://apps.adityauniversty.in | ✅ | ✅ |
| events-site ✅ | https://events.adityauniversty.in | ❌ | ✅ |
| hackathon-site ✅ | https://hackathon.adityauniversty.in | ✅ | ✅ |
| dottverify-site ✅ | https://dottverify.adityauniversty.in | ✅ | ✅ |

## Direct Form Links

> Note: These sites are phishing-prevention demos — use test/fake data only. Both `aura-site` and `digitalservices-site` clear login inputs locally and never store or transmit credentials.

### Connected to Supabase DB (20 audited sites)
- **main-site:** https://adityauniversty.in
- **apply-site:** https://apply.adityauniversty.in
- **online-site:**
  - Counseling form: https://online.adityauniversty.in/#counseling-form
  - EMI & Scholarship calculator: https://online.adityauniversty.in/#emi-calculator
  - 1-on-1 Callback scheduler: https://online.adityauniversty.in/#callback-scheduler
  - Feedback form: https://online.adityauniversty.in/#feedback
- **maya-site:**
  - Hackathon registration: https://maya.adityauniversty.in/#hackathon
  - Feedback & Contact: https://maya.adityauniversty.in/#feedback
- **aura-site:** https://aura.adityauniversty.in/#demo-workspace *(safe prompt sandbox, feedback, support & alerts)*
- **codeforge-site:** https://codeforge.adityauniversty.in *(click `REGISTER FREE` or `HELP DESK`)*
- **ignitecoder-site:** https://ignitecoder.adityauniversty.in *(3-step registration form)*
- **sabl-site:** https://sabl.adityauniversty.in/#proposals *(event proposal & feedback forms)*
- **aic-site:** https://aic.adityauniversty.in/#submit *(AI agent submission & `#mentor` desk)*
- **digitalservices-site:** https://digitalservices.adityauniversty.in/#request-form *(service request, feedback & alerts)*
- **360feedback-site:** https://360feedback.adityauniversty.in
- **curriculumportal-site:** https://curriculumportal.adityauniversty.in
- **myhub-site:** https://myhub.adityauniversty.in
- **payments-site:** https://payments.adityauniversty.in
- **blooddonation-site:** https://blooddonation.adityauniversty.in
- **careers-site:** https://careers.adityauniversty.in *(job catalog & application form)*
- **apps-site:** https://apps.adityauniversty.in *(app directory & account deletion request form)*
- **events-site:** https://events.adityauniversty.in *(event catalog & save logs)*
- **hackathon-site:** https://hackathon.adityauniversty.in *(5-step registration, help desk, feedback & newsletter; zero-credential demo login)*
- **dottverify-site:** https://dottverify.adityauniversty.in *(certificate verification lookup & logs)*

### Input Fields Only — Not Connected to DB Yet (3 sites)
- **erp-site:** https://erp.adityauniversty.in
- **global-site:** https://global.adityauniversty.in
- **upskill-site:** https://upskill.adityauniversty.in

## Project Details

### Core Institutional & Admissions Portals
- **main-site** ✅: Main institutional site (Navy Blue + Saffron theme)
- **apply-site** ✅: Admissions portal with multi-step form
- **online-site** ✅: Online programs with counseling form
- **global-site** ❌: International programs portal

### Student Platforms, Coding & Learning Hubs
- **erp-site** ❌: Campus ERP with dashboard
- **maya-site** ✅: Student development platform (8 tracks)
- **aura-site** ✅: AI assistant login (zero-credential demo + safe sandbox)
- **codeforge-site** ✅: Hackathon platform (HackWithAditya 2026)
- **ignitecoder-site** ✅: 3-step coding registration
- **driveready-site** ❌: Placement readiness dashboard
- **skillup-site** ❌: Skill training portal
- **upskill-site** ❌: Upskilling LMS platform
- **internship-site** ❌: Internship management

### Campus Governance, Operations & Services
- **sabl-site** ✅: College event management (CEM Portal)
- **360feedback-site** ✅: 360-degree leadership feedback
- **curriculumportal-site** ✅: Academic curriculum portal
- **mycampus-site** ❌: Unified campus dashboard
- **myhub-site**: Student service hub
- **payments-site** ✅: Fee payment gateway
- **blooddonation-site** ✅: Blood donation portal (Red theme)
- **aic-site** ✅: AI Agent Challenge portal (`aic.adityauniversty.in`)
- **digitalservices-site** ✅: Digital Services portal (`digitalservices.adityauniversty.in`)
- **itsupport-site** ❌: IT Support portal (`itsupport.adityauniversty.in`)
- **careers-site** ✅: Careers portal
- **apps-site** ✅: Campus apps directory portal
- **events-site** ✅: University events portal
- **hackathon-site** ✅: Hackathon portal
- **dottverify-site** ✅: DoTT Verify portal (`dottverify.adityauniversty.in`)

---

## AITAM Tekkali College (`aitamtekkali.site`)

All AITAM Tekkali clones live inside the [`aitam/`](aitam/) folder. DNS configured on GoDaddy for public website subdomains (excluding infra hosts `cpanel`, `mail`, `webdisk`, `blogbackend`). Sites deployed on Vercel (`ramya-71e0` team).

| Project (Folder: `aitam/`) | Demo URL (`aitamtekkali.site`) | Official URL (`adityatekkali.edu.in`) | Status |
|----------------------------|--------------------------------|---------------------------------------|--------|
| aitam/aitam-main-site ✅ | https://aitamtekkali.site | https://www.adityatekkali.edu.in | Live ✅ (Supabase + Forms) |
| aitam/aitam-agkc-site ✅ | https://agkc.aitamtekkali.site | https://agkc.adityatekkali.edu.in | Live ✅ (Supabase + Forms) |
| aitam/aitam-aicteidealab-site ✅ | https://aicteidealab.aitamtekkali.site | https://aicteidealab.adityatekkali.edu.in | Live ✅ (Forms + Demo Login; run `supabase/schema.sql`) |
| aitam/aitam-alumni-site ✅ | https://alumni.aitamtekkali.site | https://alumni.adityatekkali.edu.in | Live ✅ (Forms + Demo Login; run `supabase/schema.sql`) |
| aitam-avishkaar2024-site ❌ | https://avishkaar2024.aitamtekkali.site | https://avishkaar2024.adityatekkali.edu.in | Skipped ❌ |
| aitam/aitam-blog-site ✅ | https://blog.aitamtekkali.site | https://blog.adityatekkali.edu.in | Live ✅ (Forms + Demo Login; run `supabase/schema.sql`) |
| aitam/aitam-classroom-site ✅ | https://classroom.aitamtekkali.site | https://classroom.adityatekkali.edu.in | Live ✅ (Forms + Demo Login; run `supabase/schema.sql`) |
| aitam/aitam-exams-site ✅ | https://exams.aitamtekkali.site | https://exams.adityatekkali.edu.in | Live ✅ (Forms + Demo Lookup; run `supabase/schema.sql`) |
| aitam-library-site ✅ | https://library.aitamtekkali.site | https://library.adityatekkali.edu.in | DNS Ready ✅ |
| aitam/aitam-naac-site ✅ | https://naac.aitamtekkali.site | https://naac.adityatekkali.edu.in | Live ✅ (Forms + Demo Login; run `supabase/schema.sql`) |
| aitam/aitam-roborace-site ✅ | https://roborace.aitamtekkali.site | https://roborace.adityatekkali.edu.in | Live ✅ (Supabase + Forms) |
| aitam-vcskattamuri-site ❌ | https://vcskattamuri.aitamtekkali.site | https://vcskattamuri.adityatekkali.edu.in | Skipped ❌ |
| aitam/aitam-technovision-site ✅ | https://techno.vision.aitamtekkali.site | https://techno.vision.adityatekkali.edu.in | Live ✅ (Supabase + Forms) |

## Local Development

Each project can be run independently:

```bash
cd <project-name>
npm install
npm run dev
```

## Tech Stack
- React + Vite
- CSS (Vanilla)
- Supabase (PostgreSQL + Storage)
