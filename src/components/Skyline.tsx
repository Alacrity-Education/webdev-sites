import Link from 'next/link'
import React from 'react'

/**
 * One folded line, as in the company's logo, drawn as six pieces of a street. Each piece starts and
 * ends on the ground at the edge of its box, so neighbours join. Red marks one detail in each.
 */
const TILES = {
  apartamente: {
    line: 'M-.3 190H34V24H166V190H200.3',
    grey: ['M62 54h20v20H62z', 'M118 54h20v20h-20z', 'M62 98h20v20H62z', 'M62 142h20v20H62z', 'M118 142h20v20h-20z'],
    red: ['M123 98h20l-7 20h-20z'],
  },
  case: { line: 'M-.3 190H34V104L100 38L166 104V190H200.3', grey: ['M86 138h28v45H86z'], red: ['M140 26h21l-10 27h-21z'] },
  terenuri: {
    line: 'M-.3 190H200.3',
    grey: ['M42 116h7v67h-7z', 'M151 88h7v95h-7z', 'M49 132h14v5H49z', 'M73 132h14v5H73z', 'M97 132h14v5H97z', 'M121 132h14v5h-14z', 'M142 132h9v5h-9z'],
    red: ['M158 88h34l-9 24h-25z'],
  },
  spatii: {
    line: 'M-.3 190H16V72H184V190H200.3',
    grey: ['M40 126h70v40H40z', 'M130 126h30v57h-30z'],
    red: ['M44 90h20l-7 20H37z', 'M76 90h20l-7 20H69z', 'M108 90h20l-7 20h-20z', 'M140 90h20l-7 20h-20z'],
  },
  constructii: {
    line: 'M-.3 190H30V128H170V190H200.3M30 128V66H128M100 190V66M170 128V100',
    grey: ['M152 20h6v52h-6z', 'M112 20h80v6h-80z'],
    red: ['M144 72h28l-9 24h-28z'],
  },
  amenajari: {
    line: 'M-.3 190H22V48H178V190H200.3',
    grey: ['M97 55h6v26h-6z', 'M62 150h76v9H62z', 'M70 159h8v24h-8z', 'M122 159h8v24h-8z'],
    red: ['M88 81h32l-9 24H79z'],
  },
} as const

export type Tile = keyof typeof TILES

export const TileDrawing: React.FC<{ tile: Tile }> = ({ tile }) => {
  const t = TILES[tile]
  return (
    <svg aria-hidden="true" className="tile" viewBox="0 0 200 197">
      {/* Carries the ground to the edges of the screen; shown at the ends of a row. */}
      <path className="tile-line edge edge-left" d="M-1600 190H.3" />
      <path className="tile-line edge edge-right" d="M199.7 190H1800" />
      <path className="tile-line" d={t.line} />
      <path className="tile-grey" d={t.grey.join('')} />
      <path className="tile-red" d={t.red.join('')} />
    </svg>
  )
}

export const Skyline: React.FC<{ items: { tile: Tile; label: string; href: string }[] }> = ({ items }) => (
  <ul className="skyline">
    {items.map((i) => (
      <li key={i.tile}>
        <Link href={i.href}>
          <TileDrawing tile={i.tile} />
          <span className="skyline-label">{i.label}</span>
        </Link>
      </li>
    ))}
  </ul>
)
