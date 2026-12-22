'use client'

import { useState, type ReactNode } from 'react'

/** Playerul YouTube se încarcă doar după apăsare. */
export function Video({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  const [on, setOn] = useState(false)
  return (
    <div className="video">
      {on ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
          title={title}
          allow="autoplay; encrypted-media; fullscreen; gyroscope; accelerometer; xr-spatial-tracking"
          allowFullScreen
        />
      ) : (
        <button type="button" onClick={() => setOn(true)}>
          {children}
          <span className="btn">Redă filmul: {title}</span>
        </button>
      )}
    </div>
  )
}
