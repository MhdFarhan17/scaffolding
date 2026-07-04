-- Create products table (if it doesn't exist)
CREATE TABLE IF NOT EXISTS public.products (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name varchar NOT NULL,
  description text,
  price_per_day numeric NOT NULL,
  image_url varchar,
  category varchar NOT NULL,
  available boolean DEFAULT true,
  stock integer DEFAULT 0,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Create orders table
CREATE TABLE public.orders (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  order_number varchar NOT NULL UNIQUE,
  customer_name varchar NOT NULL,
  company_name varchar,
  phone varchar NOT NULL,
  address text NOT NULL,
  start_date date NOT NULL,
  rental_duration_days integer NOT NULL,
  total_price numeric NOT NULL,
  notes text,
  status varchar DEFAULT 'Pending' NOT NULL,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Create order_items table
CREATE TABLE public.order_items (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  order_id uuid REFERENCES public.orders(id) ON DELETE CASCADE NOT NULL,
  product_id uuid REFERENCES public.products(id) ON DELETE RESTRICT NOT NULL,
  product_name varchar NOT NULL,
  quantity integer NOT NULL,
  price_per_day numeric NOT NULL,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable Row Level Security (RLS) policies
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public inserts on orders" ON public.orders FOR INSERT TO public WITH CHECK (true);
CREATE POLICY "Allow public read on orders" ON public.orders FOR SELECT TO public USING (true);
CREATE POLICY "Allow public update on orders" ON public.orders FOR UPDATE TO public USING (true);
CREATE POLICY "Allow public inserts on order_items" ON public.order_items FOR INSERT TO public WITH CHECK (true);
CREATE POLICY "Allow public read on order_items" ON public.order_items FOR SELECT TO public USING (true);
