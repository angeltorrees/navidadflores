'use client'

import { useState, useEffect } from 'react'
import { supabase, OpcionRegalo } from '@/lib/supabase'
import Header from '@/components/Header'
import FormularioDeseo from '@/components/FormularioDeseo'

interface FormularioConOpcionesActualesProps {
  usuario: string
  onSubmit: (opcion: OpcionRegalo) => void
  onCancelar: () => void
}

export default function FormularioConOpcionesActuales({
  usuario,
  onSubmit,
  onCancelar,
}: FormularioConOpcionesActualesProps) {
  const [opcionesActuales, setOpcionesActuales] = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    cargarOpciones()
  }, [usuario])

  const cargarOpciones = async () => {
    try {
      const { data, error } = await supabase
        .from('deseos')
        .select('opciones')
        .eq('usuario', usuario)
        .single()

      if (error && error.code !== 'PGRST116') {
        throw error
      }

      if (data && data.opciones) {
        const opciones = Array.isArray(data.opciones) ? data.opciones : []
        setOpcionesActuales(opciones.length)
      } else {
        setOpcionesActuales(0)
      }
    } catch (error) {
      console.error('Error cargando opciones:', error)
      setOpcionesActuales(0)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 max-w-6xl pt-8">
        <Header />
        <div className="text-center py-12">
          <div className="inline-block animate-spin text-6xl">🎄</div>
          <p className="mt-4 text-xl text-gray-600">Cargando...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 max-w-6xl pt-8">
      <Header />
      <FormularioDeseo
        usuario={usuario}
        opcionesActuales={opcionesActuales}
        onSubmit={onSubmit}
        onCancelar={onCancelar}
      />
    </div>
  )
}

