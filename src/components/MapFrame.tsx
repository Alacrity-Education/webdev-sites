'use client'
import React, { useState } from 'react'

/** The map on the laboratory's own contact page, loaded from Google only when asked for. */
export const MapFrame: React.FC<{ src: string; title: string }> = ({ src, title }) => {
  const [shown, setShown] = useState(false)
  return shown ? (
    <iframe className="map" src={src} title={`Hartă: ${title}`} />
  ) : (
    <p className="after">
      <button className="btn btn-line" onClick={() => setShown(true)} type="button">
        Vedeți harta<span className="sr">: {title}</span>
      </button>
    </p>
  )
}
