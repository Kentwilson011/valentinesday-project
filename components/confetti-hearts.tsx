"use client"

import { useEffect, useState } from "react"

interface ConfettiPiece {
  id: number
  left: number
  size: number
  delay: number
  duration: number
  color: string
  type: "heart" | "star" | "circle"
  rotation: number
}

const colors = [
  "hsl(346, 77%, 52%)",
  "hsl(340, 60%, 65%)",
  "hsl(36, 80%, 55%)",
  "hsl(346, 77%, 40%)",
  "hsl(340, 80%, 75%)",
  "hsl(0, 0%, 100%)",
]

export function ConfettiHearts() {
  const [pieces, setPieces] = useState<ConfettiPiece[]>([])

  useEffect(() => {
    const generated: ConfettiPiece[] = Array.from({ length: 40 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: Math.random() * 14 + 8,
      delay: Math.random() * 2,
      duration: Math.random() * 3 + 2,
      color: colors[Math.floor(Math.random() * colors.length)],
      type: (["heart", "star", "circle"] as const)[Math.floor(Math.random() * 3)],
      rotation: Math.random() * 360,
    }))
    setPieces(generated)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-50" aria-hidden="true">
      {pieces.map((piece) => (
        <div
          key={piece.id}
          className="absolute"
          style={{
            left: `${piece.left}%`,
            top: "-20px",
            animation: `confetti-fall ${piece.duration}s ease-in ${piece.delay}s forwards`,
          }}
        >
          {piece.type === "heart" ? (
            <svg
              viewBox="0 0 24 24"
              fill={piece.color}
              width={piece.size}
              height={piece.size}
              style={{ transform: `rotate(${piece.rotation}deg)` }}
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          ) : piece.type === "star" ? (
            <svg
              viewBox="0 0 24 24"
              fill={piece.color}
              width={piece.size}
              height={piece.size}
              style={{ transform: `rotate(${piece.rotation}deg)` }}
            >
              <polygon points="12,2 15,10 24,10 17,15 19,24 12,19 5,24 7,15 0,10 9,10" />
            </svg>
          ) : (
            <div
              style={{
                width: piece.size,
                height: piece.size,
                borderRadius: "50%",
                backgroundColor: piece.color,
                transform: `rotate(${piece.rotation}deg)`,
              }}
            />
          )}
        </div>
      ))}
    </div>
  )
}
