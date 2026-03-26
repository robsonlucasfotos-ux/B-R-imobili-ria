-- Enable PostGIS if available (for geographic queries later if needed)
-- CREATE EXTENSION IF NOT EXISTS postgis SCHEMA extensions;

-- Cities Table
CREATE TABLE public.cities (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name text NOT NULL,
  state text NOT NULL,
  slug text NOT NULL UNIQUE,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Neighborhoods Table
CREATE TABLE public.neighborhoods (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  city_id uuid REFERENCES public.cities(id) ON DELETE CASCADE,
  name text NOT NULL,
  slug text NOT NULL UNIQUE,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Properties Table
CREATE TABLE public.properties (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  code text NOT NULL UNIQUE,
  property_type text NOT NULL, -- 'apartment', 'house', 'commercial', 'land', etc.
  purpose text NOT NULL, -- 'sale', 'rent', 'both'
  status text NOT NULL DEFAULT 'active', -- 'active', 'inactive', 'sold', 'rented'
  title text NOT NULL,
  description text,
  
  -- Prices
  sale_price numeric(12,2),
  rent_price numeric(12,2),
  condominium_price numeric(12,2),
  iptu_price numeric(12,2),
  
  -- Characteristics
  area numeric(10,2),
  bedrooms integer DEFAULT 0,
  bathrooms integer DEFAULT 0,
  suites integer DEFAULT 0,
  parking_spots integer DEFAULT 0,
  
  -- Location
  city_id uuid REFERENCES public.cities(id),
  neighborhood_id uuid REFERENCES public.neighborhoods(id),
  address text,
  latitude double precision,
  longitude double precision,
  
  -- Status / Metadata
  is_featured boolean DEFAULT false,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Property Images Table
CREATE TABLE public.property_images (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  property_id uuid REFERENCES public.properties(id) ON DELETE CASCADE,
  url text NOT NULL,
  is_cover boolean DEFAULT false,
  sort_order integer DEFAULT 0,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Features Table (Amenities like Pool, Gym, etc)
CREATE TABLE public.property_features (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name text NOT NULL UNIQUE,
  icon text, -- Lucide icon name
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Property Features Relationship
CREATE TABLE public.property_feature_rel (
  property_id uuid REFERENCES public.properties(id) ON DELETE CASCADE,
  feature_id uuid REFERENCES public.property_features(id) ON DELETE CASCADE,
  PRIMARY KEY (property_id, feature_id)
);

-- Leads Table
CREATE TABLE public.leads (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name text NOT NULL,
  email text,
  phone text NOT NULL,
  message text,
  property_id uuid REFERENCES public.properties(id) ON DELETE SET NULL,
  source text NOT NULL DEFAULT 'website', -- 'property_page', 'contact_page', 'owner_capture'
  status text NOT NULL DEFAULT 'new', -- 'new', 'contacted', 'qualified', 'closed', 'lost'
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Blog Posts Table
CREATE TABLE public.blog_posts (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  title text NOT NULL,
  slug text NOT NULL UNIQUE,
  cover_image text,
  excerpt text,
  content text,
  published_at timestamp with time zone,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Basic RLS setup
ALTER TABLE public.cities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.neighborhoods ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.property_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.property_features ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.property_feature_rel ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blog_posts ENABLE ROW LEVEL SECURITY;

-- Read access for public
CREATE POLICY "Public profiles are viewable by everyone." ON public.cities FOR SELECT USING (true);
CREATE POLICY "Public neighborhoods are viewable by everyone." ON public.neighborhoods FOR SELECT USING (true);
CREATE POLICY "Active properties are viewable by everyone." ON public.properties FOR SELECT USING (status = 'active');
CREATE POLICY "Images of active properties are viewable." ON public.property_images FOR SELECT USING (
  property_id IN (SELECT id FROM public.properties WHERE status = 'active')
);
CREATE POLICY "Features are viewable by everyone." ON public.property_features FOR SELECT USING (true);
CREATE POLICY "Feature rels are viewable by everyone." ON public.property_feature_rel FOR SELECT USING (true);
CREATE POLICY "Blog posts are viewable if published." ON public.blog_posts FOR SELECT USING (published_at IS NOT NULL);

-- Leads insert for public
CREATE POLICY "Anyone can insert leads." ON public.leads FOR INSERT WITH CHECK (true);

-- Functions to update updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = timezone('utc'::text, now());
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_properties_updated_at
    BEFORE UPDATE ON public.properties
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_blog_posts_updated_at
    BEFORE UPDATE ON public.blog_posts
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();
