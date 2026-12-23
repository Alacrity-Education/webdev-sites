import React from 'react'
import { T, type Lang } from '@/site/strings'

/** A simple section through the hall with the published heights: 24 units to a metre, upwards. */
export const Profile: React.FC<{ lang: Lang }> = ({ lang }) => {
  const t = T[lang].profile
  return (
    <figure className="profile">
      <svg aria-hidden="true" viewBox="0 0 640 296">
        <path d="M20 112 280 62l260 50v178H20z" fill="#e3e9f1" />
        <path d="M52 194h96v96H52z" fill="#f7941d" />
        <path d="M190 146h310v144H190z" fill="#f6b331" />
        <path d="M190 194h310M190 242h310M267.500 146v144M422.500 146v144" stroke="#fff" strokeWidth="3" />
        <path d="M20 290V112l260-50 260 50v178" fill="none" stroke="#213965" strokeLinejoin="round" strokeWidth="7" />
        <path d="M0 292h640" stroke="#213965" strokeWidth="8" />
        <path d="M562 112h16M570 114v172" stroke="#213965" strokeWidth="2.500" />
        <g fill="#213965">
          <text textAnchor="middle" x="280" y="44">{t.ridge}</text>
          <text x="580" y="210">{t.eave}</text>
          <text textAnchor="middle" x="345" y="228">{t.store}</text>
          <text textAnchor="middle" x="100" y="252">4 × 4</text>
        </g>
      </svg>
      <figcaption>{t.note}</figcaption>
    </figure>
  )
}
