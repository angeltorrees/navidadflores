-- ============================================
-- Script para limpiar todos los datos
-- ⚠️ ADVERTENCIA: Esto eliminará TODOS los registros
-- ============================================

-- Eliminar todos los registros de la tabla deseos
DELETE FROM deseos;

-- Verificar que la tabla esté vacía
SELECT COUNT(*) as total_registros FROM deseos;
-- Debería mostrar: total_registros = 0

-- ============================================
-- NOTA: Las imágenes en Storage NO se eliminan
-- automáticamente. Si quieres limpiarlas también:
-- 1. Ve a Storage en Supabase
-- 2. Abre el bucket "imagenes-deseos"
-- 3. Selecciona todas las imágenes y elimínalas
-- ============================================

