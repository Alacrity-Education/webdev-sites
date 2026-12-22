import Link from 'next/link'
import React from 'react'

import { adresaCerc } from './date'
import { tipo } from './Text'

export type CercScurt = { slug: string; loc: string; nume: string; domeniu: string; prof: string | null; varsta?: string; oras?: string }

/** The one card of this site; the whole card is the link. */
export const CardCerc: React.FC<{ cerc: CercScurt; nivel?: 'h2' | 'h3' }> = ({ cerc, nivel: H = 'h3' }) => (
  <li className="card">
    <H>
      <Link href={adresaCerc(cerc)}>{tipo(cerc.nume.replace(/\//g, '/\u200b'))}</Link>
    </H>
    {cerc.oras && <p className="card-oras">{cerc.oras}</p>}
    <p>{cerc.prof ? tipo(cerc.prof) : 'Profesor: de completat'}</p>
  </li>
)
