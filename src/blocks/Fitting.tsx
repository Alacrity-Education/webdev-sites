import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** A window frame fixed in the wall, seen from above. The numbers, if any, are those of the list beside it. */
const Plan: React.FC<{ numbered: boolean }> = ({ numbered }) => {
  const mark = (n: number, x: number, y: number, tx: number, ty: number) => numbered && (
    <g key={n}>
      <path className="p-lead" d={`M${x} ${y}L${tx} ${ty}`} />
      <circle className="p-end" cx={tx} cy={ty} r="3.5" />
      <circle className="p-dot" cx={x} cy={y} r="17" />
      <text textAnchor="middle" x={x} y={y + 6.5}>
        {n}
      </text>
    </g>
  )
  return (
    <svg aria-label="Desen: tocul ferestrei fixat în zid, văzut de sus" className="plan" role="img" viewBox="0 40 560 306">
      <defs>
        <pattern height="14" id="zid" patternTransform="rotate(45)" patternUnits="userSpaceOnUse" width="14">
          <path className="p-hatch" d="M0 0v14" />
        </pattern>
      </defs>
      {/* wall */}
      <path className="p-wall" d="M0 60h170v280H0z" />
      <path d="M0 60h170v280H0z" fill="url(#zid)" />
      <path className="p-edge" d="M0 60h170v280H0" />
      {/* foam, then silicone at the outer end of the joint */}
      <path className="p-foam" d="M170 134h26v92h-26z" />
      <path className="p-silicone" d="M168 118h30v16h-30z" />
      {/* glass unit: two panes and the spacer between them */}
      <path className="p-gap" d="M330 160h230v32H330z" />
      <path className="p-pane" d="M322 152h238v9H322zM322 191h238v9H322z" />
      <path className="p-spacer" d="M330 161h16v30h-16z" />
      {/* outer frame and sash, with their hollow chambers */}
      <path className="p-frame" d="M196 118h76v40h-20v70h-56z" />
      <path className="p-hole" d="M206 128h24v36h-24zM240 128h22v20h-22zM206 174h36v20h-36zM206 203h36v15h-36z" />
      <path className="p-frame" d="M260 166h20v-22h42v18h16v29h-16v55h-62z" />
      <path className="p-hole" d="M288 154h26v36h-26zM269 200h45v16h-45zM269 225h45v12h-45z" />
      {/* steel anchor from the frame to the reveal, its screw and its bolt */}
      <path className="p-anchor" d="M193 150v82l-20 26v58" />
      <path className="p-screw" d="M184 184h34M184 178v12" />
      <path className="p-screw" d="M182 296h-74M182 287v18" />
      {mark(1, 236, 292, 175, 266)}
      {mark(2, 106, 176, 184, 184)}
      {mark(3, 74, 250, 120, 296)}
      {mark(4, 106, 100, 180, 150)}
      {mark(5, 214, 62, 184, 124)}
      <text className="p-side" x="380" y="96">
        exterior
      </text>
      <text className="p-side" x="380" y="292">
        interior
      </text>
    </svg>
  )
}

/** The company's text about fitting beside the drawing; `items` are numbered as in the drawing. */
export const Fitting: React.FC<SectionProps & { text: string[]; items?: string[]; links?: Action[] }> = ({ title, text, items, links, ...section }) => (
  <Section {...section}>
    <div className="fitting">
      <div className="prose">
        {title && <h2>{title}</h2>}
        <Paragraphs text={text} />
        {items && (
          <ol className="numbered">
            {items.map((l) => (
              <li key={l}>{joined(l)}</li>
            ))}
          </ol>
        )}
        <Buttons actions={links} />
      </div>
      <figure>
        <Plan numbered={!!items} />
        <figcaption>Desen orientativ: tocul și zidul, văzute de sus.</figcaption>
      </figure>
    </div>
  </Section>
)
