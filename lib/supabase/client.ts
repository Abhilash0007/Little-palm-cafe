import { createBrowserClient } from '@supabase/ssr'
import { MissingSupabaseConfigError, getSupabaseEnv } from '@/lib/supabase/env'

let hasWarnedAboutMissingSupabaseConfig = false

function createMissingConfigClient() {
  const missingConfigError = new Error(
    'Supabase credentials are not configured. Authentication features are disabled until NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY are set.',
  )

  return {
    auth: {
      async getUser() {
        return {
          data: { user: null },
          error: missingConfigError,
        }
      },
      async signInWithPassword() {
        return {
          data: { user: null, session: null },
          error: missingConfigError,
        }
      },
      async signUp() {
        return {
          data: { user: null, session: null },
          error: missingConfigError,
        }
      },
      async signOut() {
        return { error: missingConfigError }
      },
    },
  }
}

export function createClient() {
  try {
    const { url, anonKey } = getSupabaseEnv()
    return createBrowserClient(url, anonKey)
  } catch (error) {
    if (error instanceof MissingSupabaseConfigError) {
      if (!hasWarnedAboutMissingSupabaseConfig) {
        console.warn(error.message)
        hasWarnedAboutMissingSupabaseConfig = true
      }

      return createMissingConfigClient()
    }

    throw error
  }
}
