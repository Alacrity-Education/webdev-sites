'use client'
import React, { useState } from 'react'

/** The station's own player. It comes from radio.co, so it loads only when asked for. */
export function RadioPlayer() {
  const [on, setOn] = useState(false)
  if (on)
    return (
      <iframe
        allow="autoplay"
        className="radio-frame"
        src="https://embed.radio.co/player/ad5f05f.html"
        title="Player Radio Tradiții Clujene"
      />
    )
  return (
    <button className="btn btn-big" onClick={() => setOn(true)} type="button">
      <svg aria-hidden="true" height="20" viewBox="0 0 18 20" width="18">
        <path d="M1 1l16 9-16 9z" fill="currentColor" />
      </svg>
      Pornește radioul
    </button>
  )
}
