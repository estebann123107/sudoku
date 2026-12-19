import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://yswosfucaoqlozajxnqm.supabase.co'
const supabaseAnonKey = 'sb_publishable__KllqzaSsJLbXR6YuGGUYQ_SzPRCG15'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
