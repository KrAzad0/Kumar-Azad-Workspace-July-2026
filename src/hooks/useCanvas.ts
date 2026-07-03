import { RefObject, useEffect, useState } from 'react'

/**
 * Keeps a <canvas> element's backing store sized for devicePixelRatio and
 * reports its CSS size so draw code can work in logical pixels.
 */
export function useResizeCanvas(ref: RefObject<HTMLCanvasElement>) {
  const [size, setSize] = useState({ width: 0, height: 0 })

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver((entries) => {
      const entry = entries[0]
      const cssW = Math.max(1, Math.floor(entry.contentRect.width))
      const cssH = Math.max(1, Math.floor(entry.contentRect.height))
      const dpr = window.devicePixelRatio || 1
      el.width = Math.floor(cssW * dpr)
      el.height = Math.floor(cssH * dpr)
      const ctx = el.getContext('2d')
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      setSize({ width: cssW, height: cssH })
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [ref])

  return size
}
