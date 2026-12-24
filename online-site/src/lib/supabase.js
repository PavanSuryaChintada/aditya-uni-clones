import { createClient } from '@supabase/supabase-js'

// Public anon/publishable client protected by PostgreSQL RLS policies.
// Never place DB passwords, connection strings, or access tokens in frontend code.
const SUPABASE_URL =
  import.meta.env.VITE_SUPABASE_URL || 'https://anjxmbyuylvrkncgtuyl.supabase.co'
const SUPABASE_KEY =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  'sb_publishable_Y8cX0M-o0XQYYAZxmlPYJw_rNdj4G9U'

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
})

export const ONLINE_BUCKET = 'online-uploads'

export async function uploadOnlineFile(file, folder = 'resumes') {
  if (!file) return { url: null, name: null, size: null }
  const maxBytes = 5 * 1024 * 1024
  if (file.size > maxBytes) {
    throw new Error('File must be smaller than 5 MB.')
  }
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_')
  const filePath = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}-${safeName}`

  const { error } = await supabase.storage
    .from(ONLINE_BUCKET)
    .upload(filePath, file, {
      cacheControl: '3600',
      upsert: false,
    })

  if (error) {
    throw new Error(error.message || 'Upload failed. Allowed: PDF, DOC, DOCX, JPG, PNG, WebP.')
  }

  const { data } = supabase.storage.from(ONLINE_BUCKET).getPublicUrl(filePath)
  return {
    url: data.publicUrl,
    name: file.name,
    size: file.size,
  }
}

export function getOrCreateOnlineChatSessionKey() {
  const storageKey = 'au_online_chat_session'
  let key = ''
  try {
    key = window.localStorage.getItem(storageKey) || ''
  } catch {
    // ignore storage restrictions
  }
  if (!key) {
    key = `au-emba-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`
    try {
      window.localStorage.setItem(storageKey, key)
    } catch {
      // ignore storage restrictions
    }
  }
  return key
}

export function generateBrochureDownload(lead = {}) {
  const content = [
    '================================================================',
    '  ADITYA UNIVERSITY — EXECUTIVE MBA FOR WORKING PROFESSIONALS',
    '================================================================',
    '',
    '  Weekend Online MBA + AI Certification | Limited Seats',
    '  Helpline / WhatsApp: +91 8796238941',
    '  Website: https://online.adityauniversity.in',
    '',
    '  ACCREDITATIONS & RECOGNITIONS:',
    '  - NAAC A++ Grade Accredited',
    '  - NIRF Rank Band 151-200',
    '  - NBA Tier 1 Accredited',
    '  - Times Higher Education Impact Rank',
    '  - QS I-GAUGE Diamond Rating',
    '  - AACSB Business Education Alliance Member',
    '  - AIMA & CII Member Institution',
    '',
    '  PROGRAM HIGHLIGHTS:',
    '  - Duration: 2 Years (4 Semesters)',
    '  - Format: 100% Online · Weekend Live Classes (Sat & Sun)',
    '  - AI Credential: Integrated AI Certification (SUNY Pathway)',
    '  - Industry Exposure: Big 4 Case Studies (Deloitte, PwC, EY, KPMG)',
    '  - Total Fee: INR 3,50,000 | No-Cost EMI from INR 9,999/month',
    '',
    `  PERSONALIZED FOR: ${lead.full_name || 'Prospective Learner'}`,
    `  SELECTED TRACK  : ${lead.specialization || 'Executive MBA'}`,
    `  EMAIL           : ${lead.email || '-'}`,
    `  MOBILE          : ${lead.mobile || '-'}`,
    `  REFERENCE ID    : ${lead.lead_ref || 'OMB-BROCHURE'}`,
    '',
    '  Our Senior Academic Counselor will reach out shortly.',
    '================================================================',
  ].join('\n')

  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `Aditya-University-Executive-MBA-Brochure.txt`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
