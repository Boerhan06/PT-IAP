import os
import re
import json
import psycopg2
from psycopg2.extras import execute_values

DATABASE_URL = "postgres://postgres.bsgfizabbjcxewpwjbky:database45ashaks@aws-0-ap-northeast-1.pooler.supabase.com:5432/postgres"

DDL_SQL = """
-- 1. Table: products
CREATE TABLE IF NOT EXISTS public.products (
  id VARCHAR(100) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  subname VARCHAR(255),
  category VARCHAR(50) NOT NULL,
  unit VARCHAR(50) NOT NULL,
  price_retail NUMERIC(15, 2) NOT NULL,
  price_wholesale NUMERIC(15, 2) NOT NULL,
  min_wholesale_qty INTEGER DEFAULT 1,
  b2b_label VARCHAR(255),
  badge VARCHAR(100),
  cert VARCHAR(100),
  icon VARCHAR(50),
  image TEXT,
  fallback_img TEXT,
  description TEXT,
  is_service BOOLEAN DEFAULT false,
  stock_status VARCHAR(50) DEFAULT 'ready',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Index for speedy queries
CREATE INDEX IF NOT EXISTS idx_products_category ON public.products(category);
CREATE INDEX IF NOT EXISTS idx_products_active ON public.products(is_active);

-- 2. Table: orders
CREATE TABLE IF NOT EXISTS public.orders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  order_number VARCHAR(50) UNIQUE NOT NULL,
  customer_name VARCHAR(255) NOT NULL,
  customer_phone VARCHAR(50) NOT NULL,
  delivery_location TEXT NOT NULL,
  items JSONB NOT NULL,
  subtotal NUMERIC(15, 2) NOT NULL,
  discount NUMERIC(15, 2) DEFAULT 0,
  shipping_rate NUMERIC(15, 2) DEFAULT 0,
  grand_total NUMERIC(15, 2) NOT NULL,
  payment_method VARCHAR(50) DEFAULT 'cod',
  shipping_method VARCHAR(50) DEFAULT 'armada_iap',
  status VARCHAR(50) DEFAULT 'pending',
  notes TEXT,
  rab_file_url TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_orders_status ON public.orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_created ON public.orders(created_at DESC);

-- Enable RLS
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if any to avoid errors
DROP POLICY IF EXISTS "Public read active products" ON public.products;
DROP POLICY IF EXISTS "Allow all for authenticated users" ON public.products;
DROP POLICY IF EXISTS "Allow anon read products" ON public.products;
DROP POLICY IF EXISTS "Allow anon create orders" ON public.orders;
DROP POLICY IF EXISTS "Allow all for authenticated orders" ON public.orders;

-- Products RLS: Anyone can read active products (for public storefront)
CREATE POLICY "Allow anon read products" ON public.products
  FOR SELECT TO anon, authenticated
  USING (is_active = true);

-- Products RLS: Service role / authenticated admin can manage products
CREATE POLICY "Allow all for authenticated users" ON public.products
  FOR ALL TO service_role, authenticated
  USING (true)
  WITH CHECK (true);

-- Orders RLS: Anyone can create an order
CREATE POLICY "Allow anon create orders" ON public.orders
  FOR INSERT TO anon, authenticated
  WITH CHECK (true);

-- Orders RLS: Service role / authenticated admin can view & update orders
CREATE POLICY "Allow all for authenticated orders" ON public.orders
  FOR ALL TO service_role, authenticated
  USING (true)
  WITH CHECK (true);
"""

