-- Script para configurar la tabla de productos en Supabase
-- Ejecuta este script en el SQL Editor de tu dashboard de Supabase

-- Crear la tabla de productos
CREATE TABLE IF NOT EXISTS products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  category VARCHAR(100) NOT NULL,
  image_url TEXT,
  sizes TEXT[] DEFAULT '{}',
  in_stock BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Crear índices para mejorar el rendimiento
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_products_created_at ON products(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_products_name ON products(name);

-- Crear función para actualizar updated_at automáticamente
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Crear trigger para actualizar updated_at
CREATE TRIGGER update_products_updated_at 
    BEFORE UPDATE ON products 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

-- Habilitar Row Level Security (RLS)
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

-- Política para permitir lectura pública de productos
CREATE POLICY "Allow public read access to products" ON products
    FOR SELECT USING (true);

-- Política para permitir inserción solo a usuarios autenticados
CREATE POLICY "Allow authenticated users to insert products" ON products
    FOR INSERT WITH CHECK (auth.role() = 'authenticated');

-- Política para permitir actualización solo a usuarios autenticados
CREATE POLICY "Allow authenticated users to update products" ON products
    FOR UPDATE USING (auth.role() = 'authenticated');

-- Política para permitir eliminación solo a usuarios autenticados
CREATE POLICY "Allow authenticated users to delete products" ON products
    FOR DELETE USING (auth.role() = 'authenticated');

-- Insertar algunos productos de ejemplo
INSERT INTO products (name, description, price, category, image_url, sizes, in_stock) VALUES
  ('Camiseta Sostenible', 'Camiseta hecha de algodón orgánico reciclado', 29.99, 'ropa', 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400', ARRAY['S', 'M', 'L', 'XL'], true),
  ('Pantalón Ecológico', 'Pantalón de denim sostenible con certificación GOTS', 59.99, 'ropa', 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400', ARRAY['30', '32', '34', '36'], true),
  ('Bolsa Reutilizable', 'Bolsa de compras reutilizable de yute natural', 15.99, 'accesorios', 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?w=400', ARRAY['Única'], true),
  ('Zapatos Veganos', 'Zapatos veganos hechos de materiales sostenibles', 89.99, 'calzado', 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400', ARRAY['38', '39', '40', '41', '42'], false);

-- Comentarios sobre la estructura
COMMENT ON TABLE products IS 'Tabla para almacenar productos de la tienda Bioplanet';
COMMENT ON COLUMN products.id IS 'Identificador único del producto';
COMMENT ON COLUMN products.name IS 'Nombre del producto';
COMMENT ON COLUMN products.description IS 'Descripción detallada del producto';
COMMENT ON COLUMN products.price IS 'Precio del producto en la moneda local';
COMMENT ON COLUMN products.category IS 'Categoría del producto (ropa, calzado, accesorios, etc.)';
COMMENT ON COLUMN products.image_url IS 'URL de la imagen del producto';
COMMENT ON COLUMN products.sizes IS 'Array de tallas disponibles';
COMMENT ON COLUMN products.in_stock IS 'Indica si el producto está disponible en stock';
COMMENT ON COLUMN products.created_at IS 'Fecha de creación del registro';
COMMENT ON COLUMN products.updated_at IS 'Fecha de última actualización del registro';
