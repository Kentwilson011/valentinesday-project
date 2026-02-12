"use client"

import { useState, useCallback, useRef, useEffect } from "react"

interface ValentineQuestionProps {
  onYes: () => void
}

const tryAgainMessages = [
  "Try again, please.",
  "Are you sure? Try again!",
  "Nope! Click the right one.",
  "My heart says try again...",
  "You're breaking my heart!",
  "Please reconsider...",
  "That's not the answer I hoped for!",
  "One more chance?",
]

export function ValentineQuestion({ onYes }: ValentineQuestionProps) {
  const [noCount, setNoCount] = useState(0)
  const [noMessage, setNoMessage] = useState("")
  const [noPosition, setNoPosition] = useState<{ top: string; left: string } | null>(null)
  const [isShaking, setIsShaking] = useState(false)
  const [yesScale, setYesScale] = useState(1)
  const containerRef = useRef<HTMLDivElement>(null)

  const handleNo = useCallback(() => {
    setNoCount((prev) => prev + 1)
    setNoMessage(tryAgainMessages[noCount % tryAgainMessages.length])
    setIsShaking(true)
    setTimeout(() => setIsShaking(false), 500)

    // Make Yes button grow bigger each time No is clicked
    setYesScale((prev) => Math.min(prev + 0.15, 2))

    // Move No button to random position
    if (containerRef.current) {
      const container = containerRef.current.getBoundingClientRect()
      const maxTop = container.height - 60
      const maxLeft = container.width - 120
      setNoPosition({
        top: `${Math.max(0, Math.random() * maxTop)}px`,
        left: `${Math.max(0, Math.random() * maxLeft)}px`,
      })
    }
  }, [noCount])

  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <div
      className="flex flex-col items-center gap-6"
      style={{ animation: mounted ? "fade-in-up 0.8s ease-out" : undefined, opacity: mounted ? 1 : 0 }}
    >
      {/* Big heart icon */}
      <div
        style={{ animation: "heartbeat 1.5s ease-in-out infinite" }}
        className="text-primary"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-16 h-16 md:w-20 md:h-20">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      </div>

      {/* Question */}
      <h2
        className="font-cursive text-3xl md:text-5xl lg:text-6xl text-primary text-center text-balance leading-relaxed"
        style={{ animation: isShaking ? "wiggle 0.5s ease-in-out" : undefined }}
      >
        Will you be my Valentine?
      </h2>

      {/* Try again message */}
      {noMessage && (
        <p
          className="text-accent font-serif italic text-lg md:text-xl text-center"
          style={{ animation: "fade-in-up 0.4s ease-out" }}
          key={noCount}
        >
          {noMessage}
        </p>
      )}

      {/* Buttons area */}
      <div
        ref={containerRef}
        className="relative w-full min-h-[160px] md:min-h-[200px] flex items-center justify-center"
      >
        {/* Yes button */}
        <button
          onClick={onYes}
          className="absolute z-10 px-8 py-3 md:px-12 md:py-4 bg-primary text-primary-foreground font-serif font-bold text-lg md:text-xl rounded-full transition-all duration-300 hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          style={{
            transform: `scale(${yesScale})`,
            animation: "pulse-glow 2s ease-in-out infinite",
            left: "50%",
            top: "50%",
            marginLeft: `${-60 * yesScale}px`,
            marginTop: `${-24 * yesScale}px`,
          }}
          aria-label="Yes, I will be your Valentine"
        >
          Yes
        </button>

        {/* No button */}
        <button
          onClick={handleNo}
          className="absolute z-20 px-6 py-2.5 md:px-8 md:py-3 bg-secondary text-secondary-foreground font-serif text-base md:text-lg rounded-full transition-all duration-200 hover:bg-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          style={{
            ...(noPosition
              ? { top: noPosition.top, left: noPosition.left }
              : { top: "50%", left: "calc(50% + 80px)", marginTop: "-20px" }),
            transition: "top 0.3s ease-out, left 0.3s ease-out",
          }}
          aria-label="No, decline Valentine"
        >
          No
        </button>
      </div>

      {/* Attempt counter */}
      {noCount > 0 && (
        <p className="text-muted-foreground text-sm font-serif">
          {"You've said no "}
          <span className="text-primary font-bold">{noCount}</span>
          {noCount === 1 ? " time" : " times"}
          {" ... but love is patient"}
        </p>
      )}
    </div>
  )
}
