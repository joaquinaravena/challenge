import { User } from "./user";

export interface Comment {
  id: string;
  post_id: string;
  content: string;
  image_url?: string | null;
  created_at: string;
  user: User;
}
