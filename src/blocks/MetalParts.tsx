import React from 'react'
import { Cutaway, CutawayLegend } from '@/components/Cutaway'

/** The metal door cut open, with its thirteen parts. */
export const MetalParts: React.FC<{ id?: string }> = ({ id }) => (
  <section className="band tone-straw" id={id}>
    <div className="wrap parts">
      <Cutaway />
      <CutawayLegend source="Desen schematic." />
    </div>
  </section>
)
