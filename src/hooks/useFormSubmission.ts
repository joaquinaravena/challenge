import { useState } from "react";

interface UseFormSubmissionReturn {
  isSubmitting: boolean;
  error: string | null;
  submitForm: <T>(submitFn: () => Promise<T>) => Promise<T | undefined>;
  clearError: () => void;
}

export const useFormSubmission = (): UseFormSubmissionReturn => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submitForm = async <T>(
    submitFn: () => Promise<T>
  ): Promise<T | undefined> => {
    setIsSubmitting(true);
    setError(null);

    try {
      const result = await submitFn();
      return result;
    } catch (err) {
      let errorMessage = "An error occurred";

      if (err instanceof Error) {
        // Handle specific error types
        if (err.message.includes("Body exceeded 1 MB limit")) {
          errorMessage =
            "Image file is too large. Please use an image smaller than 5MB.";
        } else if (err.message.includes("413")) {
          errorMessage =
            "Image file is too large. Please use an image smaller than 5MB.";
        } else {
          errorMessage = err.message;
        }
      }

      setError(errorMessage);
      throw err;
    } finally {
      setIsSubmitting(false);
    }
  };

  const clearError = () => setError(null);

  return {
    isSubmitting,
    error,
    submitForm,
    clearError,
  };
};
