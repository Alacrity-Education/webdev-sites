import React from 'react'
import type { Photo } from '@/types'

/**
 * The two rings of the firm's logo, drawn large, with one photo seen through both lenses.
 * Ring centres are at (0,0) and (200,0), radius 100, so the rings touch at (100,0),
 * where the left ring crosses over into the right one as in the logo.
 */
const RING = 24
const LENS = 100 - RING / 2
// From the top of the left ring, through the crossing, to the lower left of the right ring.
// The gap beside it is a little shorter than the ring itself, so no seam shows at the ends.
const GAP = 'M50 -86.6 A100 100 0 0 1 100 0 A100 100 0 0 0 113.4 50'
const CROSSING = 'M34.2 -94 A100 100 0 0 1 100 0 A100 100 0 0 0 114.3 51.5'

export const Spectacles: React.FC<{ photo: Photo }> = ({ photo }) => (
  <svg aria-label={photo.alt} className="spectacles" role="img" viewBox="-114 -114 428 228">
    <defs>
      <clipPath id="lenses">
        <circle cx="0" cy="0" r={LENS + 0.5} />
        <circle cx="200" cy="0" r={LENS + 0.5} />
      </clipPath>
    </defs>
    <g fill="none" strokeWidth={RING}>
      <circle cx="200" cy="0" r="100" stroke="var(--red)" />
      <circle cx="0" cy="0" r="100" stroke="var(--accent)" />
      <path d={GAP} stroke="var(--pale)" strokeWidth={RING + 13} />
      <path d={CROSSING} stroke="var(--accent)" />
    </g>
    {/* The arms run on to the edges of the screen; the section cuts them off. */}
    <path className="arm-left" d="M-104 -40 H-2000 V-16 H-104z" fill="var(--accent)" />
    <path className="arm-left-short" d="M-104 -40 H-150 V-16 H-104z" fill="var(--accent)" />
    <path d="M304 -40 H2300 V-16 H304z" fill="var(--red)" />
    <image
      clipPath="url(#lenses)"
      height={2 * LENS + 1}
      href={photo.url}
      preserveAspectRatio="xMidYMid slice"
      width={2 * LENS + 201}
      x={-LENS - 0.5}
      y={-LENS - 0.5}
    />
  </svg>
)
