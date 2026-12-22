import Link from 'next/link'
import React from 'react'

import type { Cerc } from './date'
import { numeLoc } from './date'
import { Desen } from './Desen'
import { tipo } from './Text'

/** The one card of this site: drawing (optional), title, short text. The whole card is the link. */
export const Card: React.FC<{
  href: string
  titlu: string
  desen?: string
  /** Small line above the title, such as a date. */
  sus?: React.ReactNode
  /** On phones the drawing sits beside the text, so long lists stay short. */
  scund?: boolean
  nivel?: 'h2' | 'h3'
  children?: React.ReactNode
}> = ({ href, titlu, desen, sus, scund, nivel: H = 'h3', children }) => (
  <li className={scund ? 'card card-scund' : 'card'}>
    {desen && (
      <div className="card-imagine">
        <Desen nume={desen} />
      </div>
    )}
    <div className="card-text">
      {sus && <p className="mic">{sus}</p>}
      <H>
        <Link href={href}>{tipo(titlu)}</Link>
      </H>
      {children}
    </div>
  </li>
)

export const CardCerc: React.FC<{ cerc: Cerc; faraLoc?: boolean }> = ({ cerc, faraLoc }) => {
  const detalii = [!faraLoc && numeLoc(cerc.loc), cerc.varsta].filter(Boolean).join(', ')
  return (
    <Card href={`/cercuri/${cerc.slug}`} titlu={cerc.nume} desen={cerc.desen} scund>
      {detalii && <p className="majuscula">{detalii}</p>}
      <p className="mic">{cerc.profesor}</p>
    </Card>
  )
}
