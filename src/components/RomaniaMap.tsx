import React from 'react'
import type { Partner, Place, Point } from '@/types'
import { A } from './Md'

/** Outline from OpenStreetMap, simplified. Same projection as `at`. */
const OUTLINE =
  'M5 245L11 259L22 264L24 270L28 268L38 286L48 283L43 301L48 310L44 316L51 317L62 333L75 333L78 341L100 350L96 364L89 366L104 381L89 383L91 393L106 395L110 406L137 409L148 427L161 406L171 400L195 416L196 419L191 422L182 418L180 425L173 429L180 445L189 448L190 456L217 470L215 477L205 480L202 492L218 501L247 495L303 513L329 505L346 513L364 508L381 511L397 520L426 511L454 480L523 462L540 464L550 477L566 477L569 473L576 484L590 478L596 496L614 505L661 507L682 430L690 419L720 414L735 402L752 359L745 350L725 347L722 331L705 320L691 321L670 332L668 338L657 332L653 337L657 342L650 344L623 333L617 320L610 316L608 305L603 302L609 297L603 258L607 240L604 232L616 212L612 203L615 191L605 168L603 151L579 133L582 130L576 116L564 112L566 112L567 111L563 107L563 97L556 95L552 84L539 69L542 66L535 55L535 49L531 48L532 39L526 38L522 23L516 24L519 22L515 17L505 10L492 10L470 17L456 40L385 50L379 62L370 69L358 69L354 58L344 56L335 42L324 42L307 50L291 42L280 46L277 40L254 36L252 42L227 25L221 38L208 36L210 42L195 50L197 56L190 62L180 64L174 59L170 67L162 64L151 83L141 89L138 107L133 107L127 128L111 144L113 153L101 167L98 174L102 179L94 182L96 186L92 190L85 191L81 203L85 209L84 214L77 214L75 225L66 232L44 228L43 236L34 245L23 238L20 243L12 240L5 245Z'
const at = ({ lat, lng }: Place) => ({ x: Math.round((lng - 20.2) * 76.41), y: Math.round((48.35 - lat) * 110) })

const Dot: React.FC<{ place: Place; own?: boolean }> = ({ place, own }) => {
  const { x, y } = at(place)
  return (
    <g className={own ? 'own' : 'partner'}>
      <circle cx={x} cy={y} r={own ? 8 : 5} />
      <text textAnchor={place.side === 'left' ? 'end' : 'start'} x={x + (place.side === 'left' ? -13 : 13)} y={y + 6}>
        {place.city}
      </text>
    </g>
  )
}

/** The list beside it says the same, so the map is hidden from screen readers and cannot be reached with Tab. */
export const RomaniaMap: React.FC<{ points: Point[]; partners: Partner[] }> = ({ points, partners }) => {
  const own = new Set(points.map((p) => p.city))
  const others = new Map(partners.flatMap((p) => p.places).filter((l) => !own.has(l.city)).map((l) => [l.city, l]))
  return (
    <figure className="map">
      <svg aria-hidden="true" viewBox="0 0 760 526">
        <path d={OUTLINE} />
        {[...others.values()].map((l) => (
          <Dot key={l.city} place={l} />
        ))}
        {points.map((p) => (
          <a href={`/contact#${p.id}`} key={p.id} tabIndex={-1}>
            <Dot own place={p} />
          </a>
        ))}
      </svg>
      <figcaption>
        <span className="key-own">punct de lucru Sonorom</span> <span className="key-partner">colaborator</span>{' '}
        <span>
          Contur: © <A href="https://www.openstreetmap.org/copyright">OpenStreetMap</A>
        </span>
      </figcaption>
    </figure>
  )
}
