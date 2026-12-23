'use client'
import React, { useEffect, useRef, useState } from 'react'
import type { ShownPhoto } from '@/types'

/**
 * A photo linked from the company's website, cropped to its frame. The drawing given as `children`
 * takes its place when there is no photo or when it does not load; without a drawing, nothing is shown instead of an empty frame.
 */
export const Photo: React.FC<{ photo?: ShownPhoto; className?: string; eager?: boolean; children?: React.ReactNode }> = ({
  photo,
  className,
  eager,
  children,
}) => {
  const img = useRef<HTMLImageElement>(null)
  const [gone, setGone] = useState(!photo)
  // A photo that failed before this code ran has no error left to report: ask for it once more.
  useEffect(() => {
    const el = img.current
    if (el?.complete && !el.naturalWidth) el.src = el.src
  }, [])
  if (gone && !children) return null
  return (
    <span className={`photo ${className ?? ''}`} data-gone={gone || undefined}>
      {gone && children}
      {photo && !gone && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          alt={photo.alt}
          decoding="async"
          fetchPriority={eager ? 'high' : undefined}
          height={photo.height}
          loading={eager ? 'eager' : 'lazy'}
          onError={() => setGone(true)}
          ref={img}
          src={photo.src}
          style={photo.crop && { aspectRatio: `${photo.crop.width} / ${photo.crop.height}`, objectFit: 'cover', scale: photo.crop.zoom }}
          width={photo.width}
        />
      )}
    </span>
  )
}
