import { useCallback, useRef, useState } from "react"

type Options = {
  threshold?: number | number[]
  rootMargin?: string
  once?: boolean
}

export function useInView<T extends Element = HTMLElement>({
  threshold = 0,
  rootMargin,
  once = false,
}: Options = {}) {
  const observerRef = useRef<IntersectionObserver | null>(null)
  const [inView, setInView] = useState(false)

  const observe = useCallback(
    (node: T | null) => {
      observerRef.current?.disconnect()
      observerRef.current = null
      if (!node) return

      observerRef.current = new IntersectionObserver(
        ([entry]) => {
          const visible = entry.isIntersecting
          setInView(visible)
          if (visible && once) {
            observerRef.current?.disconnect()
            observerRef.current = null
          }
        },
        { threshold, rootMargin }
      )
      observerRef.current.observe(node)
    },
    [threshold, rootMargin, once]
  )

  return { observe, inView }
}
