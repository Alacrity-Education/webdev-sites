'use client'

import React, { useRef, useState } from 'react'
import type { Track } from './types'

/** A track list with one audio element. The recordings are played from the
 *  ensemble's website, and nothing is downloaded until a track is chosen. */
export const Player: React.FC<{
  discs: { title?: string; tracks: Track[] }[]
  label: string
}> = ({ discs, label }) => {
  const tracks = discs.flatMap((d) => d.tracks)
  const audio = useRef<HTMLAudioElement>(null)
  const [now, setNow] = useState<number | null>(null)
  const [playing, setPlaying] = useState(false)
  const [failed, setFailed] = useState(false)

  const play = (i: number) => {
    const el = audio.current
    if (!el) return
    if (i === now && !failed) {
      if (el.paused) void el.play().catch(() => setFailed(true))
      else el.pause()
      return
    }
    setNow(i)
    setFailed(false)
    el.src = tracks[i]!.src
    // A quick second choice aborts the first one; only a real failure is shown.
    el.play().catch((e: Error) => e.name !== 'AbortError' && setFailed(true))
  }

  let n = -1
  const current = now === null ? null : tracks[now]!
  return (
    <div className="player">
      <div className="player-bar" data-on={now !== null || undefined}>
        <p aria-live="polite">
          {failed
            ? 'Înregistrarea nu poate fi redată acum.'
            : current
              ? `${current.artist ? `${current.artist}: ` : ''}${current.title}`
              : 'Alegeți o piesă din listă.'}
        </p>
        {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
        <audio
          aria-label={label}
          controls
          hidden={now === null}
          onEnded={() => now !== null && now + 1 < tracks.length && play(now + 1)}
          onError={() => now !== null && setFailed(true)}
          onPause={() => setPlaying(false)}
          onPlay={() => setPlaying(true)}
          preload="none"
          ref={audio}
        />
      </div>
      {discs.map((d, k) => (
        <React.Fragment key={d.title ?? k}>
          {d.title && <h2 className="disc-title">{d.title}</h2>}
          <ol className="tracks">
            {d.tracks.map((t) => {
              const i = ++n
              const on = i === now && playing
              return (
                <li key={t.src}>
                  <button
                    aria-label={`${on ? 'Pauză' : 'Redă'}: ${t.title}${t.artist ? `, ${t.artist}` : ''}`}
                    aria-pressed={on}
                    data-now={i === now || undefined}
                    onClick={() => play(i)}
                    type="button"
                  >
                    <svg aria-hidden="true" height="16" viewBox="0 0 16 16" width="16">
                      <path
                        d={on ? 'M3 2h4v12H3zM9 2h4v12H9z' : 'M4 1.5v13l10-6.5z'}
                        fill="currentColor"
                      />
                    </svg>
                    <span className="track-title">{t.title}</span>
                    {t.artist && <span className="track-artist">{t.artist}</span>}
                    <span className="track-length">{t.length}</span>
                  </button>
                </li>
              )
            })}
          </ol>
        </React.Fragment>
      ))}
    </div>
  )
}
