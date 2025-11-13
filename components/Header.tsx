'use client'

export default function Header() {
  return (
    <header className="text-center py-8 px-4 relative">
      <div className="inline-block animate-float">
        <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-red-600 via-green-600 to-red-600 bg-clip-text text-transparent">
          🎄 Navidad Flores 2025 🎄
        </h1>
      </div>
      <p className="text-xl md:text-2xl text-gray-700 mt-4 font-semibold">
        Comparte tus deseos navideños con la familia
      </p>
      <div className="flex justify-center gap-4 mt-6 text-4xl">
        <span className="animate-sparkle">✨</span>
        <span className="animate-sparkle" style={{ animationDelay: '0.5s' }}>⭐</span>
        <span className="animate-sparkle" style={{ animationDelay: '1s' }}>✨</span>
      </div>
    </header>
  )
}

