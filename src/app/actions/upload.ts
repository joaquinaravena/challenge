"use server";

import { v4 as uuidv4 } from "uuid";
import { createServerSupabaseClient } from "@/supabase";

export interface UploadResult {
  success: boolean;
  url?: string;
  error?: string;
}

export async function uploadImage(file: File): Promise<UploadResult> {
  const supabase = createServerSupabaseClient();
  const ext = file.name.split(".").pop();
  const fileName = `${uuidv4()}.${ext}`;

  const { error: uploadError } = await supabase.storage
    .from("images")
    .upload(fileName, file, {
      cacheControl: "3600",
      upsert: false,
    });

  if (uploadError) {
    return {
      success: false,
      error: uploadError.message,
    };
  }

  const { data: publicData } = supabase.storage
    .from("images")
    .getPublicUrl(fileName);

  const publicUrl = publicData.publicUrl;

  return { success: true, url: publicUrl };
}

export async function deleteImage(fileUrl: string): Promise<UploadResult> {
  const supabase = createServerSupabaseClient();
  const filePath = fileUrl.split("/images/")[1];
  if (!filePath) {
    return {
      success: false,
      error: "Failed to get file name",
    };
  }

  const { error: deleteError } = await supabase.storage
    .from("images")
    .remove([filePath]);

  if (deleteError) {
    return {
      success: false,
      error: deleteError.message,
    };
  }

  return { success: true };
}
