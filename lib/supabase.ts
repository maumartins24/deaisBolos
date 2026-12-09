import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Tipos úteis (alinhados ao schema do planejamento)
export type Category = {
  id: string;
  name: string;
  slug: string;
  display_order: number;
  created_at: string;
};

export type Product = {
  id: string;
  category_id: string | null;
  name: string;
  description: string | null;
  base_price: number;
  serving_size: string | null;
  lead_time_days: number;
  is_active: boolean;
  display_order: number;
  created_at: string;
  updated_at: string;
};

export type ProductImage = {
  id: string;
  product_id: string;
  url: string;
  alt_text: string | null;
  is_cover: boolean;
  display_order: number;
};

export type ProductOption = {
  id: string;
  product_id: string;
  name: string;
  type: "single" | "multiple";
  required: boolean;
  display_order: number;
};

export type ProductOptionValue = {
  id: string;
  option_id: string;
  label: string;
  price_adjustment: number;
  display_order: number;
};

export type SiteSettings = {
  id: number;
  whatsapp_number: string;
  default_lead_time_days: number;
  primary_color: string;
  secondary_color: string;
  accent_color: string;
  hero_title: string;
  hero_subtitle: string;
  updated_at: string;
};