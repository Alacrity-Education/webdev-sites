'use client'
import { useState } from 'react'

/** The Google map from the company's own contact page, loaded only when asked for. */
export const MapFrame = ({ src, title, label, note }: { src: string; title: string; label: string; note: string }) => {
  const [shown, setShown] = useState(false)
  if (shown) return <iframe allowFullScreen className="map" referrerPolicy="no-referrer-when-downgrade" src={src} title={title} />
  return (
    <div className="map map-off">
      <button type="button" className="button" onClick={() => setShown(true)}>{label}</button>
      <p>{note}</p>
    </div>
  )
}
