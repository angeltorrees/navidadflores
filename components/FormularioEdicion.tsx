'use client'

import { useState, useEffect } from 'react'
import { OpcionRegalo } from '@/lib/supabase'
import { supabase } from '@/lib/supabase'
import Header from '@/components/Header'

interface FormularioEdicionProps {
  usuario: string
  deseoId: string
  indiceOpcion: number
  opcionInicial: OpcionRegalo
  onSubmit: (deseoId: string, indiceOpcion: number, opcion: OpcionRegalo) => void
  onCancelar: () => void
}

export default function FormularioEdicion({
  usuario,
  deseoId,
  indiceOpcion,
  opcionInicial,
  onSubmit,
  onCancelar,
}: FormularioEdicionProps) {
  const [descripcion, setDescripcion] = useState(opcionInicial.descripcion || '')
  const [urlProducto, setUrlProducto] = useState(opcionInicial.url_producto || '')
  const [imagen, setImagen] = useState<File | null>(null)
  const [imagenPreview, setImagenPreview] = useState<string | null>(opcionInicial.imagen_url || null)
  const [subiendo, setSubiendo] = useState(false)

  useEffect(() => {
    setDescripcion(opcionInicial.descripcion || '')
    setUrlProducto(opcionInicial.url_producto || '')
    setImagenPreview(opcionInicial.imagen_url || null)
  }, [opcionInicial])

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setImagen(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagenPreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubiendo(true)
    let imagenUrl = opcionInicial.imagen_url || ''

    try {
      if (imagen) {
        const fileExt = imagen.name.split('.').pop()
        const fileName = `${Math.random()}.${fileExt}`
        const filePath = `deseos/${fileName}`

        const { error: uploadError } = await supabase.storage
          .from('imagenes-deseos')
          .upload(filePath, imagen)

        if (uploadError) throw uploadError

        const { data } = supabase.storage
          .from('imagenes-deseos')
          .getPublicUrl(filePath)

        imagenUrl = data.publicUrl
      }

      onSubmit(deseoId, indiceOpcion, {
        descripcion: descripcion.trim() || undefined,
        url_producto: urlProducto.trim() || undefined,
        imagen_url: imagenUrl || undefined,
      })
    } catch (error) {
      console.error('Error actualizando opción:', error)
      alert('Error al actualizar la opción. Por favor intenta de nuevo.')
    } finally {
      setSubiendo(false)
    }
  }

  return (
    <div className="container mx-auto px-4 max-w-6xl pt-8">
      <Header />
      <div className="card-navidad max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold text-red-600">
            ✏️ Editar Opción {indiceOpcion + 1}
          </h2>
          <button
            onClick={onCancelar}
            className="text-gray-600 hover:text-red-600 text-xl"
          >
            ✕
          </button>
        </div>
        <div className="mb-4 p-3 bg-green-50 rounded-lg border-2 border-green-200">
          <p className="text-sm text-gray-600">Editando opción de:</p>
          <p className="text-lg font-bold text-green-700">{usuario}</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Descripción del Regalo
            </label>
            <textarea
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              className="w-full px-4 py-2 border-2 border-red-200 rounded-lg focus:outline-none focus:border-red-500"
              placeholder="Ej: Un libro de cocina italiana"
              rows={3}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              URL del Producto (opcional)
            </label>
            <input
              type="url"
              value={urlProducto}
              onChange={(e) => setUrlProducto(e.target.value)}
              className="w-full px-4 py-2 border-2 border-red-200 rounded-lg focus:outline-none focus:border-red-500"
              placeholder="https://..."
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Foto del Regalo (opcional)
            </label>
            {imagenPreview && !imagen && (
              <div className="mb-3">
                <p className="text-sm text-gray-600 mb-2">Imagen actual:</p>
                <img
                  src={imagenPreview}
                  alt="Preview actual"
                  className="max-w-full h-48 object-contain rounded-lg border-2 border-red-200"
                />
              </div>
            )}
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="w-full px-4 py-2 border-2 border-red-200 rounded-lg focus:outline-none focus:border-red-500"
            />
            <p className="text-xs text-gray-500 mt-1">
              Deja vacío para mantener la imagen actual, o selecciona una nueva
            </p>
            {imagenPreview && imagen && (
              <div className="mt-4">
                <p className="text-sm text-gray-600 mb-2">Nueva imagen:</p>
                <img
                  src={imagenPreview}
                  alt="Preview nueva"
                  className="max-w-full h-48 object-contain rounded-lg border-2 border-red-200"
                />
              </div>
            )}
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              disabled={subiendo}
              className="btn-navidad flex-1 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {subiendo ? '⏳ Guardando...' : '💾 Guardar Cambios'}
            </button>
            <button
              type="button"
              onClick={onCancelar}
              className="px-6 py-3 rounded-lg font-semibold text-gray-700 bg-gray-200 hover:bg-gray-300 transition-all duration-300"
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

