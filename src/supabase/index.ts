// Export the main Supabase client
export { supabase, createServerSupabaseClient } from './client/supabase'

// Export types
export type { Database, Tables, Inserts, Updates } from './types/database.types'

// Export authentication utilities
export { auth } from './auth/auth'
export type { AuthResponse } from './auth/auth'

// Export database operations
export { db } from './db/queries'

// Export storage utilities
export { storage } from './storage/storage'
