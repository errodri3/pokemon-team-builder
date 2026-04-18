import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://huhtjckcoptxsmprbbpo.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh1aHRqY2tjb3B0eHNtcHJiYnBvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY0NzQ5NzEsImV4cCI6MjA5MjA1MDk3MX0.d4yXV2v1PlL-xtM-81m4mtqlun53ZxKOukm2cGgRRWY'

export const supabase = createClient(supabaseUrl, supabaseKey)