import React from 'react'

import { trailHref } from '@/site/content'
import { markName, t } from '@/site/strings'
import type { Lang, Trail } from '@/site/types'
import { PAINT } from './ui'

/**
 * Sketch of the eight trails. Every line was traced over the park's own trail map
 * (content/media: "harta-traseelor"), scaled to 1100 × 1212 units; this view shows
 * x −5…735 and y 5…960. Names are HTML over the drawing, so they keep their size on phones.
 */
const X = -5, Y = 5, W = 740, H = 955

const LIMIT =
  'M232 98 245 108 252 118 262 104 282 115 300 122 310 110 297 62 305 62 327 93 350 95 356 64 378 73 370 100 386 104 380 165 397 176 420 158 445 143 462 133 447 155 452 175 480 182 497 180 520 172 545 172 570 190 605 204 630 197 700 252 660 300 645 325 635 360 602 378 595 400 585 415 560 425 545 445 520 455 518 488 537 488 550 480 585 476 615 483 625 497 623 510 615 540 615 555 628 578 575 597 560 615 546 630 542 658 528 659 535 675 548 700 570 712 590 722 598 730 590 755 580 778 560 785 540 810 520 830 480 826 440 830 441 865 455 885 450 898 440 905 430 920 400 950 370 975 350 992 335 990 320 998 305 1013 250 1015 225 1058 205 1060 165 1070 128 1067 90 1033 80 1008 105 1003 80 990 70 965 55 945 25 925 15 905 18 880 22 850 35 830 50 800 60 775 80 745 95 715 115 700 130 675 133 650 125 625 125 605 137 585 140 560 138 545 100 557 62 545 55 520 57 480 45 440 45 370 60 325 75 310 105 290 115 270 125 270 132 262 140 240 138 215 150 190 162 172 170 180 185 205 212 225 230 245 235 232 245 235 250 222 245 205 260 203 275 205 262 185 250 182 235 165 238 140Z'
const ROAD =
  'M258 5 250 50 242 75 215 92 185 103 163 138 170 160 197 190 205 210 222 228 230 248 225 260 212 250 215 268 225 278 235 272 248 268 262 250 275 235 297 232 283 222 287 215 297 200 305 188 316 175 317 155 345 135 365 130 370 100 385 75 395 30 400 22 410 40 420 75 415 120 430 124 455 132 466 130 455 155 455 170 475 176 500 178 488 200 480 235 507 245 515 268 538 275 530 300 525 320 530 330 540 345 530 365 518 383 538 390 533 415 535 430 518 452 535 465 555 482 565 500 575 530 585 545 570 535 560 528 548 545 535 555 540 570 560 582 575 588 595 580 640 585 680 590 705 608 735 638'
const STREAMS =
  'M735 262C700 290 668 325 636 368L604 380 595 402C585 418 565 425 547 445 535 458 520 458 500 452M735 640C705 608 670 595 640 583L597 572 560 556 460 546M140 352C200 340 225 352 248 372L262 376 288 380 292 392 282 402 292 414 317 430 327 446M160 5 160 5M262 5 246 72 212 90 168 122 160 160 190 200 212 224 250 232'

/** Side of the point the name stands on: left, right, below, right and up, above, below and to the left, below and to the right. */
type Label = { x: number; y: number; ro: string; en?: string; alt?: number; at: 'l' | 'r' | 'c' | 'ru' | 'a' | 'cl' | 'br'; kind: 'place' | 'peak' | 'hut' | 'spot'; minor?: boolean }
const LABELS: Label[] = [
  { x: 225, y: 215, ro: 'Durău', alt: 850, at: 'l', kind: 'place' },
  { x: 655, y: 588, ro: 'Izvorul Muntelui', alt: 797, at: 'cl', kind: 'place' },
  { x: 475, y: 940, ro: 'Neagra', at: 'r', kind: 'place' },
  { x: 8, y: 935, ro: 'Bicazu Ardelean', at: 'r', kind: 'place' },
  { x: 370, y: 202, ro: 'Cabana Fântânele', en: 'Fântânele hut', alt: 1220, at: 'r', kind: 'hut' },
  { x: 377, y: 490, ro: 'Cabana Dochia', en: 'Dochia hut', alt: 1760, at: 'ru', kind: 'hut' },
  { x: 370, y: 380, ro: 'Toaca', alt: 1904, at: 'a', kind: 'peak' },
  { x: 350, y: 583, ro: 'Ocolașul Mare', alt: 1907, at: 'c', kind: 'peak' },
  { x: 289, y: 380, ro: 'Cascada Duruitoarea', en: 'Duruitoarea waterfall', at: 'l', kind: 'spot' },
  { x: 477, y: 418, ro: 'Stânca Dochiei', en: 'Dochia’s Rock', at: 'r', kind: 'spot', minor: true },
  { x: 452, y: 662, ro: 'Poiana Maicilor', at: 'br', kind: 'spot', minor: true },
  { x: 331, y: 299, ro: 'Poiana Viezuri', at: 'l', kind: 'spot', minor: true },
  { x: 238, y: 588, ro: 'La Scaune', at: 'l', kind: 'spot', minor: true },
  { x: 412, y: 298, ro: 'Cușma Dorobanțului', at: 'r', kind: 'spot', minor: true },
]