def parse_products_from_ts(ts_path):
    with open(ts_path, 'r', encoding='utf-8') as f:
        content = f.read()

    # Find the CATALOG_PRODUCTS block
    start_match = re.search(r'export const CATALOG_PRODUCTS: Product\[\] = \[', content)
    if not start_match:
        raise ValueError("CATALOG_PRODUCTS not found in file")

    start_idx = start_match.end()
    # Find matching closing bracket
    bracket_count = 1
    end_idx = start_idx
    for i in range(start_idx, len(content)):
        if content[i] == '[':
            bracket_count += 1
        elif content[i] == ']':
            bracket_count -= 1
            if bracket_count == 0:
                end_idx = i
                break

    array_content = content[start_idx:end_idx]
    
    # Parse individual object blocks { ... }
    product_blocks = []
    obj_count = 0
    obj_start = -1
    for i, char in enumerate(array_content):
        if char == '{':
            if obj_count == 0:
                obj_start = i
            obj_count += 1
        elif char == '}':
            obj_count -= 1
            if obj_count == 0 and obj_start != -1:
                product_blocks.append(array_content[obj_start:i+1])
                obj_start = -1

    products = []
    for block in product_blocks:
        def get_val(key, default='', is_num=False, is_bool=False):
            if is_num:
                m = re.search(rf'{key}:\s*([0-9.]+)', block)
                return float(m.group(1)) if m else (0 if default == '' else default)
            elif is_bool:
                m = re.search(rf'{key}:\s*(true|false)', block)
                return (m.group(1) == 'true') if m else default
            else:
                m = re.search(rf"{key}:\s*['\"]([^'\"]*)['\"]", block)
                if not m:
                    m = re.search(rf"{key}:\s*`([^`]*)`", block)
                return m.group(1) if m else default

        p = {
            'id': get_val('id'),
            'name': get_val('name'),
            'subname': get_val('subname'),
            'category': get_val('category'),
            'unit': get_val('unit'),
            'price_retail': get_val('priceRetail', 0, is_num=True),
            'price_wholesale': get_val('priceB2B', 0, is_num=True),
            'min_wholesale_qty': int(get_val('moqB2B', 1, is_num=True)),
            'b2b_label': get_val('b2bLabel'),
            'badge': get_val('badge'),
            'cert': get_val('cert'),
            'icon': get_val('icon'),
            'image': get_val('image'),
            'fallback_img': get_val('fallbackImg'),
            'description': get_val('description'),
            'is_service': get_val('isService', False, is_bool=True),
            'stock_status': 'ready',
            'is_active': True
        }
        if p['id'] and p['name']:
            products.append(p)

    return products

def main():
    print("Connecting to Supabase PostgreSQL...")
    conn = psycopg2.connect(DATABASE_URL)
    conn.autocommit = True
    cursor = conn.cursor()

    print("Executing DDL schemas (products & orders)...")
    cursor.execute(DDL_SQL)
    print("✓ Schema initialized successfully.")

    ts_path = os.path.join(os.path.dirname(__file__), '..', 'nextapp', 'lib', 'products.ts')
    products = parse_products_from_ts(ts_path)
    print(f"Parsed {len(products)} products from products.ts")

    upsert_sql = """
    INSERT INTO public.products (
        id, name, subname, category, unit, 
        price_retail, price_wholesale, min_wholesale_qty, 
        b2b_label, badge, cert, icon, image, fallback_img, 
        description, is_service, stock_status, is_active, updated_at
    ) VALUES %s
    ON CONFLICT (id) DO UPDATE SET
        name = EXCLUDED.name,
        subname = EXCLUDED.subname,
        category = EXCLUDED.category,
        unit = EXCLUDED.unit,
        price_retail = EXCLUDED.price_retail,
        price_wholesale = EXCLUDED.price_wholesale,
        min_wholesale_qty = EXCLUDED.min_wholesale_qty,
        b2b_label = EXCLUDED.b2b_label,
        badge = EXCLUDED.badge,
        cert = EXCLUDED.cert,
        icon = EXCLUDED.icon,
        image = EXCLUDED.image,
        fallback_img = EXCLUDED.fallback_img,
        description = EXCLUDED.description,
        is_service = EXCLUDED.is_service,
        updated_at = now();
    """

    values = [
        (
            p['id'], p['name'], p['subname'], p['category'], p['unit'],
            p['price_retail'], p['price_wholesale'], p['min_wholesale_qty'],
            p['b2b_label'], p['badge'], p['cert'], p['icon'], p['image'], p['fallback_img'],
            p['description'], p['is_service'], p['stock_status'], p['is_active']
        )
        for p in products
    ]

    execute_values(cursor, upsert_sql, values)
    print(f"✓ Successfully upserted {len(products)} products into Supabase!")

    # Verify count
    cursor.execute("SELECT count(*) FROM public.products;")
    count = cursor.fetchone()[0]
    print(f"✓ Total products in Supabase: {count}")

    cursor.close()
    conn.close()

if __name__ == '__main__':
    main()
