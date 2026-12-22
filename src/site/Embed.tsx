'use client'
import React, { useState } from 'react'

/** A film or map from another service. Nothing is loaded from it until the visitor asks;
 *  without JavaScript the same link opens the film or map on its own site. */
export const Embed: React.FC<{
  href: string
  src: string
  title: string
  note?: string
  kind?: 'tile' | 'inline' | 'map'
}> = ({ href, src, title, note, kind = 'tile' }) => {
  const [on, setOn] = useState(false)
  const start = (e: React.MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return
    e.preventDefault()
    setOn(true)
  }
  if (on)
    return (
      <iframe
        className={`frame frame-${kind}`}
        src={src}
        title={title}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
        ref={(f) => f?.focus()}
      />
    )
  if (kind === 'inline')
    return (
      <a className="play-inline" href={href} onClick={start}>
        <Play /> Vezi filmul<span className="sr-only">: {title}</span>
      </a>
    )
  return (
    <a className={`poster poster-${kind}`} href={href} onClick={start}>
      {kind === 'map' ? <Pin /> : <Play />}
      <span>
        <b>{title}</b>
        {note && <span className="note">{note}</span>}
      </span>
    </a>
  )
}

const Play = () => (
  <svg className="play" viewBox="0 0 40 40" width="40" height="40" aria-hidden="true">
    <path fill="#dd2213" d="M0 0h40v40H0z" />
    <path fill="#fff" d="M14 10l16 10-16 10z" />
  </svg>
)

const Pin = () => (
  <svg className="play" viewBox="0 0 40 40" width="40" height="40" aria-hidden="true">
    <path fill="#dd2213" d="M0 0h40v40H0z" />
    <path fill="#fff" fillRule="evenodd" d="M20 8a9 9 0 0 1 9 9c0 6-9 15-9 15s-9-9-9-15a9 9 0 0 1 9-9zm0 5.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z" />
  </svg>
)

export const YouTube: React.FC<{ id: string; title: string; note?: string; inline?: boolean }> = ({ id, title, note, inline }) => (
  <Embed
    href={`https://www.youtube.com/watch?v=${id}`}
    src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
    title={title}
    note={note}
    kind={inline ? 'inline' : 'tile'}
  />
)
