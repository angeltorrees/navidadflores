-- ============================================
-- Script de actualización para Supabase
-- Si ya ejecutaste el script anterior, ejecuta este
-- ============================================

-- 1. Si la tabla tiene la columna "nombre", renombrarla a "usuario"
DO $$ 
BEGIN
    IF EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'deseos' AND column_name = 'nombre'
    ) THEN
        ALTER TABLE deseos RENAME COLUMN nombre TO usuario;
    END IF;
END $$;

-- 2. Si no existe la columna "usuario", agregarla
DO $$ 
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'deseos' AND column_name = 'usuario'
    ) THEN
        ALTER TABLE deseos ADD COLUMN usuario TEXT NOT NULL DEFAULT 'Usuario';
    END IF;
END $$;

-- 3. Crear índice para usuario si no existe
CREATE INDEX IF NOT EXISTS idx_deseos_usuario ON deseos(usuario);

-- ============================================
-- NOTA: Si tienes datos existentes con "nombre",
-- se renombrarán automáticamente a "usuario"
-- ============================================

