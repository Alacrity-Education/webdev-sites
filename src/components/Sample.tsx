import React from 'react'

/** The symbol of the company's logo, drawn large: a sample disc and three beams reflected by it. */
export const Sample: React.FC = () => (
  <svg aria-hidden="true" className="sample" viewBox="-78 -12 796 556">
    <g fill="none" strokeLinejoin="round" strokeWidth="5">
      <path className="disc" d="M60 392v96c0 28 116 50 260 50s260-22 260-50v-96" />
      <ellipse className="disc" cx="320" cy="392" rx="260" ry="50" />
      <path d="M-271.6 -308 196 392 663.6 -308M-147.6 -308 320 392 787.6 -308M-23.6 -308 444 392 911.6 -308" />
    </g>
  </svg>
)
