import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey)

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
      },
    })
  : null

export function generateApplicationNo() {
  const num = Math.floor(100000 + Math.random() * 899999)
  return `AU2026-${num}`
}

export function generateOtpCode() {
  return String(Math.floor(100000 + Math.random() * 900000))
}

export async function uploadApplicationDocument(applicationNo, docType, file) {
  if (!supabase) throw new Error('Supabase client is not configured.')
  const ext = file.name.split('.').pop()?.toLowerCase() || 'bin'
  const safeName = `${applicationNo}/${docType}-${Date.now()}.${ext}`

  const { error: uploadError } = await supabase.storage
    .from('application-documents')
    .upload(safeName, file, {
      cacheControl: '3600',
      upsert: true,
    })

  if (uploadError) throw uploadError

  const { data } = supabase.storage
    .from('application-documents')
    .getPublicUrl(safeName)

  return data.publicUrl
}

export function triggerBrochureDownload(programName = 'All Programs') {
  const content = [
    '============================================================',
    '           ADITYA UNIVERSITY - ADMISSIONS BROCHURE 2026',
    '     Accredited: NAAC A++ | NIRF 151-200 | NBA Tier 1',
    '       Times Higher Education Impact Rank | QS I-Gauge Diamond',
    '============================================================',
    '',
    `Selected Program Interest: ${programName}`,
    '',
    'CAMPUS:',
    '  Aditya Nagar, ADB Road, Surampalem - 533437',
    '  Kakinada District, Andhra Pradesh, India',
    '',
    'ADMISSIONS HELPDESK:',
    '  Phone : +91 70950 76664',
    '  Email : info@adityauniversity.in',
    '  Portal: https://apply.adityauniversty.in',
    '',
    'PROGRAMS OFFERED:',
    '  UG         : B.Tech, BBA, BCA, B.Sc, B.Pharm',
    '  PG         : M.Tech, MBA, MCA, M.Sc, M.Pharm',
    '  Integrated : Pharm.D (6 Years)',
    '  Diploma    : Engineering Diplomas (3 Years)',
    '  Doctoral   : Ph.D (Full-Time & Part-Time)',
    '',
    'HIGHLIGHTS:',
    '  - 200+ Acre Green Wi-Fi Enabled Campus',
    '  - Global Collaborations & Industry-Integrated Labs',
    '  - Dedicated Placement & Career Readiness Hub',
    '  - Merit Scholarships up to 100% Tuition Waiver',
    '  - Separate Boys & Girls Hostels with Modern Amenities',
    '',
    'HOW TO APPLY:',
    '  1. Register online with Name, Email, Mobile & Program.',
    '  2. Verify Mobile OTP & Email Address.',
    '  3. Fill Academic, Personal & Family Details.',
    '  4. Upload Required Documents.',
    '  5. Submit Application & Track Offer Status.',
    '============================================================',
  ].join('\n')

  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'Aditya-University-Admissions-Brochure-2026.txt'
  document.body.appendChild(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
}
