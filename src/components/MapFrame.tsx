'use client'
import React, { useState } from 'react'

/** OpenStreetMap around the street, loaded only when asked for. No marker: the exact house is not confirmed. */
export const MapFrame: React.FC<{ lat: number; lng: number; street: string }> = ({ lat, lng, street }) => {
  const [shown, setShown] = useState(false)
  const box = [lng - 0.0018, lat - 0.0007, lng + 0.0018, lat + 0.0007].map((n) => n.toFixed(6)).join('%2C')
  return shown ? (
    <iframe className="map" src={`https://www.openstreetmap.org/export/embed.html?bbox=${box}&layer=mapnik`} title={`Hartă: ${street}`} />
  ) : (
    <button className="btn btn-line" onClick={() => setShown(true)} type="button">
      Vedeți strada pe hartă
    </button>
  )
}
