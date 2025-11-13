'use client'

import { useState } from 'react'
import { Deseo, USUARIOS } from '@/lib/supabase'

interface ListaDeseosProps {
  deseos: Deseo[]
  usuarioActual: string
  onVolver: () => void
  onEditarOpcion: (deseoId: string, indiceOpcion: number, opcion: any) => void
  onEliminarOpcion: (deseoId: string, indiceOpcion: number) => void
  mostrarSoloMios?: boolean
}

export default function ListaDeseos({ 
  deseos, 
  usuarioActual,
  onVolver, 
  onEditarOpcion,
  onEliminarOpcion,
  mostrarSoloMios = false
}: ListaDeseosProps) {
  const [filtroUsuario, setFiltroUsuario] = useState<string>('TODOS')

  const deseosFiltrados = mostrarSoloMios
    ? deseos // Ya vienen filtrados desde el padre
    : filtroUsuario === 'TODOS' 
      ? deseos 
      : deseos.filter(d => d.usuario === filtroUsuario)

  if (deseos.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">🎁</div>
        <p className="text-xl text-gray-600 mb-6">
          Aún no hay regalos. ¡Sé el primero en agregar uno!
        </p>
        <button onClick={onVolver} className="btn-navidad">
          ← Volver al Menú
        </button>
      </div>
    )
  }

  return (
    <div>
      <div className="mb-6 flex flex-col md:flex-row gap-4 items-center justify-between">
        {!mostrarSoloMios && (
          <div className="flex-1">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Filtrar por persona:
            </label>
            <select
              value={filtroUsuario}
              onChange={(e) => setFiltroUsuario(e.target.value)}
              className="w-full md:w-auto px-4 py-2 border-2 border-red-200 rounded-lg focus:outline-none focus:border-red-500"
            >
              <option value="TODOS">👥 Ver Todos</option>
              {USUARIOS.map((usuario) => (
                <option key={usuario} value={usuario}>
                  {usuario}
                </option>
              ))}
            </select>
          </div>
        )}
        {mostrarSoloMios && (
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-red-600">
              ✏️ Mis Regalos
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Edita o elimina tus opciones de regalo
            </p>
          </div>
        )}
        <button onClick={onVolver} className="btn-navidad-verde">
          ← Volver al Menú
        </button>
      </div>

      {deseosFiltrados.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🔍</div>
          <p className="text-xl text-gray-600">
            No hay regalos para {filtroUsuario}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {deseosFiltrados.map((deseo) => {
            const opciones = Array.isArray(deseo.opciones) ? deseo.opciones : []
            return (
              <div
                key={deseo.id}
                className="card-navidad hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="text-3xl">🎄</div>
                  <div>
                    <h3 className="text-2xl font-bold text-red-600">{deseo.usuario}</h3>
                    <p className="text-sm text-gray-500">
                      {opciones.length} {opciones.length === 1 ? 'opción' : 'opciones'}
                    </p>
                  </div>
                </div>

                {opciones.length === 0 ? (
                  <p className="text-gray-500 italic">Sin opciones aún</p>
                ) : (
                  <div className="space-y-4">
                    {opciones.map((opcion, index) => (
                      <div
                        key={index}
                        className="border-2 border-green-200 rounded-lg p-4 bg-green-50"
                      >
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <span className="text-lg font-bold text-green-700">
                            Opción {index + 1}
                          </span>
                          {usuarioActual === deseo.usuario && (
                            <div className="flex gap-2">
                              <button
                                onClick={() => onEditarOpcion(deseo.id!, index, opcion)}
                                className="text-blue-600 hover:text-blue-800 text-sm font-semibold px-2 py-1 rounded hover:bg-blue-50 transition-colors"
                                title="Editar opción"
                              >
                                ✏️ Editar
                              </button>
                              <button
                                onClick={() => onEliminarOpcion(deseo.id!, index)}
                                className="text-red-600 hover:text-red-800 text-sm font-semibold px-2 py-1 rounded hover:bg-red-50 transition-colors"
                                title="Eliminar opción"
                              >
                                🗑️ Eliminar
                              </button>
                            </div>
                          )}
                        </div>

                        {opcion.descripcion && (
                          <p className="text-gray-700 mb-3 leading-relaxed">
                            {opcion.descripcion}
                          </p>
                        )}

                        {opcion.imagen_url && (
                          <div className="mb-3 rounded-lg overflow-hidden border-2 border-green-200">
                            <img
                              src={opcion.imagen_url}
                              alt={opcion.descripcion || `Imagen opción ${index + 1}`}
                              className="w-full h-40 object-cover"
                              onError={(e) => {
                                e.currentTarget.style.display = 'none'
                              }}
                            />
                          </div>
                        )}

                        {opcion.url_producto && (
                          <a
                            href={opcion.url_producto}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-navidad-verde text-sm inline-block"
                          >
                            🔗 Ver Producto
                          </a>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {deseo.actualizado_en && (
                  <p className="text-xs text-gray-500 mt-4">
                    Actualizado el {new Date(deseo.actualizado_en).toLocaleDateString('es-ES', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    })}
                  </p>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
