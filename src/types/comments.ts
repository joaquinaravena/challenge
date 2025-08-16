export interface Comment {
  id: string;
  user_id: string;
  post_id: string;
  content: string;
  image_url: string | null;
  created_at: string;
  updated_at?: string;
  deleted_at?: string;
}
