'use client'

import { USUARIOS } from '@/lib/supabase'

interface SeleccionUsuarioProps {
  onUsuarioSeleccionado: (usuario: string) => void
}

export default function SeleccionUsuario({ onUsuarioSeleccionado }: SeleccionUsuarioProps) {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="card-navidad max-w-2xl w-full text-center">
        <h2 className="text-4xl font-bold mb-6 text-red-600">
          🎄 Navidad Flores 2025 🎄
        </h2>
        <p className="text-xl text-gray-700 mb-8">
          Selecciona tu nombre para continuar
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {USUARIOS.map((usuario) => (
            <button
              key={usuario}
              onClick={() => onUsuarioSeleccionado(usuario)}
              className="btn-navidad-verde text-sm py-3 px-4 hover:scale-105 transition-transform"
            >
              {usuario}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

