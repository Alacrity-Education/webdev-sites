'use client'
import React, { useState } from 'react'

/** The Google map of the address, as on the official contact page. Loaded only when asked for. */
export const MapFrame: React.FC<{ query: string }> = ({ query }) => {
  const [shown, setShown] = useState(false)
  return shown ? (
    <iframe className="map" src={`https://www.google.com/maps?q=${encodeURIComponent(query)}&hl=ro&output=embed`} title={`Hartă: ${query}`} />
  ) : (
    <button className="btn btn-line" onClick={() => setShown(true)} type="button">
      Vedeți harta
    </button>
  )
}
