'use client'
import React, { useState } from 'react'

/** OpenStreetMap around the laboratory, loaded only when asked for. No marker: the exact door is not confirmed. */
export const MapFrame: React.FC<{ lat: number; lng: number }> = ({ lat, lng }) => {
  const [shown, setShown] = useState(false)
  const box = [lng - 0.004, lat - 0.0022, lng + 0.004, lat + 0.0022].map((n) => n.toFixed(6)).join('%2C')
  return shown ? (
    <iframe className="map" src={`https://www.openstreetmap.org/export/embed.html?bbox=${box}&layer=mapnik`} title="Harta zonei în care se află laboratorul" />
  ) : (
    <button className="btn btn-line" onClick={() => setShown(true)} type="button">
      Vedeți harta zonei
    </button>
  )
}
