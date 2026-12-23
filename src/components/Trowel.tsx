import React from 'react'

/** The trowel of the logo, with its proportions. `side` turns it so that it points left. */
export const Trowel: React.FC<{ side?: boolean; className?: string }> = ({ side, className }) => (
  <svg aria-hidden="true" className={className} viewBox={side ? '0 0 327 155' : '0 0 155 327'}>
    <g transform={side ? 'translate(0 155) rotate(-90)' : undefined}>
      <path className="blade" d="M0 160 79 0l76 160z" />
      <path className="grip" d="M70 160h11l12 26q3 7 7 9h24.4v0H106v117a15 15 0 0 1-30 0V195h12q-2-5-4-9z" />
    </g>
  </svg>
)
