"use client"

import { useEffect, useState } from "react"

interface Petal {
  id: number
  left: number
  size: number
  delay: number
  duration: number
  opacity: number
  hue: number
}

export function RosePetals() {
  const [petals, setPetals] = useState<Petal[]>([])

  useEffect(() => {
    const generated: Petal[] = Array.from({ length: 12 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: Math.random() * 16 + 12,
      delay: Math.random() * 10,
      duration: Math.random() * 8 + 8,
      opacity: Math.random() * 0.3 + 0.1,
      hue: 340 + Math.random() * 20,
    }))
    setPetals(generated)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      {petals.map((petal) => (
        <div
          key={petal.id}
          className="absolute"
          style={{
            left: `${petal.left}%`,
            top: "-20px",
            opacity: petal.opacity,
            animation: `float-petal ${petal.duration}s ease-in-out ${petal.delay}s infinite`,
          }}
        >
          <svg
            width={petal.size}
            height={petal.size}
            viewBox="0 0 24 24"
            fill={`hsl(${petal.hue}, 70%, 60%)`}
          >
            <ellipse cx="12" cy="14" rx="6" ry="10" />
          </svg>
        </div>
      ))}
    </div>
  )
}
