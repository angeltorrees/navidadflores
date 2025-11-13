'use client'

import { useState, useEffect } from 'react'
import { supabase, Deseo, OpcionRegalo } from '@/lib/supabase'
import Header from '@/components/Header'
import SeleccionUsuario from '@/components/SeleccionUsuario'
import MenuPrincipal from '@/components/MenuPrincipal'
import FormularioConOpcionesActuales from '@/components/FormularioConOpcionesActuales'
import FormularioEdicion from '@/components/FormularioEdicion'
import ListaDeseos from '@/components/ListaDeseos'
import Snowflakes from '@/components/Snowflakes'

type Vista = 'seleccion' | 'menu' | 'agregar' | 'consultar' | 'editar' | 'misRegalos'

export default function Home() {
  const [vista, setVista] = useState<Vista>('seleccion')
  const [usuario, setUsuario] = useState<string>('')
  const [deseos, setDeseos] = useState<Deseo[]>([])
  const [loading, setLoading] = useState(false)
  const [editandoOpcion, setEditandoOpcion] = useState<{
    deseoId: string
    indiceOpcion: number
    opcion: OpcionRegalo
  } | null>(null)

  useEffect(() => {
    if (vista === 'consultar' || vista === 'misRegalos') {
      cargarDeseos()
      
      // Suscribirse a cambios en tiempo real
      const subscription = supabase
        .channel('deseos-changes')
        .on('postgres_changes', 
          { event: '*', schema: 'public', table: 'deseos' },
          () => {
            cargarDeseos()
          }
        )
        .subscribe()

      return () => {
        subscription.unsubscribe()
      }
    }
  }, [vista])

  const cargarDeseos = async () => {
    setLoading(true)
    try {
      const { data, error } = await supabase
        .from('deseos')
        .select('*')
        .order('actualizado_en', { ascending: false })

      if (error) throw error
      // Asegurar que opciones sea un array
      const deseosFormateados = (data || []).map(d => ({
        ...d,
        opciones: Array.isArray(d.opciones) ? d.opciones : []
      }))
      setDeseos(deseosFormateados)
    } catch (error) {
      console.error('Error cargando deseos:', error)
    } finally {
      setLoading(false)
    }
  }

  const agregarDeseo = async (opcion: OpcionRegalo) => {
    try {
      // Verificar si ya existe un registro para este usuario
      const { data: existente, error: errorBuscar } = await supabase
        .from('deseos')
        .select('*')
        .eq('usuario', usuario)
        .single()

      if (errorBuscar && errorBuscar.code !== 'PGRST116') {
        throw errorBuscar
      }

      if (existente) {
        // Si existe, agregar la nueva opción al array (máximo 3)
        const opcionesActuales = Array.isArray(existente.opciones) ? existente.opciones : []
        
        if (opcionesActuales.length >= 3) {
          alert('Ya tienes 3 opciones de regalo. Elimina una antes de agregar otra.')
          return
        }

        const nuevasOpciones = [...opcionesActuales, opcion]

        const { data, error } = await supabase
          .from('deseos')
          .update({ 
            opciones: nuevasOpciones,
            actualizado_en: new Date().toISOString()
          })
          .eq('usuario', usuario)
          .select()

        if (error) throw error
        
        if (data && data[0]) {
          alert(`¡Opción agregada exitosamente! 🎉 (${nuevasOpciones.length}/3)`)
          setVista('menu')
        }
      } else {
        // Si no existe, crear un nuevo registro
        const { data, error } = await supabase
          .from('deseos')
          .insert([{
            usuario: usuario,
            opciones: [opcion],
            actualizado_en: new Date().toISOString()
          }])
          .select()

        if (error) throw error
        
        if (data && data[0]) {
          alert('¡Primera opción agregada exitosamente! 🎉 (1/3)')
          setVista('menu')
        }
      }
    } catch (error) {
      console.error('Error agregando deseo:', error)
      alert('Error al agregar el regalo. Por favor intenta de nuevo.')
    }
  }

  const handleUsuarioSeleccionado = (usuarioSeleccionado: string) => {
    setUsuario(usuarioSeleccionado)
    setVista('menu')
  }

  const handleAgregarRegalo = () => {
    setVista('agregar')
  }

  const handleConsultarRegalos = () => {
    setVista('consultar')
  }

  const handleEditarMisRegalos = () => {
    setVista('misRegalos')
  }

  const handleCambiarUsuario = () => {
    setUsuario('')
    setVista('seleccion')
    setEditandoOpcion(null)
  }

  const actualizarOpcion = async (deseoId: string, indiceOpcion: number, opcionActualizada: OpcionRegalo) => {
    try {
      // Obtener el deseo actual
      const { data: deseoActual, error: errorBuscar } = await supabase
        .from('deseos')
        .select('*')
        .eq('id', deseoId)
        .single()

      if (errorBuscar) throw errorBuscar

      if (!deseoActual) {
        alert('No se encontró el registro a actualizar')
        return
      }

      // Verificar que el usuario es el dueño
      if (deseoActual.usuario !== usuario) {
        alert('No tienes permiso para editar esta opción')
        return
      }

      // Actualizar la opción en el array
      const opciones = Array.isArray(deseoActual.opciones) ? [...deseoActual.opciones] : []
      opciones[indiceOpcion] = opcionActualizada

      // Actualizar en Supabase
      const { data, error } = await supabase
        .from('deseos')
        .update({
          opciones: opciones,
          actualizado_en: new Date().toISOString()
        })
        .eq('id', deseoId)
        .select()

      if (error) throw error

      if (data && data[0]) {
        alert('¡Opción actualizada exitosamente! 🎉')
        setEditandoOpcion(null)
        setVista('menu')
        // Recargar deseos si estamos en la vista de consultar
        if (vista === 'consultar') {
          cargarDeseos()
        }
      }
    } catch (error) {
      console.error('Error actualizando opción:', error)
      alert('Error al actualizar la opción. Por favor intenta de nuevo.')
    }
  }

  const eliminarOpcion = async (deseoId: string, indiceOpcion: number) => {
    if (!confirm('¿Estás seguro de que quieres eliminar esta opción?')) {
      return
    }

    try {
      // Obtener el deseo actual
      const { data: deseoActual, error: errorBuscar } = await supabase
        .from('deseos')
        .select('*')
        .eq('id', deseoId)
        .single()

      if (errorBuscar) throw errorBuscar

      if (!deseoActual) {
        alert('No se encontró el registro')
        return
      }

      // Verificar que el usuario es el dueño
      if (deseoActual.usuario !== usuario) {
        alert('No tienes permiso para eliminar esta opción')
        return
      }

      // Eliminar la opción del array
      const opciones = Array.isArray(deseoActual.opciones) ? [...deseoActual.opciones] : []
      opciones.splice(indiceOpcion, 1)

      // Actualizar en Supabase
      const { data, error } = await supabase
        .from('deseos')
        .update({
          opciones: opciones,
          actualizado_en: new Date().toISOString()
        })
        .eq('id', deseoId)
        .select()

      if (error) throw error

      if (data && data[0]) {
        alert('¡Opción eliminada exitosamente! 🗑️')
        // Recargar deseos si estamos en la vista de consultar
        if (vista === 'consultar') {
          cargarDeseos()
        }
      }
    } catch (error) {
      console.error('Error eliminando opción:', error)
      alert('Error al eliminar la opción. Por favor intenta de nuevo.')
    }
  }

  const handleEditarOpcion = (deseoId: string, indiceOpcion: number, opcion: OpcionRegalo) => {
    setEditandoOpcion({ deseoId, indiceOpcion, opcion })
    setVista('editar')
  }

  const handleVolverMenu = () => {
    setVista('menu')
    setEditandoOpcion(null)
  }

  return (
    <main className="min-h-screen pb-12 relative">
      <Snowflakes />
      
      {vista === 'seleccion' && (
        <SeleccionUsuario onUsuarioSeleccionado={handleUsuarioSeleccionado} />
      )}

      {vista === 'menu' && (
        <>
          <Header />
          <MenuPrincipal
            usuario={usuario}
            onAgregarRegalo={handleAgregarRegalo}
            onConsultarRegalos={handleConsultarRegalos}
            onEditarMisRegalos={handleEditarMisRegalos}
            onCambiarUsuario={handleCambiarUsuario}
          />
        </>
      )}

      {vista === 'agregar' && (
        <FormularioConOpcionesActuales
          usuario={usuario}
          onSubmit={agregarDeseo}
          onCancelar={handleVolverMenu}
        />
      )}

      {vista === 'consultar' && (
        <div className="container mx-auto px-4 max-w-6xl pt-8">
          <Header />
          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin text-6xl">🎄</div>
              <p className="mt-4 text-xl text-gray-600">Cargando regalos...</p>
            </div>
          ) : (
            <ListaDeseos 
              deseos={deseos} 
              usuarioActual={usuario}
              onVolver={handleVolverMenu}
              onEditarOpcion={handleEditarOpcion}
              onEliminarOpcion={eliminarOpcion}
            />
          )}
        </div>
      )}

      {vista === 'misRegalos' && (
        <div className="container mx-auto px-4 max-w-6xl pt-8">
          <Header />
          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin text-6xl">🎄</div>
              <p className="mt-4 text-xl text-gray-600">Cargando tus regalos...</p>
            </div>
          ) : (
            <ListaDeseos 
              deseos={deseos.filter(d => d.usuario === usuario)} 
              usuarioActual={usuario}
              onVolver={handleVolverMenu}
              onEditarOpcion={handleEditarOpcion}
              onEliminarOpcion={eliminarOpcion}
              mostrarSoloMios={true}
            />
          )}
        </div>
      )}

      {vista === 'editar' && editandoOpcion && (
        <FormularioEdicion
          usuario={usuario}
          deseoId={editandoOpcion.deseoId}
          indiceOpcion={editandoOpcion.indiceOpcion}
          opcionInicial={editandoOpcion.opcion}
          onSubmit={actualizarOpcion}
          onCancelar={handleVolverMenu}
        />
      )}
    </main>
  )
}
