import type { ReactNode } from 'react'

import { words } from '@content/site'
import { DOORS, link, part, WINDOWS } from '@/site/menu'
import type { Lang } from '@/site/routes'

import type { MenuLink } from './SiteMenu'

/** Colours: white joinery on the blue wall, hardware in the light blue of the logo. */
const P = { frame: '#fff', leaf: '#e3f1f8', glass: '#b9dff0', line: '#0a3d66', hw: '#1abae1' }

const Ground = () => <path d="M-2000 311H2400" stroke="#8fdcf0" strokeWidth="3" />
const Cam = ({ x, y }: { x: number; y: number }) => <circle cx={x} cy={y} r="4" fill={P.hw} stroke={P.line} />
const Arrow = ({ x, y, l }: { x: number; y: number; l: number }) => (
  <path d={`M${x} ${y}h${l}m${l < 0 ? 9 : -9} -7l${l < 0 ? -9 : 9} 7l${l < 0 ? 9 : -9} 7`} fill="none" stroke={P.line} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
)
const Handle = ({ x, y, w = 24 }: { x: number; y: number; w?: number }) => (
  <g fill={P.line}><rect x={x - 4} y={y - 12} width="8" height="32" rx="3" /><rect x={x - 3} y={y - 4} width={w} height="7" rx="3.5" /></g>
)

const Window = () => (
  <>
    {[48, 278].map((x) => (
      <g key={x}>
        <rect x={x} y="58" width="74" height="184" fill={P.leaf} stroke={P.line} strokeWidth="2" />
        <path d={Array.from({ length: 11 }, (_, i) => `M${x + 10} ${76 + i * 15}h54`).join('')} stroke={P.line} strokeWidth="2" />
      </g>
    ))}
    {[80, 208].map((y) => <path key={y} d={`M112 ${y}h20v14h-20zM268 ${y}h20v14h-20z`} fill={P.hw} stroke={P.line} />)}
    <path d="M160 24v34M240 24v34" stroke="#fff" strokeWidth="5" strokeDasharray="3 2" />
    <path d="M153 24h14M233 24h14" stroke="#fff" strokeWidth="4" />
    <rect x="128" y="50" width="144" height="196" fill={P.frame} stroke={P.line} strokeWidth="2" />
    <rect x="140" y="62" width="120" height="172" fill={P.leaf} stroke={P.line} strokeWidth="1.5" />
    <rect x="147" y="69" width="106" height="158" fill="none" stroke={P.hw} strokeWidth="4" />
    <Cam x={147} y={82} /><Cam x={147} y={200} /><Cam x={200} y={69} /><Cam x={253} y={110} /><Cam x={253} y={190} />
    <rect x="160" y="82" width="80" height="132" fill={P.glass} stroke={P.line} strokeWidth="4" />
    <path d={[...Array.from({ length: 5 }, (_, i) => `M${206 + i * 7} 84v128`), ...Array.from({ length: 18 }, (_, i) => `M200 ${88 + i * 7}h38`)].join('')} stroke={P.line} strokeWidth="0.8" />
    <path d="M200 84v128" stroke={P.line} strokeWidth="2" />
    <Handle x={147} y={152} w={7} />
    <path d="M130 232h140l5 11h-150z" fill={P.hw} stroke={P.line} />
    <rect x="116" y="246" width="168" height="9" fill="#fff" stroke={P.line} />
  </>
)

const Doors = () => (
  <>
    <rect x="50" y="48" width="144" height="262" fill={P.frame} stroke={P.line} strokeWidth="2" />
    <rect x="62" y="60" width="120" height="250" fill={P.leaf} stroke={P.line} strokeWidth="1.5" />
    <rect x="124" y="84" width="32" height="150" fill={P.glass} stroke={P.line} strokeWidth="2" />
    <rect x="64" y="72" width="7" height="226" fill={P.hw} stroke={P.line} />
    {[84, 176, 268].map((y) => <rect key={y} x="64" y={y} width="17" height="24" fill={P.hw} stroke={P.line} />)}
    <Handle x={90} y={176} />
    <circle cx="90" cy="206" r="5" fill="#fff" stroke={P.line} strokeWidth="2.5" />
    {[80, 176, 266].map((y) => <rect key={y} x="177" y={y} width="12" height="22" rx="2" fill={P.hw} stroke={P.line} />)}
    <rect x="240" y="88" width="116" height="222" fill={P.frame} stroke={P.line} strokeWidth="2" />
    <rect x="249" y="97" width="98" height="213" fill={P.leaf} stroke={P.line} strokeWidth="1.5" />
    <path d="M272 116h58v70h-58zM272 210h58v80h-58z" fill="none" stroke={P.line} strokeWidth="1.5" />
    <rect x="250" y="186" width="14" height="42" fill={P.hw} stroke={P.line} />
    <Handle x={260} y={200} />
  </>
)

