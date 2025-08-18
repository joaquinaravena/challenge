export const VALIDATION = {
  // Post validation
  MAX_POST_LENGTH: 1000,
  MIN_POST_LENGTH: 1,

  // Comment validation
  MAX_COMMENT_LENGTH: 500,
  MIN_COMMENT_LENGTH: 1,

  // Image validation
  SUPPORTED_IMAGE_TYPES: [
    "image/jpeg",
    "image/png",
    "image/gif",
    "image/webp",
  ] as const,
  MAX_IMAGE_SIZE: 10 * 1024 * 1024, // 10MB
  MAX_IMAGE_DIMENSIONS: {
    width: 4000,
    height: 4000,
  },

  // User validation
  MIN_USERNAME_LENGTH: 2,
  MAX_USERNAME_LENGTH: 50,

  // Rate limiting
  MAX_POSTS_PER_HOUR: 10,
  MAX_COMMENTS_PER_HOUR: 50,
} as const;

export const ERROR_MESSAGES = {
  POST: {
    TOO_LONG: `Post content cannot exceed ${VALIDATION.MAX_POST_LENGTH} characters`,
    TOO_SHORT: "Post content is required",
    RATE_LIMIT: "You can only create 10 posts per hour",
  },
  COMMENT: {
    TOO_LONG: `Comment cannot exceed ${VALIDATION.MAX_COMMENT_LENGTH} characters`,
    TOO_SHORT: "Comment content is required",
    RATE_LIMIT: "You can only create 50 comments per hour",
  },
  IMAGE: {
    INVALID_TYPE: "Only JPEG, PNG, GIF, and WebP images are supported",
    TOO_LARGE: "Image size cannot exceed 5MB",
    DIMENSIONS_TOO_LARGE: "Image dimensions cannot exceed 4000x4000 pixels",
  },
  AUTH: {
    UNAUTHORIZED: "You must be logged in to perform this action",
    INVALID_TOKEN: "Your session has expired. Please log in again",
  },
} as const;

export const SUCCESS_MESSAGES = {
  POST: {
    CREATED: "Post created successfully!",
    UPDATED: "Post updated successfully!",
    DELETED: "Post deleted successfully!",
  },
  COMMENT: {
    CREATED: "Comment added successfully!",
    UPDATED: "Comment updated successfully!",
    DELETED: "Comment deleted successfully!",
  },
  PROFILE: {
    UPDATED: "Profile updated successfully!",
  },
} as const;
