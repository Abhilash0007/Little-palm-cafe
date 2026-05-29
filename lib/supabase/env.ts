export class MissingSupabaseConfigError extends Error {
  constructor(missingVariables: string[]) {
    super(
      `Missing Supabase environment variables: ${missingVariables.join(', ')}. Configure your Supabase project URL and anon key before using Supabase features.`,
    )
    this.name = 'MissingSupabaseConfigError'
  }
}

export function getSupabaseEnv() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? process.env.SUPABASE_URL
  const anonKey =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? process.env.SUPABASE_ANON_KEY

  const missingVariables = [] as string[]

  if (!url) {
    missingVariables.push('NEXT_PUBLIC_SUPABASE_URL or SUPABASE_URL')
  }

  if (!anonKey) {
    missingVariables.push('NEXT_PUBLIC_SUPABASE_ANON_KEY or SUPABASE_ANON_KEY')
  }

  if (missingVariables.length > 0) {
    throw new MissingSupabaseConfigError(missingVariables)
  }

  return {
    url: url!,
    anonKey: anonKey!,
  }
}
