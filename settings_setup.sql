-- Create settings table
CREATE TABLE IF NOT EXISTS public.settings (
  id integer PRIMARY KEY DEFAULT 1,
  company_name varchar NOT NULL,
  whatsapp_number varchar NOT NULL,
  email varchar NOT NULL,
  address text NOT NULL,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Ensure only one row exists (id = 1)
ALTER TABLE public.settings ADD CONSTRAINT settings_id_check CHECK (id = 1);

-- Insert default data
INSERT INTO public.settings (id, company_name, whatsapp_number, email, address)
VALUES (
  1, 
  'ScaffoldPro (CV. Scaffolding Makmur Djaya)', 
  '6281211900924', 
  'admin@scaffoldpro.com', 
  'Jl. Juanda 1B No.43C, Samarinda, Kalimantan Timur'
)
ON CONFLICT (id) DO NOTHING;

-- Enable RLS
ALTER TABLE public.settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public read on settings" ON public.settings FOR SELECT TO public USING (true);
CREATE POLICY "Allow public update on settings" ON public.settings FOR UPDATE TO public USING (true);
