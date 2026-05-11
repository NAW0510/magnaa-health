-- Tabel produk Maagna
-- Jalankan SQL ini di Supabase SQL Editor

CREATE TABLE IF NOT EXISTS products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  batch_code VARCHAR(50) UNIQUE NOT NULL,
  product_name VARCHAR(100) NOT NULL DEFAULT 'Maagna Gummy Anti-Maag',
  variant VARCHAR(50) DEFAULT 'Original',
  production_date DATE NOT NULL,
  best_before_date DATE NOT NULL,
  batch_number VARCHAR(30),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index untuk pencarian cepat
CREATE INDEX IF NOT EXISTS idx_batch_code ON products(batch_code);

-- Row Level Security: read-only untuk publik
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read products"
  ON products FOR SELECT
  USING (true);

CREATE POLICY "Service role can insert"
  ON products FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Service role can update"
  ON products FOR UPDATE
  USING (true);

-- Data contoh untuk testing
INSERT INTO products (batch_code, product_name, variant, production_date, best_before_date, batch_number, notes)
VALUES
  ('MGN-20260101-001', 'Maagna Gummy Anti-Maag', 'Original', '2026-01-01', '2026-07-01', 'BATCH-001', 'Produksi perdana'),
  ('MGN-20260201-001', 'Maagna Gummy Anti-Maag', 'Original', '2026-02-01', '2026-08-01', 'BATCH-002', NULL),
  ('MGN-20260301-001', 'Maagna Gummy Anti-Maag', 'Original', '2026-03-01', '2026-09-01', 'BATCH-003', NULL),
  ('MGN-20260401-001', 'Maagna Gummy Anti-Maag', 'Original', '2026-04-01', '2026-10-01', 'BATCH-004', NULL),
  ('MGN-20260501-001', 'Maagna Gummy Anti-Maag', 'Original', '2026-05-01', '2026-11-01', 'BATCH-005', NULL)
ON CONFLICT (batch_code) DO NOTHING;
