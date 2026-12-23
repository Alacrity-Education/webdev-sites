import React from 'react'

/** The heart with a pulse line from the centre's own leaflets, redrawn. The line leaves the heart at y = 214 of 300. */
export const Heart: React.FC<{ className?: string }> = ({ className }) => (
  <svg aria-hidden="true" className={className} viewBox="0 0 340 300">
    <path d="M170 300C116 262 0 186 0 90 0 38 40 0 88 0c36 0 66 20 82 52C186 20 216 0 252 0c48 0 88 38 88 90 0 96-116 172-170 210Z" fill="var(--heart, #f04e37)" />
    <path d="M60 214h52l10-16 11 16h10l9 18 17-98 17 122 12-42h16l12-20 12 20h42" fill="none" stroke="#fff" strokeLinejoin="round" strokeWidth="7" />
  </svg>
)
