import { useEffect, useMemo, useState } from "react"

interface TypingProps {
  text: string
  duration?: number
  inView: boolean
  reverse?: boolean
  delay?: number
}

export default function TypingText({
  text,
  duration = 0.05,
  inView = true,
  reverse = false,
  delay = 0,
}: TypingProps) {
  const letters = useMemo(() => text.split("").map((c) => (c === " " ? "\u00A0" : c)), [text])
  const [reduceMotion, setReduceMotion] = useState(false)

  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)")
    const onChange = (e: MediaQueryListEvent) => setReduceMotion(e.matches)
    setReduceMotion(mql.matches)
    mql.addEventListener("change", onChange)
    return () => mql.removeEventListener("change", onChange)
  }, [])

  return (
    <span className="inline-block overflow-hidden" aria-label={text}>
      {letters.map((letter, i) => {
        const step = reverse ? letters.length - i - 1 : i
        const visible = inView || reduceMotion
        return (
          <span
            key={`${i}-${letter}`}
            aria-hidden="true"
            className="inline-block transition-[opacity,transform] duration-200 ease-out"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translate3d(0,0,0)" : "translate3d(0,0.25em,0)",
              transitionDelay: visible && !reduceMotion ? `${delay * 1000 + step * duration * 1000}ms` : "0ms",
            }}
          >
            {letter}
          </span>
        )
      })}
    </span>
  )
}
