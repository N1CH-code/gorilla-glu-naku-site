import { createClient, type SupabaseClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || ''

let client: SupabaseClient | null = null
let adminClient: SupabaseClient | null = null

export function getSupabase(): SupabaseClient {
  if (!client) {
    if (!supabaseUrl || !supabaseAnonKey) {
      throw new Error(
        'Supabase environment variables (NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY) are not set'
      )
    }
    client = createClient(supabaseUrl, supabaseAnonKey)
  }
  return client
}

/** Server-side only — uses service_role key, bypasses RLS. Never expose to client. */
export function getAdminSupabase(): SupabaseClient {
  if (!adminClient) {
    if (!supabaseUrl || !supabaseServiceKey) {
      throw new Error(
        'Supabase service_role key (SUPABASE_SERVICE_ROLE_KEY) is not set'
      )
    }
    adminClient = createClient(supabaseUrl, supabaseServiceKey)
  }
  return adminClient
}
