'use client'
import React, { useState } from 'react'

/** A YouTube video that loads only after the visitor asks for it. */
export const Video: React.FC<{ id: string; title: string; by: string }> = ({ id, title, by }) => {
  const [play, setPlay] = useState(false)
  return (
    <li className="card video">
      {play ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
          title={title}
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
        />
      ) : (
        <button type="button" onClick={() => setPlay(true)} aria-label={`Redă videoclipul: ${title}`}>
          <svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true">
            <circle cx="32" cy="32" r="32" fill="currentColor" />
            <path d="M25 19l22 13-22 13z" fill="#fff" />
          </svg>
          <span>Redă de pe YouTube</span>
        </button>
      )}
      <div>
        <h3>{title}</h3>
        <p className="note">Publicat de {by}</p>
      </div>
    </li>
  )
}
