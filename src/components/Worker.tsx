import Link from 'next/link'
import React from 'react'
import { getGroups } from '@/data/site'

/** The parts of the drawing that light up, as clip shapes over the worker. */
const CLIP: Record<string, string> = {
  cap: '146,243 187,234.5 192,214 146,214',
  corp: '142,243 228,243 226,336 181,336 142,302',
  maini: '98,226 128.5,226 128.5,248 112,248 112,274 141,274 141,300 120,300 98,250',
  picioare: '190,461 212,457 242,453 256,462 256,484 190,484',
}
/** Leader lines from the body to the labels. */
const LINE: Record<string, string> = {
  cap: 'M186 227H270',
  corp: 'M207 280H270',
  maini: 'M112 228V190',
  picioare: 'M243 466L262 400H270',
  siguranta: 'M322 446H336',
}

/**
 * The company's own drawing of a worker with a steel beam. Its five catalogue groups are the parts of
 * the worker they protect: on wide screens the labels stand beside them, on phones in a list below.
 */
export async function Worker() {
  const groups = await getGroups()
  return (
    <nav aria-label="Produse după partea protejată" className="worker">
      <svg aria-hidden="true" viewBox="20 118 450 371">
        <defs>
          {Object.entries(CLIP).map(([k, points]) => (
            <clipPath id={`c-${k}`} key={k}>
              <polygon points={points} />
            </clipPath>
          ))}
        </defs>
        <use href="/santier.svg#fond" />
        <use className="man" href="/santier.svg#om" />
        {Object.keys(CLIP).map((k) => (
          <g className={`part part-${k}`} clipPath={`url(#c-${k})`} key={k}>
            <use href="/santier.svg#om" />
          </g>
        ))}
        <g className="part part-siguranta">
          <path d="M288 466l6-4h26l6 4-6 4h-26zM304 424h6l9 39q-12 4-24 0z" />
          <path className="stripe" d="M301.2 436h11.6l2.5 11q-8 2.5-16.6 0z" />
        </g>
        <g className="leaders">
          {Object.entries(LINE).map(([k, d]) => (
            <path d={d} key={k} />
          ))}
        </g>
      </svg>
      <ul>
        {groups.map((g) => (
          <li data-part={g.part} key={g.slug}>
            <Link href={`/produse/${g.slug}`}>{g.title}</Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
