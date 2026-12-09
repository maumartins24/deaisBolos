-- ============================================
-- SCHEMA SUPABASE - CONFEITARIA DE BOLOS
-- Baseado no planejamento.txt (seção 4: Modelo de Dados)
-- Execute este script no SQL Editor do Supabase
-- ============================================

-- Habilitar extensão UUID
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Categorias
CREATE TABLE categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  display_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 2. Produtos
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  description TEXT,
  base_price NUMERIC(10,2) NOT NULL,
  serving_size TEXT,
  lead_time_days INT DEFAULT 7,
  is_active BOOLEAN DEFAULT true,
  display_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- 3. Imagens do produto (múltiplas)
CREATE TABLE product_images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  url TEXT NOT NULL,
  alt_text TEXT,
  is_cover BOOLEAN DEFAULT false,
  display_order INT DEFAULT 0
);

-- 4. Opções de personalização por produto
CREATE TABLE product_options (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  type TEXT CHECK (type IN ('single', 'multiple')),
  required BOOLEAN DEFAULT true,
  display_order INT DEFAULT 0
);

-- 5. Valores das opções
CREATE TABLE product_option_values (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  option_id UUID REFERENCES product_options(id) ON DELETE CASCADE,
  label TEXT NOT NULL,
  price_adjustment NUMERIC(10,2) DEFAULT 0,
  display_order INT DEFAULT 0
);

-- 6. Perfis de admin (Supabase Auth gerencia auth.users)
CREATE TABLE admin_profiles (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  role TEXT DEFAULT 'admin',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 7. Configurações globais do site (single row, id = 1)
CREATE TABLE site_settings (
  id INT PRIMARY KEY DEFAULT 1,
  whatsapp_number TEXT DEFAULT '5511994246819',
  default_lead_time_days INT DEFAULT 7,
  primary_color TEXT DEFAULT '#f8d5e1',
  secondary_color TEXT DEFAULT '#fff0f5',
  accent_color TEXT DEFAULT '#d4a5b8',
  hero_title TEXT DEFAULT 'Bolos Feitos com Carinho',
  hero_subtitle TEXT DEFAULT 'Encomende seu bolo personalizado para qualquer ocasião',
  updated_at TIMESTAMPTZ DEFAULT now()
);

INSERT INTO site_settings (id) VALUES (1) ON CONFLICT (id) DO NOTHING;

-- ============================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================

-- Habilitar RLS em todas as tabelas
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_options ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_option_values ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;

-- Políticas de leitura pública (apenas itens ativos)
CREATE POLICY "Categorias públicas ativas" ON categories
  FOR SELECT USING (true);

CREATE POLICY "Produtos públicos ativos" ON products
  FOR SELECT USING (is_active = true);

CREATE POLICY "Imagens de produtos públicos" ON product_images
  FOR SELECT USING (true);

CREATE POLICY "Opções de produtos públicos" ON product_options
  FOR SELECT USING (true);

CREATE POLICY "Valores de opções públicos" ON product_option_values
  FOR SELECT USING (true);

-- Configurações públicas (leitura)
CREATE POLICY "Configurações públicas" ON site_settings
  FOR SELECT USING (true);

-- Admin profiles: apenas o próprio usuário
CREATE POLICY "Admin profile próprio" ON admin_profiles
  FOR ALL USING (auth.uid() = user_id);

-- Escrita (INSERT/UPDATE/DELETE) apenas para admin via políticas
-- Exemplo para produtos (replicar para outras tabelas conforme necessário):
-- CREATE POLICY "Admin escreve produtos" ON products
--   FOR ALL USING (
--     EXISTS (SELECT 1 FROM admin_profiles WHERE user_id = auth.uid() AND role = 'admin')
--   );

-- ============================================
-- DADOS EXEMPLO (opcional - para testar)
-- ============================================

-- Categorias exemplo
INSERT INTO categories (name, slug, display_order) VALUES
  ('Bolos de Aniversário', 'bolos-aniversario', 1),
  ('Doces Finos', 'doces-finos', 2),
  ('Sazonais', 'sazonais', 3);

-- Produtos exemplo
INSERT INTO products (category_id, name, description, base_price, serving_size, lead_time_days, display_order)
SELECT c.id, 'Bolo de Chocolate com Frutas Vermelhas', 'Bolo molhado de chocolate com recheio de frutas vermelhas frescas', 180.00, 'serve 20 pessoas', 7, 1
FROM categories c WHERE c.slug = 'bolos-aniversario';

INSERT INTO products (category_id, name, description, base_price, serving_size, lead_time_days, display_order)
SELECT c.id, 'Bolo de Baunilha com Morango', 'Belo bolo de baunilha com camadas de morango fresco', 160.00, 'serve 15 pessoas', 7, 2
FROM categories c WHERE c.slug = 'bolos-aniversario';

INSERT INTO products (category_id, name, description, base_price, serving_size, lead_time_days, display_order)
SELECT c.id, 'Caixa de Doces Finos (20 unidades)', 'Sortido tradicional de doces finos para festas', 120.00, '20 unidades', 5, 1
FROM categories c WHERE c.slug = 'doces-finos';

-- ============================================
-- FIM DO SCRIPT
-- ============================================