'use client'

import React, { useId, useState } from 'react'

/** The original colour page lets visitors click a colour and see it on a house. The same here, on an arched window. */
export function ColourPicker({ colours }: { colours: { name: string; hex: string }[] }) {
  const [at, setAt] = useState(9)
  const group = useId()
  const { name, hex } = colours[at]!
  return (
    <div className="picker">
      <figure>
        <svg aria-label={`Fereastră desenată, culoarea ${name}`} className="arch" role="img" viewBox="0 0 340 340">
          <rect fill="#e9ecf3" height="340" width="340" />
          {/* reveal, frame, then the panes: a round top and two leaves */}
          <path d="M56 294V148a114 114 0 0 1 228 0v146z" fill="#cfd5e2" />
          <path d="M64 294V148a106 106 0 0 1 212 0v146z" fill={hex} stroke="#5b657c" strokeWidth="1" />
          <g fill="#c4d9ea" stroke="#5b657c" strokeOpacity=".7" strokeWidth="1">
            <path d="M80 138a90 90 0 0 1 180 0z" />
            <path d="M86 164h68v112H86zM186 164h68v112h-68z" />
          </g>
          <g fill="none" stroke="#5b657c" strokeOpacity=".55" strokeWidth="1">
            <path d="M78 156h84v128H78zM178 156h84v128h-84z" />
          </g>
          <path d="M100 268l46-76v30l-28 46zM200 268l46-76v30l-28 46zM118 132l42-66 14-2-42 68z" fill="#fff" fillOpacity=".5" />
          <path d="M166.5 208h7v24h-7z" fill="#5b657c" />
          <path d="M40 294h260v11H40z" fill="#fff" stroke="#5b657c" strokeWidth="1" />
        </svg>
        <figcaption aria-live="polite">
          Ales: <strong>{name}</strong>
        </figcaption>
      </figure>
      <fieldset>
        <legend>Alegeți o culoare</legend>
        <div className="swatches">
          {colours.map((c, i) => (
            <label key={c.name}>
              <input checked={i === at} name={group} onChange={() => setAt(i)} type="radio" />
              <span className="sample" style={{ background: c.hex }} />
              {c.name}
            </label>
          ))}
        </div>
      </fieldset>
    </div>
  )
}
