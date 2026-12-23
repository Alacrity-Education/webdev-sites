import React from 'react'

/**
 * The eye of the logo, drawn large around a photograph: black ring, cyan iris with its wavy lines, and the two lids.
 * The numbers are units of the viewBox.
 */
const [CX, CY, OUTER, INNER] = [360, 330, 252, 170]
const COUNT = 24

const at = (radius: number, angle: number) =>
  `${(CX + radius * Math.cos(angle)).toFixed(1)} ${(CY + radius * Math.sin(angle)).toFixed(1)}`

/** One wavy line of the iris, thin at both ends. */
const ray = (i: number) => {
  const angle = (i / COUNT) * 2 * Math.PI
  const side = (sign: number) =>
    Array.from({ length: 11 }, (_, k) => {
      const t = k / 10
      const radius = INNER + 12 + t * (OUTER - INNER - 20)
      return at(radius, angle + 0.03 * Math.sin(2 * Math.PI * t) + (sign * 2.4 * Math.sin(Math.PI * t)) / radius)
    })
  return `M${[...side(1), ...side(-1).reverse()].join('L')}Z`
}
const RAYS = Array.from({ length: COUNT }, (_, i) => ray(i)).join('')

export const Eye: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="eye">
    <svg aria-hidden="true" viewBox="0 0 720 660">
      <circle cx={CX} cy={CY} fill="var(--ink)" r={OUTER + 11} />
      <circle cx={CX} cy={CY} fill="var(--cyan)" r={OUTER} />
      <path d={RAYS} fill="var(--ink)" />
      <circle cx={CX} cy={CY} fill="var(--ink)" r={INNER + 7} />
      <path d="M2 214C130 62 420-28 716 48 430 14 178 92 50 256Z" fill="var(--ink)" />
      <path d="M718 446C590 598 300 688 4 612 290 646 542 568 670 404Z" fill="var(--ink)" />
    </svg>
    {children}
  </div>
)
