"use client"

import { useState, useEffect } from "react"

export function LoveLetter() {
  const [visible, setVisible] = useState(false)
  const [lineIndex, setLineIndex] = useState(0)

  const letterLines = [
  "Heyy, Clouwy!",
  "",
  "First of all, I just want to be honest with you.",
  "I really enjoy talking to you",
  "and being around you since the day we met.",
  "",
  "Honestly, I was too scared to tell you this from the start.",
  "But today, I want to take the courage",
  "to finally say this to you.",
  "",
  "I dont know you a lot pa, but I know already every small detailed about you!",
  "but I truly love the idea of knowing you more.",
  "That’s why I’m really glad that I met you.",
  "",
  "And now… tomorrow is Valentine’s Day.",
  "",
  "Just a day to celebrate us",
  "and enjoy each other’s company.",
  "",
  "It would honestly mean so much to me",
  "to spend that day with you.",
  "",
  "And I really appreciate you say yes to me. 💕",
  "",
  "With sincerity,",
  "Your Secret Admirer",
]
  useEffect(() => {
    setVisible(true)
    const interval = setInterval(() => {
      setLineIndex((prev) => {
        if (prev >= letterLines.length - 1) {
          clearInterval(interval)
          return prev
        }
        return prev + 1
      })
    }, 200)
    return () => clearInterval(interval)
  }, [letterLines.length])

  return (
    <div
      className="flex flex-col items-center gap-8 w-full max-w-lg mx-auto px-4"
      style={{
        animation: visible ? "scale-in 0.8s ease-out" : undefined,
        opacity: visible ? 1 : 0,
      }}
    >
      {/* Success header */}
      <div className="text-center">
        <div
          className="inline-block text-primary mb-4"
          style={{ animation: "heartbeat 1.5s ease-in-out infinite" }}
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12 md:w-16 md:h-16 mx-auto">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </div>
        <h2 className="font-cursive text-4xl md:text-6xl text-primary text-balance">
          You said Yes!
        </h2>
        <p className="text-accent font-serif text-lg mt-2 italic">
          I knew you would...
        </p>
      </div>

      {/* The letter */}
      <div
        className="relative w-full rounded-lg overflow-hidden"
        style={{
          background: "linear-gradient(145deg, hsl(40, 50%, 95%), hsl(40, 40%, 88%))",
          boxShadow: "0 20px 60px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.5)",
        }}
      >
        {/* Decorative top border */}
        <div className="h-2 w-full bg-primary opacity-60" />

        {/* Letter content */}
        <div className="p-6 md:p-10">
          {/* Decorative corner hearts */}
          <div className="absolute top-4 right-4 text-primary opacity-20">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>

          <div className="space-y-0">
            {letterLines.map((line, i) => (
              <p
                key={i}
                className={`transition-all duration-500 font-serif leading-relaxed ${
                  i === 0 || i === letterLines.length - 1 || i === letterLines.length - 2
                    ? "font-cursive text-xl md:text-2xl text-[hsl(346,77%,35%)]"
                    : "text-sm md:text-base text-[hsl(348,30%,25%)]"
                } ${line === "" ? "h-4" : ""}`}
                style={{
                  opacity: i <= lineIndex ? 1 : 0,
                  transform: i <= lineIndex ? "translateY(0)" : "translateY(10px)",
                  transition: `opacity 0.5s ease ${i * 0.05}s, transform 0.5s ease ${i * 0.05}s`,
                }}
              >
                {line || "\u00A0"}
              </p>
            ))}
          </div>

          {/* Wax seal at bottom */}
          <div className="flex justify-end mt-6">
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center shadow-lg"
              style={{
                background: "radial-gradient(circle at 35% 35%, hsl(346, 77%, 52%), hsl(346, 77%, 30%))",
                opacity: lineIndex >= letterLines.length - 1 ? 1 : 0,
                transition: "opacity 0.8s ease",
              }}
            >
              <svg viewBox="0 0 24 24" fill="hsl(40, 50%, 95%)" className="w-7 h-7">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Decorative bottom border */}
        <div className="h-2 w-full bg-primary opacity-60" />
      </div>

      {/* Footer message */}
      <p
        className="text-muted-foreground text-sm font-serif text-center"
        style={{
          opacity: lineIndex >= letterLines.length - 1 ? 1 : 0,
          transition: "opacity 1s ease",
          animation: lineIndex >= letterLines.length - 1 ? "bounce-soft 2s ease-in-out infinite" : undefined,
        }}
      >
        Sealed with a kiss, just for you
      </p>
    </div>
  )
}
