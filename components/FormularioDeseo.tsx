'use client'

import { useState } from 'react'
import { OpcionRegalo } from '@/lib/supabase'
import { supabase } from '@/lib/supabase'

interface FormularioDeseoProps {
  usuario: string
  opcionesActuales: number
  onSubmit: (opcion: OpcionRegalo) => void
  onCancelar: () => void
}

export default function FormularioDeseo({ usuario, opcionesActuales, onSubmit, onCancelar }: FormularioDeseoProps) {
  const [descripcion, setDescripcion] = useState('')
  const [urlProducto, setUrlProducto] = useState('')
  const [imagen, setImagen] = useState<File | null>(null)
  const [imagenPreview, setImagenPreview] = useState<string | null>(null)
  const [subiendo, setSubiendo] = useState(false)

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
    let imagenUrl = ''

    try {
      // Subir imagen si existe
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

      onSubmit({
        descripcion: descripcion.trim() || undefined,
        url_producto: urlProducto.trim() || undefined,
        imagen_url: imagenUrl || undefined,
      })

      // Resetear formulario
      setDescripcion('')
      setUrlProducto('')
      setImagen(null)
      setImagenPreview(null)
    } catch (error) {
      console.error('Error subiendo imagen:', error)
      alert('Error al subir la imagen. Por favor intenta de nuevo.')
    } finally {
      setSubiendo(false)
    }
  }

  return (
    <div className="card-navidad max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold text-red-600">
          🎁 Agregar Mi Regalo
        </h2>
        <button
          onClick={onCancelar}
          className="text-gray-600 hover:text-red-600 text-xl"
        >
          ✕
        </button>
      </div>
      <div className="mb-4 p-3 bg-green-50 rounded-lg border-2 border-green-200">
        <p className="text-sm text-gray-600">Regalando para:</p>
        <p className="text-lg font-bold text-green-700">{usuario}</p>
        <p className="text-sm text-gray-600 mt-2">
          Opciones actuales: <span className="font-bold">{opcionesActuales}/3</span>
        </p>
        {opcionesActuales >= 3 && (
          <p className="text-sm text-red-600 mt-2 font-semibold">
            ⚠️ Ya tienes el máximo de opciones. No puedes agregar más.
          </p>
        )}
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
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="w-full px-4 py-2 border-2 border-red-200 rounded-lg focus:outline-none focus:border-red-500"
          />
          {imagenPreview && (
            <div className="mt-4">
              <img
                src={imagenPreview}
                alt="Preview"
                className="max-w-full h-48 object-contain rounded-lg border-2 border-red-200"
              />
            </div>
          )}
        </div>

        <button
          type="submit"
          disabled={subiendo || opcionesActuales >= 3}
          className="btn-navidad w-full text-lg disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {subiendo ? '⏳ Subiendo...' : opcionesActuales >= 3 ? '❌ Máximo alcanzado (3/3)' : `✨ Agregar Opción ${opcionesActuales + 1}/3`}
        </button>
      </form>
    </div>
  )
}
