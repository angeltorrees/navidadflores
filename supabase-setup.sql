-- ============================================
-- Script de configuración para Supabase
-- Navidad Flores 2025
-- ============================================

-- 1. Crear tabla de deseos
CREATE TABLE IF NOT EXISTS deseos (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  usuario TEXT NOT NULL,
  descripcion TEXT,
  imagen_url TEXT,
  url_producto TEXT,
  creado_en TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Habilitar Row Level Security (RLS)
ALTER TABLE deseos ENABLE ROW LEVEL SECURITY;

-- 3. Política para permitir lectura pública (todos pueden ver los deseos)
CREATE POLICY "Permitir lectura pública de deseos" ON deseos
  FOR SELECT 
  USING (true);

-- 4. Política para permitir inserción pública (todos pueden agregar deseos)
CREATE POLICY "Permitir inserción pública de deseos" ON deseos
  FOR INSERT 
  WITH CHECK (true);

-- 5. Crear índice para mejorar las consultas
CREATE INDEX IF NOT EXISTS idx_deseos_creado_en ON deseos(creado_en DESC);
CREATE INDEX IF NOT EXISTS idx_deseos_usuario ON deseos(usuario);

-- ============================================
-- NOTAS IMPORTANTES:
-- ============================================
-- 1. Después de ejecutar este script, ve a Storage en Supabase
-- 2. Crea un bucket llamado: imagenes-deseos
-- 3. Configura el bucket como público
-- 4. Crea políticas para SELECT e INSERT en el bucket
-- ============================================

