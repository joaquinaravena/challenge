import { supabase } from '../client/supabase'
import type { SupabaseError } from '../types/database.types'

export const storage = {
  // Upload a file to a specific bucket
  async uploadFile(
    bucket: string,
    path: string,
    file: File
  ) {
    if (!supabase) {
      return { data: null, error: { message: 'Supabase client not initialized', status: 500 } as SupabaseError }
    }
    const { data, error } = await supabase.storage
      .from(bucket)
      .upload(path, file)
    
    return { data, error }
  },

  // Download a file from storage
  async downloadFile(bucket: string, path: string) {
    if (!supabase) {
      return { data: null, error: { message: 'Supabase client not initialized', status: 500 } as SupabaseError }
    }
    const { data, error } = await supabase.storage
      .from(bucket)
      .download(path)
    
    return { data, error }
  },

  // Get a public URL for a file
  getPublicUrl(bucket: string, path: string) {
    if (!supabase) {
      return null
    }
    const { data } = supabase.storage
      .from(bucket)
      .getPublicUrl(path)
    
    return data.publicUrl
  },

  // List files in a bucket/folder
  async listFiles(bucket: string, path?: string) {
    if (!supabase) {
      return { data: null, error: { message: 'Supabase client not initialized', status: 500 } as SupabaseError }
    }
    const { data, error } = await supabase.storage
      .from(bucket)
      .list(path)
    
    return { data, error }
  },

  // Delete a file from storage
  async deleteFile(bucket: string, path: string) {
    if (!supabase) {
      return { error: { message: 'Supabase client not initialized', status: 500 } as SupabaseError }
    }
    const { error } = await supabase.storage
      .from(bucket)
      .remove([path])
    
    return { error }
  },


}
