'use client'
import React, { useState } from 'react'

/** OpenStreetMap around the point, loaded only when asked for. It takes over the focus of the button it replaces. Needs nothing but the coordinates. */
export const MapFrame: React.FC<{ lat: number; lng: number; title: string }> = ({ lat, lng, title }) => {
  const [shown, setShown] = useState(false)
  const box = [lng - 0.004, lat - 0.0022, lng + 0.004, lat + 0.0022].map((n) => n.toFixed(6)).join('%2C')
  return shown ? (
    <iframe
      className="map"
      ref={(el) => el?.focus()}
      src={`https://www.openstreetmap.org/export/embed.html?bbox=${box}&layer=mapnik&marker=${lat}%2C${lng}`}
      title={`Hartă: ${title}`}
    />
  ) : (
    <button className="btn btn-line" onClick={() => setShown(true)} type="button">
      Vedeți harta<span className="sr">: {title}</span>
    </button>
  )
}
