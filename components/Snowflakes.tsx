'use client'

import { useEffect, useState } from 'react'

export default function Snowflakes() {
  const [snowflakes, setSnowflakes] = useState<number[]>([])

  useEffect(() => {
    // Crear 50 copos de nieve
    setSnowflakes(Array.from({ length: 50 }, (_, i) => i))
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {snowflakes.map((index) => (
        <div
          key={index}
          className="snowflake"
          style={{
            left: `${Math.random() * 100}%`,
            animationDuration: `${Math.random() * 3 + 2}s`,
            animationDelay: `${Math.random() * 2}s`,
            opacity: Math.random() * 0.5 + 0.5,
          }}
        >
          ❄
        </div>
      ))}
    </div>
  )
}

