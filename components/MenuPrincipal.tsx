'use client'

interface MenuPrincipalProps {
  usuario: string
  onAgregarRegalo: () => void
  onConsultarRegalos: () => void
  onEditarMisRegalos: () => void
  onCambiarUsuario: () => void
}

export default function MenuPrincipal({
  usuario,
  onAgregarRegalo,
  onConsultarRegalos,
  onEditarMisRegalos,
  onCambiarUsuario,
}: MenuPrincipalProps) {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="card-navidad max-w-2xl w-full text-center">
        <div className="mb-6">
          <h2 className="text-4xl font-bold mb-2 text-red-600">
            ¡Hola, {usuario}! 🎄
          </h2>
          <button
            onClick={onCambiarUsuario}
            className="text-sm text-gray-600 hover:text-red-600 underline"
          >
            Cambiar de usuario
          </button>
        </div>
        
        <p className="text-xl text-gray-700 mb-8">
          ¿Qué te gustaría hacer?
        </p>
        
        <div className="space-y-4">
          <button
            onClick={onAgregarRegalo}
            className="btn-navidad w-full text-xl py-4"
          >
            ➕ Agregar Mi Regalo
          </button>
          
          <button
            onClick={onEditarMisRegalos}
            className="px-6 py-4 rounded-lg font-semibold text-white w-full text-xl transition-all duration-300 transform hover:scale-105 active:scale-95"
            style={{
              background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
              boxShadow: '0 4px 15px rgba(245, 158, 11, 0.3)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = '0 6px 20px rgba(245, 158, 11, 0.4)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = '0 4px 15px rgba(245, 158, 11, 0.3)'
            }}
          >
            ✏️ Editar Mis Regalos
          </button>
          
          <button
            onClick={onConsultarRegalos}
            className="btn-navidad-verde w-full text-xl py-4"
          >
            👀 Consultar Regalos
          </button>
        </div>
      </div>
    </div>
  )
}

