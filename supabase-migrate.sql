-- ============================================
-- Script de migración para actualizar estructura existente
-- Ejecuta esto si ya tienes datos en la tabla deseos
-- Convierte de la estructura antigua a la nueva con opciones
-- ============================================

-- 1. Agregar columna opciones si no existe
DO $$ 
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'deseos' AND column_name = 'opciones'
    ) THEN
        ALTER TABLE deseos ADD COLUMN opciones JSONB DEFAULT '[]'::jsonb;
    END IF;
END $$;

-- 2. Migrar datos existentes a la nueva estructura
-- Convierte los registros antiguos a la nueva estructura con opciones
UPDATE deseos
SET opciones = jsonb_build_array(
    jsonb_build_object(
        'descripcion', COALESCE(descripcion, ''),
        'imagen_url', COALESCE(imagen_url, ''),
        'url_producto', COALESCE(url_producto, '')
    )
)
WHERE (opciones IS NULL OR opciones = '[]'::jsonb)
  AND (descripcion IS NOT NULL OR imagen_url IS NOT NULL OR url_producto IS NOT NULL);

-- 3. Agregar constraint UNIQUE a usuario si no existe
DO $$ 
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint 
        WHERE conname = 'deseos_usuario_key'
    ) THEN
        -- Primero eliminar duplicados (mantener el más reciente)
        DELETE FROM deseos d1
        WHERE EXISTS (
            SELECT 1 FROM deseos d2
            WHERE d2.usuario = d1.usuario
            AND d2.id != d1.id
            AND (
                (d2.creado_en IS NOT NULL AND d1.creado_en IS NOT NULL AND d2.creado_en > d1.creado_en)
                OR (d2.creado_en IS NOT NULL AND d1.creado_en IS NULL)
                OR (d2.creado_en = d1.creado_en AND d2.id > d1.id)
            )
        );
        
        -- Luego agregar el constraint
        ALTER TABLE deseos ADD CONSTRAINT deseos_usuario_key UNIQUE (usuario);
    END IF;
END $$;

-- 4. Agregar columna actualizado_en si no existe
DO $$ 
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'deseos' AND column_name = 'actualizado_en'
    ) THEN
        -- Si existe creado_en, copiar los valores
        IF EXISTS (
            SELECT 1 FROM information_schema.columns 
            WHERE table_name = 'deseos' AND column_name = 'creado_en'
        ) THEN
            ALTER TABLE deseos ADD COLUMN actualizado_en TIMESTAMP WITH TIME ZONE;
            UPDATE deseos SET actualizado_en = creado_en WHERE actualizado_en IS NULL;
        ELSE
            ALTER TABLE deseos ADD COLUMN actualizado_en TIMESTAMP WITH TIME ZONE DEFAULT NOW();
        END IF;
    END IF;
END $$;

-- 5. Agregar política de UPDATE si no existe
DO $$ 
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies 
        WHERE tablename = 'deseos' AND policyname = 'Permitir actualización pública de deseos'
    ) THEN
        CREATE POLICY "Permitir actualización pública de deseos" ON deseos
          FOR UPDATE 
          USING (true)
          WITH CHECK (true);
    END IF;
END $$;

-- 6. Crear índice para actualizado_en si no existe
CREATE INDEX IF NOT EXISTS idx_deseos_actualizado_en ON deseos(actualizado_en DESC);

-- ============================================
-- NOTAS IMPORTANTES:
-- ============================================
-- Este script migra tus datos existentes a la nueva estructura:
-- 1. Convierte los registros antiguos (con columnas separadas) 
--    a la nueva estructura con opciones (JSONB)
-- 2. Elimina duplicados (mantiene el más reciente por usuario)
-- 3. Agrega el constraint UNIQUE en usuario
-- 4. Agrega la política de UPDATE necesaria
-- 5. Crea el índice para actualizado_en
--
-- Después de ejecutar este script, tus datos antiguos estarán
-- en el formato nuevo con un array de opciones
-- ============================================
