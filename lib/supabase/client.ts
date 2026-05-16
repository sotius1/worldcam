import { createClient, SupabaseClient } from '@supabase/supabase-js'
import { Database } from './database.types'

function getSupabaseUrl(): string {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  if (!url || url.includes('your-project')) {
    throw new Error('supabaseUrl is required')
  }
  return url
}

function getSupabaseKey(): string {
  return process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
}

export function createServerClient(): SupabaseClient<Database> {
  try {
    return createClient<Database>(getSupabaseUrl(), getSupabaseKey())
  } catch (err) {
    console.warn('Supabase not configured, using mock mode')
    throw err
  }
}

// Browser client (only use in Client Components)
export const supabase = (() => {
  try {
    return createClient<Database>(getSupabaseUrl(), getSupabaseKey())
  } catch {
    return null as any
  }
})()
