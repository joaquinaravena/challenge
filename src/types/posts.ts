import { User } from "./user";

export interface Post {
  id: number;
  user_id: string;
  content: string;
  image_url: string | null;
  created_at: string;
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
  user: User;
}
