export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  created_at: string;
  updated_at: string;
}

export interface Prayer {
  id: string;
  title: string;
  content: string;
  latin_text: string;
  category_id: string;
  category_name?: string;
  category_slug?: string;
  order_index: number;
  created_at: string;
  updated_at: string;
}

export interface AdminUser {
  id: string;
  username: string;
  password_hash: string;
  created_at: string;
}
