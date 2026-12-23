import React from 'react'
import type { Foil } from '@/types'

/** One of the company's published door drawings (public/usi, redrawn as outlines) over a foil from its palette.
 *  The foil is turned so that the grain runs up the door; its label and punched hole stay outside the frame. */
export const Door: React.FC<{ model: string; foil?: Foil; priority?: boolean }> = ({ model, foil, priority }) => (
  <span className="door" style={{ backgroundColor: foil?.bg ?? '#fff' }}>
    {/* eslint-disable @next/next/no-img-element */}
    {foil?.image && <img alt="" className="door-foil" decoding="async" height={376} key={foil.id} src={foil.image.url} width={560} />}
    <img alt="" className="door-lines" decoding="async" height={633} loading={priority ? 'eager' : 'lazy'} src={`/usi/${model}.svg`} width={318} />
  </span>
)

export const foilName = (f?: Foil) => (f ? (f.ro ?? f.name) : 'Alb')
