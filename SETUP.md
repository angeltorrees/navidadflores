# 🚀 Guía de Configuración Rápida

## Paso 1: Instalar Dependencias

```bash
npm install
```

## Paso 2: Configurar Supabase

### 2.1 Crear cuenta y proyecto
1. Ve a [https://supabase.com](https://supabase.com)
2. Crea una cuenta (es gratis)
3. Crea un nuevo proyecto
4. Espera a que termine la configuración (2-3 minutos)

### 2.2 Configurar la base de datos
1. En el menú lateral, ve a **SQL Editor**
2. Haz clic en **New Query**
3. Copia y pega el contenido del archivo `supabase-setup.sql`
4. Haz clic en **Run** (o presiona Ctrl+Enter)
5. Deberías ver "Success. No rows returned"

**Nota:** Si ya ejecutaste el script anterior y tienes datos, ejecuta también `supabase-update.sql` para actualizar la estructura.

### 2.3 Configurar Storage para imágenes
1. En el menú lateral, ve a **Storage**
2. Haz clic en **New bucket**
3. Nombre del bucket: `imagenes-deseos`
4. Marca **Public bucket** (para que las imágenes sean accesibles)
5. Haz clic en **Create bucket**

#### Configurar políticas del bucket:
1. Haz clic en el bucket `imagenes-deseos`
2. Ve a la pestaña **Policies**
3. Haz clic en **New Policy**
4. Selecciona **For full customization**
5. Nombre: `Permitir lectura pública`
6. Política:
```sql
CREATE POLICY "Permitir lectura pública" ON storage.objects
FOR SELECT
USING (bucket_id = 'imagenes-deseos');
```
7. Haz clic en **Review** y luego **Save policy**

8. Crea otra política para INSERT:
   - Nombre: `Permitir subida pública`
   - Política:
```sql
CREATE POLICY "Permitir subida pública" ON storage.objects
FOR INSERT
WITH CHECK (bucket_id = 'imagenes-deseos');
```

### 2.4 Obtener credenciales
1. Ve a **Settings** > **API**
2. Copia estos valores:
   - **Project URL** (algo como: `https://xxxxx.supabase.co`)
   - **anon public** key (una clave larga)

### 2.5 Configurar variables de entorno
1. Crea un archivo `.env.local` en la raíz del proyecto
2. Agrega estas líneas (reemplaza con tus valores reales):

```env
NEXT_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_anon_key_aqui
```

## Paso 3: Ejecutar el proyecto

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## ✅ Verificar que todo funciona

1. Deberías ver la página con el título "Navidad Flores 2025"
2. Haz clic en "Agregar Mi Deseo"
3. Completa el formulario y envía
4. Deberías ver tu deseo aparecer en la lista

## 🎉 ¡Listo!

Tu sitio está funcionando. Ahora puedes desplegarlo en Vercel o Netlify (ambos son gratis).

## 📦 Desplegar en Vercel (Recomendado)

1. Sube tu código a GitHub
2. Ve a [vercel.com](https://vercel.com) e inicia sesión con GitHub
3. Haz clic en **Add New Project**
4. Selecciona tu repositorio
5. En **Environment Variables**, agrega:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
6. Haz clic en **Deploy**
7. ¡Tu sitio estará en línea en 2 minutos!

## 🆘 Problemas comunes

### Error: "Invalid API key"
- Verifica que copiaste correctamente las credenciales en `.env.local`
- Asegúrate de que el archivo se llama `.env.local` (no `.env`)

### Error al subir imágenes
- Verifica que el bucket `imagenes-deseos` existe
- Verifica que las políticas del bucket están configuradas correctamente
- Asegúrate de que el bucket es público

### No se ven los deseos
- Verifica que ejecutaste el script SQL correctamente
- Revisa la consola del navegador para ver errores
- Verifica que las políticas RLS están configuradas

