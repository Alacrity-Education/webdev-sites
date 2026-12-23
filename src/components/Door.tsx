'use client'

import React, { useEffect, useState } from 'react'
import type { Media } from '@/types'

/** One door in two photos taken from the same spot. The closed photo is cut into its two leaves, which
 *  swing on their hinges over the open one. It opens once by itself, then the button works it. */
export function Door({ closed, opened }: { closed: Media; opened: Media }) {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setTimeout(() => setOpen(true), 1200)
    return () => clearTimeout(t)
  }, [])
  const size = { width: closed.width, height: closed.height }
  return (
    <figure className="door" data-open={open || undefined}>
      <div className="door-view">
        {/* eslint-disable @next/next/no-img-element */}
        <img alt={open ? opened.alt : closed.alt} src={opened.url} {...size} />
        <img alt="" className="door-wall" fetchPriority="high" src={closed.url} {...size} />
        <img alt="" className="door-leaf door-left" src={closed.url} {...size} />
        <img alt="" className="door-leaf door-right" src={closed.url} {...size} />
        {/* eslint-enable @next/next/no-img-element */}
      </div>
      <button className="btn door-button" onClick={() => setOpen(!open)} type="button">
        {open ? 'Închideți ușa' : 'Deschideți ușa'}
      </button>
    </figure>
  )
}
