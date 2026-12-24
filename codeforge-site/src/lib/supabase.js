import { createClient } from '@supabase/supabase-js'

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

export const CODEFORGE_BUCKET = 'codeforge-uploads'

export async function uploadCodeforgeFile(file, folder = 'pitch-decks') {
  if (!file) return { url: null, name: null, size: null }
  const maxBytes = 5 * 1024 * 1024
  if (file.size > maxBytes) {
    throw new Error('File must be smaller than 5 MB.')
  }
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_')
  const filePath = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}-${safeName}`

  const { error } = await supabase.storage
    .from(CODEFORGE_BUCKET)
    .upload(filePath, file, { cacheControl: '3600', upsert: false })

  if (error) {
    throw new Error(error.message || 'Upload failed. Allowed: PDF, DOC, DOCX, PPTX, JPG, PNG.')
  }

  const { data } = supabase.storage.from(CODEFORGE_BUCKET).getPublicUrl(filePath)
  return { url: data.publicUrl, name: file.name, size: file.size }
}
