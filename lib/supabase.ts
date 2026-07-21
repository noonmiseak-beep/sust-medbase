import { createClient, type SupabaseClient } from '@supabase/supabase-js'

// Read Supabase configuration from environment variables.
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!supabaseUrl) {
  throw new Error('Missing environment variable: NEXT_PUBLIC_SUPABASE_URL')
}

if (!supabaseAnonKey) {
  throw new Error('Missing environment variable: NEXT_PUBLIC_SUPABASE_ANON_KEY')
}

const globalForSupabase = globalThis as typeof globalThis & {
  supabase?: SupabaseClient
}

// Create a single reusable Supabase client for the entire application.
export const supabase = globalForSupabase.supabase ?? createClient(supabaseUrl, supabaseAnonKey)

if (!globalForSupabase.supabase) {
  globalForSupabase.supabase = supabase
}

export default supabase
