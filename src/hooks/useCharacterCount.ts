import { useMemo } from "react";
import { VALIDATION } from "@/constants";

interface UseCharacterCountReturn {
  characterCount: number;
  isOverLimit: boolean;
  remainingCharacters: number;
  characterInfo: string;
}

export const useCharacterCount = (
  content: string,
  maxLength: number = VALIDATION.MAX_POST_LENGTH
): UseCharacterCountReturn => {
  const characterCount = content.length;
  const isOverLimit = characterCount > maxLength;
  const remainingCharacters = Math.max(0, maxLength - characterCount);

  const characterInfo = useMemo(() => {
    if (isOverLimit) {
      return `Character limit exceeded (${characterCount}/${maxLength})`;
    }
    return `${characterCount}/${maxLength} characters`;
  }, [characterCount, maxLength, isOverLimit]);

  return {
    characterCount,
    isOverLimit,
    remainingCharacters,
    characterInfo,
  };
};
