'use server'

import { v4 as uuidv4 } from 'uuid';
import { createServerSupabaseClient } from '@/supabase'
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

export async function uploadImageAction(file: File) {
  const supabase = createServerSupabaseClient();
  const ext = file.name.split(".").pop();
  const fileName = `${uuidv4()}.${ext}`;

  const { error: uploadError } = await supabase.storage
    .from("images")
    .upload(fileName, file, {
      cacheControl: "3600",
      upsert: false,
    });

  if (uploadError) throw new Error(uploadError.message);

  const { data: publicData } = supabase.storage
    .from("images")
    .getPublicUrl(fileName);

  const publicUrl = publicData.publicUrl;

  const { error: insertError } = await supabase
    .from("uploaded_images")
    .insert([
      {
        original_name: file.name,
        url: publicUrl,
      },
    ]);

  if (insertError) throw new Error(insertError.message);

  return publicUrl;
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

export async function deleteImageAction(id: string, fileUrl: string) {
  const supabase = createServerSupabaseClient();
  const filePath = fileUrl.split("/images/")[1];
  if (!filePath) throw new Error("Failed to get file name");

  const { error: deleteError } = await supabase.storage
    .from("images")
    .remove([filePath]);

  if (deleteError) throw new Error(deleteError.message);

  const { error: dbError } = await supabase
    .from("uploaded_images")
    .delete()
    .eq("id", id);

  if (dbError) throw new Error(dbError.message);

  return { success: true };
}
