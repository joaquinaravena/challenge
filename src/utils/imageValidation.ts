import { VALIDATION, ERROR_MESSAGES } from "@/constants";

export interface ImageValidationResult {
  isValid: boolean;
  error?: string;
}

export const validateImage = (file: File): ImageValidationResult => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  if (!VALIDATION.SUPPORTED_IMAGE_TYPES.includes(file.type as any)) {
    return {
      isValid: false,
      error: ERROR_MESSAGES.IMAGE.INVALID_TYPE,
    };
  }

  if (file.size > VALIDATION.MAX_IMAGE_SIZE) {
    return {
      isValid: false,
      error: ERROR_MESSAGES.IMAGE.TOO_LARGE,
    };
  }

  return { isValid: true };
};

export const validateImageDimensions = (
  width: number,
  height: number
): ImageValidationResult => {
  if (
    width > VALIDATION.MAX_IMAGE_DIMENSIONS.width ||
    height > VALIDATION.MAX_IMAGE_DIMENSIONS.height
  ) {
    return {
      isValid: false,
      error: ERROR_MESSAGES.IMAGE.DIMENSIONS_TOO_LARGE,
    };
  }

  return { isValid: true };
};

export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return "0 Bytes";

  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
};
