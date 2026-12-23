import Link from 'next/link'
import React from 'react'
import { Bay, type Kind } from './Bay'

/** The first screen: a house with one bay for each product, each a link. A bay lights up under the mouse or keyboard focus.
 *  Two storeys of four on wide screens, four storeys of two on phones; the garage stays on the ground floor in both. */
const BAYS: { kind: Kind; label: string; href: string }[] = [
  { kind: 'plase', label: 'Plase insecte', href: '/alte-produse#plase-insecte' },
  { kind: 'verticale', label: 'Jaluzele verticale', href: '/alte-produse#jaluzele-verticale' },
  { kind: 'orizontale', label: 'Jaluzele orizontale', href: '/alte-produse#jaluzele-orizontale' },
  { kind: 'rulouri', label: 'Rulouri exterioare', href: '/alte-produse#rulouri-exterioare' },
  { kind: 'glafuri', label: 'Glafuri și pervaze', href: '/alte-produse#glafuri-si-pervaze' },
  { kind: 'pvc', label: 'Tâmplărie PVC', href: '/tamplarie-pvc' },
  { kind: 'aluminiu', label: 'Tâmplărie aluminiu', href: '/tamplarie-aluminiu' },
  { kind: 'garaj', label: 'Uși de garaj', href: '/alte-produse#usi-de-garaj' },
]

export const House: React.FC = () => (
  <nav aria-label="Produse" className="house">
    <svg aria-hidden="true" className="house-roof" preserveAspectRatio="none" viewBox="0 0 100 12">
      <path d="M8 0H92L100 12H0Z" />
    </svg>
    <ul>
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
