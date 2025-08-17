CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  full_name TEXT,
  role TEXT DEFAULT 'user',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS services (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  name_ar TEXT NOT NULL,
  description TEXT,
  description_ar TEXT,
  category TEXT NOT NULL,
  price_per_unit NUMERIC(10, 4) NOT NULL,
  min_quantity INTEGER NOT NULL,
  max_quantity INTEGER NOT NULL,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  service_id UUID REFERENCES services(id) ON DELETE CASCADE,
  tiktok_link TEXT NOT NULL,
  quantity INTEGER NOT NULL,
  total_amount NUMERIC(10, 2) NOT NULL,
  payment_method TEXT,
  payment_proof_url TEXT,
  status TEXT DEFAULT 'pending', -- pending, processing, completed, cancelled, refunded
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS payments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  amount NUMERIC(10, 2) NOT NULL,
  currency TEXT DEFAULT 'USD',
  status TEXT DEFAULT 'pending', -- pending, completed, failed, refunded
  transaction_id TEXT UNIQUE,
  payment_gateway TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add RLS policies for security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;

-- Policies for users table
CREATE POLICY "Allow public read access to users" ON users FOR SELECT USING (true);
CREATE POLICY "Allow authenticated insert access to users" ON users FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "Allow authenticated update access to own user profile" ON users FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Allow authenticated delete access to own user profile" ON users FOR DELETE USING (auth.uid() = id);

-- Policies for services table (read-only for all)
CREATE POLICY "Allow public read access to services" ON services FOR SELECT USING (true);

-- Policies for orders table
CREATE POLICY "Allow authenticated read access to own orders" ON orders FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Allow authenticated insert access to orders" ON orders FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Allow authenticated update access to own orders" ON orders FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Allow authenticated delete access to own orders" ON orders FOR DELETE USING (auth.uid() = user_id);

-- Policies for payments table
CREATE POLICY "Allow authenticated read access to own payments" ON payments FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Allow authenticated insert access to payments" ON payments FOR INSERT WITH CHECK (auth.uid() = user_id);
-- Payments should generally not be updated or deleted by users directly, only by system/admin
