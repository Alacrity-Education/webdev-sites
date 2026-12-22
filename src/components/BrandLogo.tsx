'use client'
import React, { useEffect, useRef, useState } from 'react'

type Props = { name: string; src?: string; width?: number; height?: number; at?: [number, number] }

/** One logo from the strip on the company's site. Without a logo, or if the strip does not load, the name stands in plain type. */
export const BrandLogo: React.FC<Props> = ({ name, src, width = 0, height, at }) => {
  const img = useRef<HTMLImageElement>(null)
  const [failed, setFailed] = useState(false)
  // The picture may have failed before React was ready to hear about it.
  useEffect(() => {
    if (img.current?.complete && !img.current.naturalWidth) setFailed(true)
  }, [])
  return (
    <span className="brand-logo">
      {at && !failed ? (
        <img
          alt=""
          height={height}
          onError={() => setFailed(true)}
          ref={img}
          src={src}
          style={{ width: `${(width / at[1]) * 100}%`, left: `${(-at[0] / at[1]) * 100}%` }}
          width={width}
        />
      ) : (
        <span aria-hidden="true" className="brand-word">
          {name}
        </span>
      )}
    </span>
  )
}