const Terrace = () => (
  <>
    <rect x="20" y="62" width="136" height="248" fill={P.frame} stroke={P.line} strokeWidth="2" />
    <rect x="30" y="72" width="56" height="228" fill={P.glass} stroke={P.line} strokeWidth="2" />
    <rect x="78" y="72" width="68" height="228" fill={P.leaf} stroke={P.line} strokeWidth="2" />
    <rect x="86" y="82" width="52" height="206" fill={P.glass} stroke={P.line} strokeWidth="2" />
    <path d="M86 288L112 82L138 288" fill="none" stroke={P.line} strokeDasharray="6 5" />
    <Arrow x={126} y={226} l={-28} />
    <path d="M24 300h128v7h-128z" fill={P.hw} stroke={P.line} />
    <circle cx="92" cy="298" r="6" fill={P.hw} stroke={P.line} /><circle cx="132" cy="298" r="6" fill={P.hw} stroke={P.line} />
    <rect x="184" y="48" width="206" height="262" fill={P.frame} stroke={P.line} strokeWidth="2" />
    <rect x="194" y="58" width="96" height="242" fill={P.glass} stroke={P.line} strokeWidth="2" />
    <rect x="280" y="58" width="100" height="242" fill={P.leaf} stroke={P.line} strokeWidth="2" />
    <rect x="291" y="70" width="78" height="218" fill={P.glass} stroke={P.line} strokeWidth="2" />
    <Arrow x={352} y={226} l={-44} />
    <path d="M188 300h198v7h-198z" fill={P.hw} stroke={P.line} />
    {[298, 312, 348, 362].map((x) => <circle key={x} cx={x} cy="298" r="6" fill={P.hw} stroke={P.line} />)}
  </>
)

type Spot = [link: MenuLink, x: number, y: number]

/** The first picture of the site: each number leads to a product group, and the list below says the same in words. */
export function Scene({ lang }: { lang: Lang }) {
  const w = words(lang)
  const panels: { title: string; draw: ReactNode; spots: Spot[] }[] = [
    { title: w.sceneWindow, draw: <Window />, spots: [
      [link('tiltTurn', lang), 147, 112], [link('weatherBars', lang), 200, 238], [part('sealants', lang), 176, 84],
      [link('shutters', lang), 85, 150], [link('screws', lang), 262, 30], [part('nets', lang), 220, 150]] },
    { title: w.sceneDoor, draw: <Doors />, spots: [
      [link('entrance', lang), 68, 138], [link('interior', lang), 256, 162], [link('hinges', lang), 183, 138],
      [link('cylinders', lang), 90, 232], [part('handles', lang), 128, 176]] },
    { title: w.sceneTerrace, draw: <Terrace />, spots: WINDOWS.slice(1).map((k, i): Spot => [link(k, lang), [112, 330][i]!, 180]) },
  ]
  const start = [0, 6, 6 + DOORS.length + 1]
  return (
    <section className="scene" aria-label={w.sceneTitle}>
      <div className="wrap scene-row">
        {panels.map((p, i) => (
          <div key={p.title}>
            <svg viewBox="0 0 400 316" aria-hidden="true">
              <Ground />
              {p.draw}
              {p.spots.map(([l, x, y], n) => (
                <a key={l.href} href={l.href} tabIndex={-1}>
                  <circle cx={x} cy={y} r="14" fill={P.line} stroke="#fff" strokeWidth="2.5" />
                  <text x={x} y={y + 5.5} textAnchor="middle" fill="#fff" fontSize="16" fontWeight="700">{start[i]! + n + 1}</text>
                </a>
              ))}
            </svg>
            <h2>{p.title}</h2>
            <ol start={start[i]! + 1}>
              {p.spots.map(([l], n) => <li key={l.href}><a href={l.href}><b aria-hidden="true">{start[i]! + n + 1}</b> {l.label}</a></li>)}
            </ol>
          </div>
        ))}
      </div>
    </section>
  )
}
