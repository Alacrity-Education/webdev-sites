import React from 'react'

/** The lawyer's robe with its pleated white bib: the one drawing of the site. */
const PLEATS = 7
export const Robe: React.FC = () => {
  const x = (i: number, y: number) => {
    const half = 30 + ((y - 128) / 232) * 44
    return 240 - half + (i / PLEATS) * 2 * half
  }
  return (
    <svg aria-hidden="true" className="robe" preserveAspectRatio="xMidYMin slice" viewBox="-120 50 720 440">
      <path d="M-400 640V460C-280 390-230 360-160 330C-60 236 120 214 188 112H292C360 214 540 236 640 330C710 360 760 390 880 460V640Z" fill="var(--deep)" />
      <g fill="none" stroke="var(--brand)" strokeWidth="3">
        <path d="M150 178C132 250 122 350 116 640M96 218C74 280 60 370 48 640M36 250C10 310-6 380-22 640" />
        <path d="M330 178C348 250 358 350 364 640M384 218C406 280 420 370 432 640M444 250C470 310 486 380 502 640" />
      </g>
      {Array.from({ length: PLEATS }, (_, i) => (
        <path
          d={`M${x(i, 128)} 128H${x(i + 1, 128)}L${x(i + 1, 360)} ${i % 2 ? 372 : 356}L${x(i, 360)} ${i % 2 ? 356 : 372}Z`}
          fill={i % 2 ? '#e6d3dc' : '#fff'}
          key={i}
        />
      ))}
      <path d="M186 98H294L286 134H194Z" fill="#fff" />
      <path d="M194 134H286" stroke="#e6d3dc" strokeWidth="3" />
    </svg>
  )
}
