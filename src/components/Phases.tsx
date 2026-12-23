import React from 'react'
import type { Photo } from '@/types'
import { Photos } from './Picture'

export type Phase = { label: string; photos: Photo[] }

/** A work in stages (before, during, after). The bar over each stage goes from a thin line to the yellow of the logo. */
export const Phases: React.FC<{ phases: Phase[]; row?: boolean }> = ({ phases, row }) => (
  <div className={`phases${row ? ' phases-row' : ''}`}>
    {phases.map((p) => (
      <div className="phase" key={p.label}>
        <h3>{p.label}</h3>
        <Photos photos={p.photos} />
      </div>
    ))}
  </div>
)
