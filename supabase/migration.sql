-- Gorilla Glu & Lil Naku - Supabase Database Schema

-- Shows / Concerts
CREATE TABLE IF NOT EXISTS shows (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  date TIMESTAMP WITH TIME ZONE NOT NULL,
  city TEXT NOT NULL,
  country TEXT NOT NULL,
  venue TEXT NOT NULL,
  format TEXT NOT NULL CHECK (format IN ('solo_concert', 'festival', 'club_show', 'media_performance')),
  status TEXT NOT NULL CHECK (status IN ('announced', 'tickets_soon', 'tickets_available', 'sold_out', 'completed')),
  ticket_url TEXT,
  source_url TEXT,
  poster_url TEXT,
  comment TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE shows ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public shows are viewable by everyone"
  ON shows FOR SELECT
  USING (true);

CREATE POLICY "Only admins can insert shows"
  ON shows FOR INSERT
  WITH CHECK (auth.role() = 'service_role');

CREATE POLICY "Only admins can update shows"
  ON shows FOR UPDATE
  USING (auth.role() = 'service_role');

CREATE POLICY "Only admins can delete shows"
  ON shows FOR DELETE
  USING (auth.role() = 'service_role');

-- Releases / Music
CREATE TABLE IF NOT EXISTS releases (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  cover_url TEXT,
  release_date DATE NOT NULL,
  artists TEXT[] NOT NULL DEFAULT '{}',
  featured_artists TEXT[] DEFAULT '{}',
  type TEXT NOT NULL CHECK (type IN ('single', 'ep', 'album', 'remix', 'feature')),
  description TEXT,
  spotify_url TEXT,
  apple_music_url TEXT,
  youtube_url TEXT,
  vk_music_url TEXT,
  soundcloud_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE releases ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public releases are viewable by everyone"
  ON releases FOR SELECT
  USING (true);

CREATE POLICY "Only admins can insert releases"
  ON releases FOR INSERT
  WITH CHECK (auth.role() = 'service_role');

CREATE POLICY "Only admins can update releases"
  ON releases FOR UPDATE
  USING (auth.role() = 'service_role');

CREATE POLICY "Only admins can delete releases"
  ON releases FOR DELETE
  USING (auth.role() = 'service_role');

-- Videos
CREATE TABLE IF NOT EXISTS videos (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('music_video', 'live', 'backstage', 'reality', 'montage', 'tiktok_edit')),
  preview_url TEXT,
  source_url TEXT NOT NULL,
  platform TEXT NOT NULL DEFAULT 'youtube' CHECK (platform IN ('youtube', 'tiktok', 'other')),
  date DATE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE videos ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public videos are viewable by everyone"
  ON videos FOR SELECT
  USING (true);

CREATE POLICY "Only admins can insert videos"
  ON videos FOR INSERT
  WITH CHECK (auth.role() = 'service_role');

CREATE POLICY "Only admins can update videos"
  ON videos FOR UPDATE
  USING (auth.role() = 'service_role');

CREATE POLICY "Only admins can delete videos"
  ON videos FOR DELETE
  USING (auth.role() = 'service_role');

-- Products / Merch
CREATE TABLE IF NOT EXISTS products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  composition TEXT,
  country_of_origin TEXT,
  price DECIMAL(10, 2) NOT NULL,
  currency TEXT NOT NULL DEFAULT 'USD' CHECK (currency IN ('USD', 'RUB')),
  images TEXT[] DEFAULT '{}',
  sizes TEXT[] DEFAULT '{}',
  size_chart_url TEXT,
  preorder BOOLEAN DEFAULT false,
  preorder_text_ru TEXT,
  preorder_text_en TEXT,
  shipping_date TEXT,
  stock INTEGER DEFAULT 0,
  visible BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public products are viewable by everyone"
  ON products FOR SELECT
  USING (visible = true);

CREATE POLICY "Admins can view all products"
  ON products FOR SELECT
  USING (auth.role() = 'service_role');

CREATE POLICY "Only admins can insert products"
  ON products FOR INSERT
  WITH CHECK (auth.role() = 'service_role');

CREATE POLICY "Only admins can update products"
  ON products FOR UPDATE
  USING (auth.role() = 'service_role');

CREATE POLICY "Only admins can delete products"
  ON products FOR DELETE
  USING (auth.role() = 'service_role');

-- Orders
CREATE TABLE IF NOT EXISTS orders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  items JSONB NOT NULL DEFAULT '[]',
  total DECIMAL(10, 2) NOT NULL,
  currency TEXT NOT NULL DEFAULT 'USD' CHECK (currency IN ('USD', 'RUB')),
  customer_name TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  customer_phone TEXT,
  address TEXT NOT NULL,
  city TEXT NOT NULL,
  country TEXT NOT NULL,
  postal_code TEXT,
  payment_status TEXT NOT NULL DEFAULT 'pending' CHECK (payment_status IN ('pending', 'paid', 'failed', 'refunded')),
  shipping_status TEXT NOT NULL DEFAULT 'pending' CHECK (shipping_status IN ('pending', 'processing', 'shipped', 'delivered')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Orders are only viewable by admins"
  ON orders FOR SELECT
  USING (auth.role() = 'service_role');

CREATE POLICY "Anyone can insert orders"
  ON orders FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Only admins can update orders"
  ON orders FOR UPDATE
  USING (auth.role() = 'service_role');

-- Contact Submissions
CREATE TABLE IF NOT EXISTS contacts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  company TEXT,
  request_type TEXT NOT NULL CHECK (request_type IN ('booking', 'press', 'collaboration', 'merch', 'other')),
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Contacts are only viewable by admins"
  ON contacts FOR SELECT
  USING (auth.role() = 'service_role');

CREATE POLICY "Anyone can insert contacts"
  ON contacts FOR INSERT
  WITH CHECK (true);

-- Subscribers
CREATE TABLE IF NOT EXISTS subscribers (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  name TEXT,
  country TEXT,
  consent BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE subscribers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Subscribers are only viewable by admins"
  ON subscribers FOR SELECT
  USING (auth.role() = 'service_role');

CREATE POLICY "Anyone can insert subscribers"
  ON subscribers FOR INSERT
  WITH CHECK (true);

-- Site Settings
CREATE TABLE IF NOT EXISTS site_settings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  key TEXT UNIQUE NOT NULL,
  value JSONB NOT NULL DEFAULT '{}',
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Only admins can manage site_settings"
  ON site_settings FOR ALL
  USING (auth.role() = 'service_role');

INSERT INTO site_settings (key, value) VALUES ('maintenance', '{"enabled": false}')
ON CONFLICT (key) DO NOTHING;

-- Page Views
CREATE TABLE IF NOT EXISTS page_views (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  path TEXT NOT NULL,
  visitor_id TEXT,
  referrer TEXT,
  date DATE NOT NULL DEFAULT CURRENT_DATE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE page_views ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can insert page_views"
  ON page_views FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Only admins can view page_views"
  ON page_views FOR SELECT
  USING (auth.role() = 'service_role');

CREATE INDEX IF NOT EXISTS idx_page_views_date ON page_views(date);
CREATE INDEX IF NOT EXISTS idx_page_views_path ON page_views(path);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_shows_date ON shows(date);
CREATE INDEX IF NOT EXISTS idx_shows_status ON shows(status);
CREATE INDEX IF NOT EXISTS idx_releases_date ON releases(release_date DESC);
CREATE INDEX IF NOT EXISTS idx_videos_date ON videos(date DESC);
CREATE INDEX IF NOT EXISTS idx_orders_created ON orders(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_orders_country ON orders(country);
CREATE INDEX IF NOT EXISTS idx_products_visible ON products(visible);
