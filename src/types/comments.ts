export interface Comment {
  id: string;
  post_id: string;
  content: string;
  image_url: string | null;
  created_at: string;
  updated_at?: string;
  user: {
    id: string;
    full_name?: string;
    email?: string;
    avatar_url?: string;
  };
}
