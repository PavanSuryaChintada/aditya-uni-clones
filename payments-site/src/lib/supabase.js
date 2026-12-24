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
  },
})
