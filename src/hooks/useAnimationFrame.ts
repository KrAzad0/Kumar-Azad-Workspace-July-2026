import { useEffect, useRef } from 'react'

/** Runs `callback(dtSeconds)` on every animation frame while `running` is true. */
export function useAnimationFrame(callback: (dt: number) => void, running: boolean) {
  const callbackRef = useRef(callback)
  callbackRef.current = callback
  const lastRef = useRef<number | null>(null)
  const rafRef = useRef<number>(0)

  useEffect(() => {
    if (!running) {
      lastRef.current = null
      return
    }
    const tick = (t: number) => {
      if (lastRef.current !== null) {
        const dt = Math.min((t - lastRef.current) / 1000, 1 / 20)
        callbackRef.current(dt)
      }
      lastRef.current = t
      rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [running])
}
