'use client'
import React, { useState } from 'react'

/** Google's map, loaded only when asked for: the same one the company has on its contact page. */
export const MapFrame: React.FC<{ src: string; title: string; label: string; note: string }> = ({ src, title, label, note }) => {
  const [shown, setShown] = useState(false)
  return shown ? (
    <iframe allowFullScreen className="map" referrerPolicy="no-referrer-when-downgrade" src={src} title={title} />
  ) : (
    <div className="map map-closed">
      <button className="btn" onClick={() => setShown(true)} type="button">
        {label}
      </button>
      <p>{note}</p>
    </div>
  )
}
