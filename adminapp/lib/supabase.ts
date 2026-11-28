import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://bsgfizabbjcxewpwjbky.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'sb_publishable_QFllaHXWrjQKFBZ7_VrYfg_WWcm_Ah0';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface AdminProduct {
  id: string;
  slug: string;
  name: string;
  subname?: string;
  category: 'besi' | 'semen' | 'pasir' | 'atap' | 'finishing' | 'jasa';
  unit: string;
  price_retail: number;
  price_wholesale: number;
  min_wholesale_qty: number;
  wholesale_label?: string;
  badge?: string;
  cert?: string;
  icon?: string;
  image_url: string;
  fallback_img?: string;
  description?: string;
  stock_status: 'ready' | 'low' | 'out_of_stock';
  is_service: boolean;
  is_active: boolean;
  sort_order?: number;
  updated_at?: string;
}

export interface AdminOrder {
  id: string;
  order_number: string;
  customer_name: string;
  customer_phone: string;
  delivery_location: string;
  shipping_method: 'armada' | 'kargo';
  payment_method: 'cod' | 'va' | 'manual';
  items: Array<{
    product_id: string;
    product_name: string;
    qty: number;
    unit_price: number;
    line_total: number;
  }>;
  subtotal: number;
  discount: number;
  shipping_rate: number;
  tax: number;
  grand_total: number;
  notes?: string;
  rab_file_url?: string;
  status: 'pending' | 'confirmed' | 'shipping' | 'delivered' | 'cancelled';
  created_at: string;
}
