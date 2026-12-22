'use client'
import React, { useState } from 'react'
import type { Place } from '@/types'

/** Google's map, loaded only when asked for: it is the same one the company has on its contact page. */
export const MapFrame: React.FC<{ place: Place; title: string }> = ({ place, title }) => {
  const [shown, setShown] = useState(false)
  return shown ? (
    <iframe allowFullScreen className="map" referrerPolicy="no-referrer-when-downgrade" src={place.embed} title={title} />
  ) : (
    <button className="map-button" onClick={() => setShown(true)} type="button">
      Vedeți harta<span className="sr">: {title}</span>
    </button>
  )
}
