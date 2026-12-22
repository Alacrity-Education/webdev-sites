'use client'
import React, { useEffect, useRef, useState } from 'react'

/** A photo linked from the company's website. If it does not load, the coloured ground behind it stays. */
export const Img: React.FC<{ src: string; alt: string; eager?: boolean }> = ({ src, alt, eager }) => {
  const [failed, setFailed] = useState(false)
  const img = useRef<HTMLImageElement>(null)
  const ground = useRef<HTMLSpanElement>(null)
  // The photo can fail before React is ready to hear it.
  useEffect(() => {
    const i = img.current
    if (i?.complete && i.naturalWidth === 0 && i.currentSrc) setFailed(true)
  }, [])
  // A gallery photo that is gone takes its caption with it; a swatch keeps its colour.
  useEffect(() => {
    if (failed) ground.current?.closest('figure')?.closest('li')?.setAttribute('hidden', '')
  }, [failed])
  if (failed) return <span hidden ref={ground} />
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      alt={alt}
      decoding="async"
      height={480}
      loading={eager ? 'eager' : 'lazy'}
      onError={() => setFailed(true)}
      ref={img}
      src={src}
      width={640}
    />
  )
}
