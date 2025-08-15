'use server'

import { revalidatePath } from 'next/cache'

export interface UploadResult {
  success: boolean
  url?: string
  error?: string
}

/**
 * Mocked image upload function
 * In production, this would upload to Supabase Storage
 */
export async function uploadImage(file: File): Promise<UploadResult> {
  try {
    // Simulate upload delay
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Mock successful upload with a fake URL
    const mockUrl = `https://images.unsplash.com/mock-${Date.now()}-${file.name}`
    
    // Revalidate the posts page to show the new image
    revalidatePath('/posts')
    
    return {
      success: true,
      url: mockUrl
    }
  } catch (error) {
    console.error('Upload error:', error)
    return {
      success: false,
      error: 'Failed to upload image'
    }
  }
}

/**
 * Mocked function to delete an uploaded image
 * In production, this would remove from Supabase Storage
 */
export async function deleteImage(imageUrl: string): Promise<UploadResult> {
  try {
    // Simulate deletion delay
    await new Promise(resolve => setTimeout(resolve, 500))
    
    // Revalidate the posts page
    revalidatePath('/posts')
    
    return {
      success: true
    }
  } catch (error) {
    console.error('Delete error:', error)
    return {
      success: false,
      error: 'Failed to delete image'
    }
  }
}
