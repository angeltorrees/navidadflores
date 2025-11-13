# 🎄 Navidad Flores 2025 - Intercambio de Regalos

Sitio web interactivo para que la familia pueda compartir sus deseos navideños para el intercambio de regalos.

## ✨ Características

- ➕ Agregar deseos con nombre, descripción, foto y URL
- 👀 Ver todos los deseos de la familia
- 📸 Subir fotos de los regalos deseados
- 🔗 Enlaces a productos en línea
- ❄️ Diseño navideño interactivo con animaciones
- ⚡ Actualización en tiempo real

## 🚀 Configuración

### 1. Instalar dependencias

```bash
npm install
```

### 2. Configurar Supabase (Backend Gratuito)

#### Paso 1: Crear cuenta en Supabase
1. Ve a [supabase.com](https://supabase.com)
2. Crea una cuenta gratuita (muy generosa, perfecta para este proyecto)
3. Crea un nuevo proyecto

#### Paso 2: Crear la tabla de deseos
En el SQL Editor de Supabase, ejecuta este script:

```sql
-- Crear tabla de deseos
CREATE TABLE deseos (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  nombre TEXT NOT NULL,
  descripcion TEXT,
  imagen_url TEXT,
  url_producto TEXT,
  creado_en TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Habilitar Row Level Security (opcional, para mayor seguridad)
ALTER TABLE deseos ENABLE ROW LEVEL SECURITY;

-- Política para permitir lectura pública
CREATE POLICY "Permitir lectura pública" ON deseos
  FOR SELECT USING (true);

-- Política para permitir inserción pública
CREATE POLICY "Permitir inserción pública" ON deseos
  FOR INSERT WITH CHECK (true);
```

#### Paso 3: Crear bucket para imágenes
1. Ve a Storage en el menú de Supabase
2. Crea un nuevo bucket llamado `imagenes-deseos`
3. Configura el bucket como público:
   - Ve a Policies del bucket
   - Crea una política para SELECT (lectura pública)
   - Crea una política para INSERT (subida pública)

#### Paso 4: Obtener las credenciales
1. Ve a Settings > API
2. Copia:
   - `Project URL` (NEXT_PUBLIC_SUPABASE_URL)
   - `anon public` key (NEXT_PUBLIC_SUPABASE_ANON_KEY)

#### Paso 5: Configurar variables de entorno
Crea un archivo `.env.local` en la raíz del proyecto:

```env
NEXT_PUBLIC_SUPABASE_URL=tu_project_url_aqui
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_anon_key_aqui
```

### 3. Ejecutar el proyecto

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 📦 Despliegue

### Opción 1: Vercel (Recomendado - Gratis)
1. Sube tu código a GitHub
2. Ve a [vercel.com](https://vercel.com)
3. Importa tu repositorio
4. Agrega las variables de entorno de Supabase
5. ¡Listo! Tu sitio estará en línea

### Opción 2: Netlify (Gratis)
1. Sube tu código a GitHub
2. Ve a [netlify.com](https://netlify.com)
3. Importa tu repositorio
4. Agrega las variables de entorno
5. Build command: `npm run build`
6. Publish directory: `.next`

## 🎨 Personalización

- Colores navideños en `tailwind.config.js`
- Estilos en `app/globals.css`
- Componentes en `components/`

## 📝 Notas

- Supabase tiene un tier gratuito muy generoso (500MB de base de datos, 1GB de storage)
- El sitio se actualiza en tiempo real cuando alguien agrega un deseo
- Las imágenes se almacenan en Supabase Storage

## 🎅 ¡Feliz Navidad!

