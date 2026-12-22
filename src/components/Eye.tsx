import Link from 'next/link'
import React from 'react'

/** Part of the eye → where the site writes about it. Positions are in globals.css (.eye-label). */
const PARTS = [
  { at: 'cornea', part: 'Cornee', label: 'Pterigion', href: '/chirurgie#pterigion' },
  { at: 'retina', part: 'Retină', label: 'Retinopatie diabetică', href: '/afectiuni#retinopatia-diabetica' },
  { at: 'lens', part: 'Cristalin', label: 'Cataractă', href: '/afectiuni#cataracta' },
  { at: 'nerve', part: 'Nerv optic', label: 'Glaucom', href: '/afectiuni#glaucom' },
]

/** A simple section through the eye: light enters on the left and meets on the retina. */
export const Eye: React.FC = () => (
  <nav aria-label="Afecțiuni, după partea ochiului" className="eye">
    <svg aria-hidden="true" viewBox="0 0 600 520">
      {/* optic nerve */}
      <path d="M440 268 L600 292 L600 344 L432 322 Z" fill="var(--accent)" />
      {/* inside of the eye, then the light, so the light never covers an outline */}
      <path d="M162 170 A100 100 0 0 0 162 350 A165 165 0 1 0 162 170 Z" fill="#fff" />
      <path d="M20 224 L206 224 L446 260 L206 296 L20 296 Z" fill="var(--accent)" fillOpacity=".28" />
      {/* cornea and eyeball */}
      <path d="M162 170 A100 100 0 0 0 162 350" fill="none" stroke="var(--mid)" strokeWidth="9" />
      <path d="M162 170 A165 165 0 1 1 162 350" fill="none" stroke="var(--brand)" strokeLinecap="round" strokeWidth="13" />
      {/* retina */}
      <path d="M302 111 A149 149 0 0 1 302 409" fill="none" stroke="var(--accent)" strokeLinecap="round" strokeWidth="9" />
      {/* iris */}
      <path d="M166 180 L184 218 M166 340 L184 302" stroke="var(--brand)" strokeLinecap="round" strokeWidth="13" />
      {/* lens */}
      <ellipse cx="212" cy="260" fill="var(--mid)" fillOpacity=".82" rx="27" ry="56" />
      {/* leader lines */}
      <g fill="none" stroke="var(--ink)" strokeWidth="2">
        <path d="M130 200 L74 92" />
        <path d="M407 154 L446 92" />
        <path d="M212 290 L212 428" />
        <path d="M512 306 L492 428" />
      </g>
      <g fill="var(--ink)">
        <circle cx="130" cy="200" r="6" />
        <circle cx="407" cy="154" r="6" />
        <circle cx="212" cy="290" r="6" />
        <circle cx="512" cy="306" r="6" />
      </g>
    </svg>
    <ul>
      {PARTS.map((p) => (
        <li className={`eye-label eye-${p.at}`} key={p.at}>
          <Link href={p.href}>
            <span>{p.part}</span>
            <strong>{p.label}</strong>
          </Link>
        </li>
      ))}
    </ul>
  </nav>
)
