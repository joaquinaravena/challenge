import { User } from "./user";

export interface Comment {
  id: number;
  post_id: number;
  content: string;
  image_url?: string | null;
  created_at: string;
  user: User;
}