/** Blue lines first, so that where two trails share the path both colours show. */
const layer = (tr: Trail) => (tr.mark.color === 'albastru' ? 0 : tr.mark.color === 'galben' ? 1 : 2)

export const TrailMap: React.FC<{ trails: Trail[]; lang: Lang; active?: number }> = ({ trails, lang, active }) => {
  const s = t(lang)
  const pos = (x: number, y: number) => ({ left: `${((x - X) / W) * 100}%`, top: `${((y - Y) / H) * 100}%` })
  return (
    <figure className="map" data-active={active}>
      <div className="map-frame">
        <svg aria-label={s.mapLabel} role="group" viewBox={`${X} ${Y} ${W} ${H}`}>
          <path className="map-limit" d={LIMIT} />
          <path className="map-stream" d={STREAMS} />
          <path className="map-road" d={ROAD} />
          {trails.map((tr) => <path className="map-case" d={tr.path} data-on={active === tr.id || undefined} data-trail={tr.id} key={tr.id} />)}
          {[...trails].sort((a, b) => layer(a) - layer(b)).map((tr) => (
            <a
              aria-label={`${s.trail} ${tr.id}, ${tr.name[lang]}, ${markName(tr.mark, lang)}`}
              data-on={active === tr.id || undefined}
              data-trail={tr.id}
              href={trailHref(tr.id, lang)}
              key={tr.id}
            >
              <path className="map-hit" d={tr.path} />
              <path className="map-line" d={tr.path} stroke={PAINT[tr.mark.color]} strokeDasharray={tr.mark.color === 'rosu' ? '13 7' : undefined} />
            </a>
          ))}
          {LABELS.map((l) =>
            l.kind === 'peak' ? (
              <path d={`M${l.x} ${l.y - 12} l12 20h-24z`} fill="#3c403a" key={l.ro} />
            ) : l.kind === 'hut' ? (
              <path d={`M${l.x} ${l.y - 16} l15 12h-3v15h-24v-15h-3z`} fill="#3c403a" key={l.ro} stroke="#fff" strokeWidth="2" />
            ) : (
              <circle cx={l.x} cy={l.y} fill={l.kind === 'place' ? '#3c403a' : '#fff'} key={l.ro} r={l.kind === 'place' ? 8 : 5} stroke={l.kind === 'place' ? '#fff' : '#3c403a'} strokeWidth="2.5" />
            ),
          )}
        </svg>
        <div aria-hidden="true" className="map-names">
          {LABELS.map((l) => (
            <span data-at={l.at} data-kind={l.kind} data-minor={l.minor || undefined} key={l.ro} style={pos(l.x, l.y)}>
              {(lang === 'en' && l.en) || l.ro}
              {l.alt && <small>{l.alt} m</small>}
            </span>
          ))}
          {trails.map((tr) => (
            <b data-badge={tr.id} data-on={active === tr.id || undefined} key={tr.id} style={{ ...pos(...tr.badge), background: PAINT[tr.mark.color] }}>
              {tr.id}
            </b>
          ))}
        </div>
      </div>
      <figcaption>
        <span className="map-key"><i data-key="limit" /> {s.limit}</span>
        <span className="map-key"><i data-key="road" /> {s.road}</span>
        <span className="map-note">{s.mapNote}</span>
      </figcaption>
    </figure>
  )
}
