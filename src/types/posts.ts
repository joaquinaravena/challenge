export interface Post {
  id: string;
  user_id: string;
  content: string;
  image_url: string | null;
  created_at: string;
  updated_at?: string;
  deleted_at?: string;
}

export interface CreatePostData {
  content: string;
  image_url: string | null;
}

export interface PostFormData {
  user_id: string;
  content: string;
  image: File | null;
}

export interface PostWithUser extends Post {
  user: {
    id: string;
    email?: string;
    user_metadata?: {
      full_name?: string;
      avatar_url?: string;
    };
  };
}
