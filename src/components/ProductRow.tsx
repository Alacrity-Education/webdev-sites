import Link from 'next/link'
import React from 'react'
import { Bay, type Kind } from './Bay'

/** The first screen: one drawing for each product, each a link. A drawing lights up under the mouse or keyboard focus.
 *  One row of eight on wide screens, rows of four on tablets, rows of two on phones. */
const BAYS: { kind: Kind; label: string; href: string }[] = [
  { kind: 'pvc', label: 'Tâmplărie PVC', href: '/tamplarie-pvc' },
  { kind: 'aluminiu', label: 'Tâmplărie aluminiu', href: '/tamplarie-aluminiu' },
  { kind: 'rulouri', label: 'Rulouri exterioare', href: '/alte-produse#rulouri-exterioare' },
  { kind: 'plase', label: 'Plase insecte', href: '/alte-produse#plase-insecte' },
  { kind: 'verticale', label: 'Jaluzele verticale', href: '/alte-produse#jaluzele-verticale' },
  { kind: 'orizontale', label: 'Jaluzele orizontale', href: '/alte-produse#jaluzele-orizontale' },
  { kind: 'glafuri', label: 'Glafuri și pervaze', href: '/alte-produse#glafuri-si-pervaze' },
  { kind: 'garaj', label: 'Uși de garaj', href: '/alte-produse#usi-de-garaj' },
]

export const ProductRow: React.FC = () => (
  <nav aria-label="Produse" className="product-row">
    <ul className="wrap">
      {BAYS.map((b) => (
        <li key={b.kind}>
          <Link href={b.href}>
            <Bay kind={b.kind} />
            <span>{b.label}</span>
          </Link>
        </li>
      ))}
    </ul>
  </nav>
)
