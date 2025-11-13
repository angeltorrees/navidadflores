# 🌐 Exponer Localhost Públicamente (Para Pruebas)

Hay varias formas rápidas de exponer tu aplicación local para que otros puedan acceder. Aquí las opciones más fáciles:

## Opción 1: localtunnel (Más Rápido - Sin Instalación) ⚡

**Ventajas:** No requiere instalación, funciona inmediatamente

1. **Asegúrate de que tu app esté corriendo:**
   ```bash
   npm run dev
   ```

2. **En otra terminal, ejecuta:**
   ```bash
   npx localtunnel --port 3000
   ```

3. **Te dará una URL pública** como: `https://abc123.loca.lt`
   - Comparte esta URL con tu familia
   - ⚠️ La primera vez que alguien acceda, pedirá confirmación (click en "Click to continue")

## Opción 2: ngrok (Más Estable) 🔒

**Ventajas:** Más estable, mejor para pruebas prolongadas

1. **Descarga ngrok:**
   - Ve a [ngrok.com/download](https://ngrok.com/download)
   - Descarga para Windows
   - Extrae el archivo `ngrok.exe`

2. **Inicia tu aplicación:**
   ```bash
   npm run dev
   ```

3. **En otra terminal, ejecuta ngrok:**
   ```bash
   ngrok http 3000
   ```
   (O si ngrok.exe está en otra ubicación: `C:\ruta\a\ngrok.exe http 3000`)

4. **Copia la URL HTTPS** que aparece (ejemplo: `https://abc123.ngrok.io`)

## Opción 3: Usar el Script Incluido 🚀

He agregado un script en `package.json` que usa localtunnel:

```bash
npm run tunnel
```

Esto iniciará automáticamente localtunnel en el puerto 3000.

## ⚠️ Importante

- **Solo para pruebas:** Estas URLs son temporales
- **Seguridad:** No compartas información sensible
- **Conexión:** Tu computadora debe estar encendida y conectada a internet
- **Cerrar:** Cuando termines, cierra el túnel (Ctrl+C)

## 🎯 Recomendación

Para pruebas rápidas: **Usa localtunnel** (Opción 1 o 3)
Para pruebas más largas: **Usa ngrok** (Opción 2)

## 📝 Nota sobre Supabase

Tu aplicación ya está configurada para funcionar con Supabase, así que funcionará perfectamente a través del túnel. Las imágenes y datos se guardarán en Supabase como siempre.

