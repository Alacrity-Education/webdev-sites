import React from 'react'

import type { Domeniu } from './cercuri'

const V = '#9ccb3b'
const O = '#f08a24'

/** The four drawings in the windows of the Palace's badge, redrawn. */
const desene: Record<Domeniu, React.ReactNode> = {
  arta: (
    <>
      <path fill={V} d="M37 18C17 20 7 36 9 52c2 20 20 32 38 30 18-1 32-14 34-31 1-5 2-13 0-20-2-8-13-9-14 1-1 7-3 11-8 9-7-4-9-24-22-23Z" />
      <g fill="currentColor" stroke="none">
        <circle cx="29" cy="31" r="4" />
        <circle cx="21" cy="45" r="4" />
        <circle cx="26" cy="61" r="4" />
        <circle cx="42" cy="70" r="4" />
        <circle cx="59" cy="67" r="4" />
      </g>
      <path fill="none" strokeWidth="5" d="M45 21 88 66" />
      <path fill="currentColor" d="M26 5c8 1 15 6 20 14l-5 4C33 19 27 13 26 5Z" />
    </>
  ),
  muzica: (
    <>
      <path fill="none" strokeWidth="5" d="M53 58c1 14-3 27-14 27-9 0-12-12-3-14 5-1 7 5 3 7" />
      <path fill={O} d="M52 34C35 34 26 46 30 57c4 12 22 14 29 5 7-10 2-22-7-28Zm0 0C54 20 62 9 73 6c3 11-3 22-21 28Z" />
    </>
  ),
  dans: (
    <>
      <path fill={O} d="M41 27 20 8l-7 5 21 25c2 11-1 20-5 28L10 76l18 27c6 6 13 3 14-5l12-55 24-15-4-8-23 12Z" transform="scale(.8) translate(12 2)" />
      <circle fill={O} cx="50" cy="13" r="8" />
      <path fill="#fff" d="m30 65 7-4-3 13Z" />
    </>
  ),
  stiinta: (
    <>
      <path fill="#d7e8b0" d="m18 78 52-46 6 6-50 48c-6 4-12-3-8-8Z" />
      <path fill={V} d="M66 27l8-1 1-13 7 10 13 4-3 6-14 2-7 5Z" />
      <path fill={V} d="m5 27 16-7c12 21 28 31 70 37l-13 14C42 69 18 55 5 27Z" />
    </>
  ),
}

export const Pictograma: React.FC<{ id: Domeniu }> = ({ id }) => (
  <svg className="pictograma" viewBox="0 0 96 92" aria-hidden="true" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
    {desene[id]}
  </svg>
)
