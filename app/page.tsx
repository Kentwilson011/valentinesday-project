"use client"

import { useState } from "react"
import { FloatingHearts } from "@/components/floating-hearts"
import { RosePetals } from "@/components/rose-petals"
import { Envelope } from "@/components/envelope"
import { ValentineQuestion } from "@/components/valentine-question"
import { LoveLetter } from "@/components/love-letter"
import { ConfettiHearts } from "@/components/confetti-hearts"

type Stage = "intro" | "envelope" | "question" | "letter"

export default function Page() {
  const [stage, setStage] = useState<Stage>("intro")
  const [showConfetti, setShowConfetti] = useState(false)

  const handleIntroComplete = () => {
    setStage("envelope")
  }

  const handleEnvelopeOpen = () => {
    setStage("question")
  }

  const handleYes = () => {
    setShowConfetti(true)
    setTimeout(() => {
      setStage("letter")
    }, 400)
  }

  return (
    <main className="relative min-h-screen overflow-hidden flex items-center justify-center p-4 md:p-8">
      {/* Romantic gradient background */}
      <div
        className="fixed inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse at 20% 50%, hsl(346, 60%, 15%) 0%, transparent 50%), radial-gradient(ellipse at 80% 50%, hsl(340, 50%, 12%) 0%, transparent 50%), radial-gradient(ellipse at 50% 100%, hsl(36, 40%, 12%) 0%, transparent 40%), hsl(348, 60%, 8%)",
        }}
        aria-hidden="true"
      />

      {/* Floating hearts background */}
      <FloatingHearts />

      {/* Rose petals */}
      <RosePetals />

      {/* Vignette overlay */}
      <div
        className="fixed inset-0 z-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.4) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Confetti on yes */}
      {showConfetti && <ConfettiHearts />}

      {/* Main content */}
      <div className="relative z-10 w-full max-w-xl mx-auto">
        {/* Intro / Title Screen */}
        {stage === "intro" && (
          <div className="flex flex-col items-center gap-8 text-center">
            {/* Rose icon */}
            <div
              className="text-primary"
              style={{ animation: "scale-in 1s ease-out" }}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-14 h-14 md:w-20 md:h-20 mx-auto">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </div>

            {/* Site name */}
            <h1
              className="font-cursive text-5xl md:text-7xl lg:text-8xl text-primary"
              style={{ animation: "title-reveal 1.5s ease-out 0.3s both" }}
            >
              From My Heart to Yours
            </h1>

            {/* Subtitle */}
            <p
              className="text-muted-foreground font-serif text-lg md:text-xl italic max-w-md text-balance"
              style={{ animation: "fade-in-up 1s ease-out 1s both" }}
            >
              A little something from the heart, made just for you...
            </p>

            {/* Divider */}
            <div
              className="flex items-center gap-3"
              style={{ animation: "fade-in-up 1s ease-out 1.5s both" }}
            >
              <div className="h-px w-12 bg-primary opacity-40" />
              <svg viewBox="0 0 24 24" fill="hsl(346, 77%, 52%)" className="w-4 h-4 opacity-60">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
              <div className="h-px w-12 bg-primary opacity-40" />
            </div>

            {/* Enter button */}
            <button
              onClick={handleIntroComplete}
              className="px-10 py-4 bg-primary text-primary-foreground font-serif text-lg md:text-xl rounded-full transition-all duration-300 hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              style={{
                animation: "fade-in-up 1s ease-out 2s both, pulse-glow 2.5s ease-in-out 3s infinite",
              }}
            >
              Open My Heart
            </button>
          </div>
        )}

        {/* Envelope Stage */}
        {stage === "envelope" && <Envelope onOpen={handleEnvelopeOpen} />}

        {/* Question Stage */}
        {stage === "question" && <ValentineQuestion onYes={handleYes} />}

        {/* Love Letter Stage */}
        {stage === "letter" && <LoveLetter />}
      </div>
    </main>
  )
}
