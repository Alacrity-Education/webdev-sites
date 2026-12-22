'use client'
import React from 'react'

/** Wider than a phone, so it scrolls sideways. It starts in the middle, where the subject is. */
export const Panorama: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => {
  const box = React.useRef<HTMLDivElement>(null)
  React.useEffect(() => {
    const el = box.current
    if (el) el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2
  }, [])
  return (
    <div ref={box} className="panorama" tabIndex={0} role="region" aria-label={label}>
      {children}
    </div>
  )
}
