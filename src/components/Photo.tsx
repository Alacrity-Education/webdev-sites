'use client'
import React, { useCallback, useState } from 'react'

/** A linked photo that cannot be loaded leaves its frame empty instead of a broken picture sign. */
export const Photo: React.FC<React.ImgHTMLAttributes<HTMLImageElement>> = ({ alt, ...props }) => {
  const [failed, setFailed] = useState(false)
  // It may have failed before the page's script started.
  const ref = useCallback((img: HTMLImageElement | null) => {
    if (img?.complete && !img.naturalWidth) setFailed(true)
  }, [])
  if (failed) return <span className="no-photo">{alt}</span>
  // eslint-disable-next-line @next/next/no-img-element
  return <img alt={alt} onError={() => setFailed(true)} ref={ref} {...props} />
}
