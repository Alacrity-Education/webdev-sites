import React from 'react'

/**
 * Drawings in the hand of the logo: one charcoal and one orange band of the same
 * thickness, rounded where they turn and cut straight at the ends. They stand
 * where the company has no photo.
 */
const DRAWINGS: Record<string, { dark: string; orange: string }> = {
  fitness: {
    dark: 'M36 80H204 M58 56V104 M182 56V104',
    orange: 'M80 38V122 M160 38V122',
  },
  joaca: {
    dark: 'M62 134V44Q62 28 78 28H86Q102 28 102 44V134 M62 74H102 M62 104H102',
    orange: 'M102 58H112Q126 58 133 72L152 110Q160 127 178 127H206',
  },
  comerciale: {
    dark: 'M54 72V134H186V72 M96 134V108Q96 98 106 98H122Q132 98 132 108V134',
    orange: 'M40 66V46Q40 32 54 32H186Q200 32 200 46V66',
  },
  productie: {
    dark: 'M36 134V56L82 32V56L128 32V56L174 32V56H190Q204 56 204 70V134Z',
    orange: 'M88 129V104Q88 92 100 92H140Q152 92 152 104V129',
  },
  depozitare: {
    dark: 'M36 139V68Q36 58 46 54L112 30Q120 27 128 30L194 54Q204 58 204 68V139',
    orange: 'M66 134V108H112V134Z M128 134V108H174V134Z M97 92V66H143V92Z',
  },
}

export const Drawing: React.FC<{ name: string }> = ({ name }) => {
  const d = DRAWINGS[name]
  if (!d) throw new Error(`content: no drawing "${name}"`)
  return (
    <svg aria-hidden="true" className="drawing" viewBox="30 20 180 125">
      <g fill="none" strokeLinejoin="round" strokeWidth="10">
        <path d={d.dark} stroke="var(--ink)" />
        <path d={d.orange} stroke="var(--orange)" />
      </g>
    </svg>
  )
}
