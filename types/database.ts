export type Database = {
  public: {
    Tables: {
      categories: {
        Row: {
          id: string;
          name: string;
          slug: string;
          display_order: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          display_order?: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          slug?: string;
          display_order?: number;
          created_at?: string;
        };
      };
      products: {
        Row: {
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
        Insert: {
          id?: string;
          category_id?: string | null;
          name: string;
          description?: string | null;
          base_price: number;
          serving_size?: string | null;
          lead_time_days?: number;
          is_active?: boolean;
          display_order?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          category_id?: string | null;
          name?: string;
          description?: string | null;
          base_price?: number;
          serving_size?: string | null;
          lead_time_days?: number;
          is_active?: boolean;
          display_order?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
      product_images: {
        Row: {
          id: string;
          product_id: string;
          url: string;
          alt_text: string | null;
          is_cover: boolean;
          display_order: number;
        };
        Insert: {
          id?: string;
          product_id: string;
          url: string;
          alt_text?: string | null;
          is_cover?: boolean;
          display_order?: number;
        };
        Update: {
          id?: string;
          product_id?: string;
          url?: string;
          alt_text?: string | null;
          is_cover?: boolean;
          display_order?: number;
        };
      };
      product_options: {
        Row: {
          id: string;
          product_id: string;
          name: string;
          type: "single" | "multiple";
          required: boolean;
          display_order: number;
        };
        Insert: {
          id?: string;
          product_id: string;
          name: string;
          type: "single" | "multiple";
          required?: boolean;
          display_order?: number;
        };
        Update: {
          id?: string;
          product_id?: string;
          name?: string;
          type?: "single" | "multiple";
          required?: boolean;
          display_order?: number;
        };
      };
      product_option_values: {
        Row: {
          id: string;
          option_id: string;
          label: string;
          price_adjustment: number;
          display_order: number;
        };
        Insert: {
          id?: string;
          option_id: string;
          label: string;
          price_adjustment?: number;
          display_order?: number;
        };
        Update: {
          id?: string;
          option_id?: string;
          label?: string;
          price_adjustment?: number;
          display_order?: number;
        };
      };
      admin_profiles: {
        Row: {
          user_id: string;
          full_name: string | null;
          role: string;
          created_at: string;
        };
        Insert: {
          user_id: string;
          full_name?: string | null;
          role?: string;
          created_at?: string;
        };
        Update: {
          user_id?: string;
          full_name?: string | null;
          role?: string;
          created_at?: string;
        };
      };
      site_settings: {
        Row: {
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
        Insert: {
          id?: number;
          whatsapp_number?: string;
          default_lead_time_days?: number;
          primary_color?: string;
          secondary_color?: string;
          accent_color?: string;
          hero_title?: string;
          hero_subtitle?: string;
          updated_at?: string;
        };
        Update: {
          id?: number;
          whatsapp_number?: string;
          default_lead_time_days?: number;
          primary_color?: string;
          secondary_color?: string;
          accent_color?: string;
          hero_title?: string;
          hero_subtitle?: string;
          updated_at?: string;
        };
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};