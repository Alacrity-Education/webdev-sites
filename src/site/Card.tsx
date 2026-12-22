import Link from 'next/link'
import React from 'react'

import { profesorii, type Cerc } from './date'
import { tipo } from './Text'

/** The one card of this site: photo (optional), title, text. The whole card is the link. */
export const Card: React.FC<{ href: string; titlu: string; foto?: React.ReactNode; children?: React.ReactNode }> = (p) => (
  <li className="card">
    {p.foto}
    <div className="card-text">
      <h3>
        <Link href={p.href}>{tipo(p.titlu)}</Link>
      </h3>
      {p.children}
    </div>
  </li>
)

export const CardCerc: React.FC<{ cerc: Cerc }> = ({ cerc }) => (
  <Card href={`/cercuri/${cerc.slug}`} titlu={cerc.nume}>
    <p>{tipo(cerc.rezumat)}</p>
    <p className="mic">
      {profesorii(cerc)}
      {cerc.varsta && (
        <>
          <br />
          <span className="majuscula">{tipo(cerc.varsta)}</span>
        </>
      )}
    </p>
  </Card>
)
