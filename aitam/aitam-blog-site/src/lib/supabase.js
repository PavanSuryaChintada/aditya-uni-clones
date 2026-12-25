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

export const BLOG_BUCKET = 'blog-uploads'

export async function uploadBlogCover(file) {
  if (!file) return { url: null, name: null }
  if (file.size > 5 * 1024 * 1024) throw new Error('Image must be smaller than 5 MB.')
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_')
  const filePath = `covers/${Date.now()}-${Math.random().toString(36).slice(2, 8)}-${safeName}`
  const { error } = await supabase.storage.from(BLOG_BUCKET).upload(filePath, file, { upsert: false })
  if (error) throw new Error(error.message || 'Upload failed.')
  const { data } = supabase.storage.from(BLOG_BUCKET).getPublicUrl(filePath)
  return { url: data.publicUrl, name: file.name }
}
