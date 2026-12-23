'use client'
import React, { useState } from 'react'

/** Nothing is loaded from YouTube before the visitor asks for the film. */
export const VideoFrame: React.FC<{ id: string; title: string }> = ({ id, title }) => {
  const [open, setOpen] = useState(false)
  return open ? (
    <iframe
      allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
      allowFullScreen
      autoFocus
      referrerPolicy="strict-origin-when-cross-origin"
      src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
      title={title}
    />
  ) : (
    <button onClick={() => setOpen(true)} type="button">
      <svg aria-hidden="true" height="56" viewBox="0 0 56 56" width="56">
        <circle cx="28" cy="28" fill="#f4cd2a" r="28" />
        <path d="M22 17v22l18-11z" fill="#12301f" />
      </svg>
      <span>
        <span className="sr">Redați filmul </span>
        {title}
      </span>
    </button>
  )
}
