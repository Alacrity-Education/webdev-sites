import React from 'react'
import type { Media } from '@/types'
import { Picture } from './Picture'

/** 48 slots in groups of four, one group for each of the three phases, as in a four-pole stator winding. */
const SLOTS = Array.from({ length: 48 }, (_, i) => ({ angle: i * 7.5, phase: Math.floor(i / 4) % 3 }))

/** The site's motif: a stator seen from its end. The photograph sits where the rotor would. */
export const Stator: React.FC<{ photo?: Media }> = ({ photo }) => (
  <div className="stator">
    <svg aria-hidden="true" viewBox="-300 -300 600 600">
      {SLOTS.map((s) => (
        <rect className={`phase-${s.phase}`} height="68" key={s.angle} rx="9" transform={`rotate(${s.angle})`} width="18" x="-9" y="-296" />
      ))}
    </svg>
    {photo && (
      <div className="bore">
        <Picture eager media={photo} />
      </div>
    )}
  </div>
)
