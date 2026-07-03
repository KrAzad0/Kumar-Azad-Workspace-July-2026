import katex from 'katex'
import { useMemo } from 'react'

function render(tex: string, displayMode: boolean): string {
  try {
    return katex.renderToString(tex, { displayMode, throwOnError: false })
  } catch {
    return tex
  }
}

/** Inline math, e.g. <TeX>{'\\hat H \\psi = E \\psi'}</TeX> */
export function TeX({ children }: { children: string }) {
  const html = useMemo(() => render(children, false), [children])
  return <span dangerouslySetInnerHTML={{ __html: html }} />
}

/** Centered display/block math. */
export function BlockTeX({ children }: { children: string }) {
  const html = useMemo(() => render(children, true), [children])
  return <div className="my-4 text-center" dangerouslySetInnerHTML={{ __html: html }} />
}
