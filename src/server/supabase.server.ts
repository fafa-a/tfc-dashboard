import { createClient } from '@supabase/supabase-js'
console.log('supabase.server.ts')

/**
 * Get Supabase environment variables
 * Throws error if not configured
 */
function getSupabaseEnv() {
  const supabaseUrl = process.env.SUPABASE_URL
  const supabaseAnonKey = process.env.SUPABASE_ANON_KEY

  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error(
      'Missing Supabase environment variables. Please set SUPABASE_URL and SUPABASE_ANON_KEY in your .env file.',
    )
  }

  return { supabaseUrl, supabaseAnonKey }
}

/**
 * Create a Supabase client for server-side operations
 * This client uses the anon key and is suitable for public operations
 */
export function createSupabaseClient() {
  const { supabaseUrl, supabaseAnonKey } = getSupabaseEnv()

  return createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
      autoRefreshToken: true,
      persistSession: false,
    },
  })
}

/**
 * Create a Supabase client with a specific user session
 * Use this for authenticated operations
 */
export function createSupabaseClientWithAuth(accessToken: string) {
  const { supabaseUrl, supabaseAnonKey } = getSupabaseEnv()

  return createClient(supabaseUrl, supabaseAnonKey, {
    global: {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    },
    auth: {
      autoRefreshToken: true,
      persistSession: false,
    },
  })
}

/**
 * Sign in with email and password
 */
export async function signInWithEmail(email: string, password: string) {
  const supabase = createSupabaseClient()

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) {
    throw new Error(`Authentication failed: ${error.message}`)
  }

  return data
}

/**
 * Sign out the current user
 */
export async function signOut(accessToken: string) {
  const supabase = createSupabaseClientWithAuth(accessToken)

  const { error } = await supabase.auth.signOut()

  if (error) {
    throw new Error(`Sign out failed: ${error.message}`)
  }
}

/**
 * Get the current user session
 */
export async function getSession(accessToken: string) {
  const supabase = createSupabaseClientWithAuth(accessToken)

  const { data, error } = await supabase.auth.getUser()

  if (error) {
    throw new Error(`Failed to get session: ${error.message}`)
  }

  return data.user
}

/**
 * Verify if a user is authenticated
 */
export async function verifyAuth(accessToken?: string) {
  if (!accessToken) {
    return { isAuthenticated: false, user: null }
  }

  try {
    const user = await getSession(accessToken)
    return { isAuthenticated: true, user }
  } catch {
    return { isAuthenticated: false, user: null }
  }
}
