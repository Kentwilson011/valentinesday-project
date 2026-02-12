"use client"

import { useState } from "react"

interface EnvelopeProps {
  onOpen: () => void
}

export function Envelope({ onOpen }: EnvelopeProps) {
  const [isOpening, setIsOpening] = useState(false)
  const [isOpen, setIsOpen] = useState(false)

  const handleClick = () => {
    if (isOpen) return
    setIsOpening(true)
    setTimeout(() => {
      setIsOpen(true)
      setTimeout(() => {
        onOpen()
      }, 600)
    }, 800)
  }

  return (
    <div className="flex flex-col items-center gap-6">
      <h1
        className="font-cursive text-4xl md:text-6xl text-primary text-center"
        style={{ animation: "fade-in-up 1s ease-out" }}
      >
        You Have a Special Letter
      </h1>

      <p
        className="text-muted-foreground text-base md:text-lg text-center font-serif italic"
        style={{ animation: "fade-in-up 1s ease-out 0.3s both" }}
      >
        Someone has something to tell you...
      </p>

      <button
        onClick={handleClick}
        className="relative mt-4 cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-lg"
        style={{ animation: "fade-in-up 1s ease-out 0.6s both" }}
        aria-label="Open the envelope to read the Valentine message"
      >
        {/* Envelope body */}
        <div
          className="relative w-64 h-44 md:w-80 md:h-52 rounded-lg overflow-hidden transition-transform duration-300 group-hover:scale-105"
          style={{
            animation: !isOpening ? "bounce-soft 2s ease-in-out infinite" : undefined,
          }}
        >
          {/* Envelope back */}
          <div className="absolute inset-0 bg-[hsl(36,80%,55%)] rounded-lg shadow-2xl" />

          {/* Letter peeking out */}
          <div
            className="absolute left-3 right-3 bg-[hsl(40,50%,95%)] rounded-t-md transition-all duration-700 ease-out"
            style={{
              bottom: "8px",
              height: isOpen ? "120%" : "70%",
              transform: isOpen ? "translateY(-40px)" : "translateY(0)",
            }}
          >
            <div className="p-3 pt-4">
              <div className="w-8 h-8 mx-auto mb-2">
                <svg viewBox="0 0 24 24" fill="hsl(346, 77%, 52%)" className="w-full h-full">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              </div>
              <div className="space-y-1.5 px-2">
                <div className="h-1.5 bg-[hsl(346,40%,80%)] rounded-full w-full" />
                <div className="h-1.5 bg-[hsl(346,40%,80%)] rounded-full w-4/5" />
                <div className="h-1.5 bg-[hsl(346,40%,80%)] rounded-full w-3/5" />
              </div>
            </div>
          </div>

          {/* Envelope front (bottom half) */}
          <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-[hsl(36,75%,50%)] rounded-b-lg z-10" />

          {/* Envelope flap */}
          <div
            className="absolute top-0 left-0 right-0 z-20 transition-all duration-800"
            style={{
              transformOrigin: "top center",
              transform: isOpening ? "rotateX(180deg)" : "rotateX(0deg)",
              transition: "transform 0.8s ease-in-out",
            }}
          >
            <svg viewBox="0 0 320 100" className="w-full" preserveAspectRatio="none">
              <polygon
                points="0,0 320,0 160,100"
                fill="hsl(36, 70%, 48%)"
              />
            </svg>
          </div>

          {/* Wax seal */}
          <div
            className="absolute z-30 w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center shadow-lg transition-all duration-500"
            style={{
              top: "50%",
              left: "50%",
              transform: `translate(-50%, -50%) ${isOpening ? "scale(0)" : "scale(1)"}`,
              background: "radial-gradient(circle at 35% 35%, hsl(346, 77%, 52%), hsl(346, 77%, 35%))",
            }}
          >
            <svg viewBox="0 0 24 24" fill="hsl(40, 50%, 95%)" className="w-5 h-5 md:w-6 md:h-6">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>
        </div>

        {/* Click to open text */}
        {!isOpening && (
          <p className="text-accent text-sm mt-4 font-serif tracking-wider animate-pulse text-center">
            Click to open
          </p>
        )}
      </button>

      {/* Sparkles around envelope */}
      {!isOpening && (
        <div className="absolute pointer-events-none" aria-hidden="true">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 text-accent"
              style={{
                top: `${30 + Math.sin(i * 60 * Math.PI / 180) * 120}px`,
                left: `${-10 + Math.cos(i * 60 * Math.PI / 180) * 160}px`,
                animation: `sparkle 2s ease-in-out ${i * 0.3}s infinite`,
              }}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
                <polygon points="12,2 15,10 24,10 17,15 19,24 12,19 5,24 7,15 0,10 9,10" />
              </svg>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
