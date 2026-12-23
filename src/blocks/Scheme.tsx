import React from 'react'
import { Section, type SectionProps } from './Section'

/*
 * The way of the current from the station to the consumer, in five drawings of 240 x 200 that
 * join into one. Ground at y=150. Supports stand at x=60 and x=180, so every seam is the middle
 * of a span and the wires meet there: medium voltage at y=72, low voltage at y=97, cable at y=174.
 */
const Pole = ({ x, top, arm = 15 }: { x: number; top: number; arm?: number }) => (
  <path d={`M${x} 150V${top}M${x - arm} ${top + 6}h${arm * 2}M${x - arm} ${top + 6}v-7M${x + arm} ${top + 6}v-7`} />
)

const PARTS: Record<string, React.ReactNode> = {
  statie: (
    <>
      <g className="line">
        <path d="M126 150V48h54v102M126 62h54M126 48l9 14 9-14 9 14 9-14 9 14 9-14" />
        <path d="M24 150v-42h58v42M24 118h-8v24h8M82 118h8v24h-8M36 108V92M53 108V92M70 108V92" />
        <path d="M31 97h10M48 97h10M65 97h10" />
      </g>
      <g className="wire">
        <path d="M70 92C84 78 104 70 126 62M180 55C200 66 222 72 240 72" />
        <path className="cable" d="M53 150v24h187" />
      </g>
    </>
  ),
  linie: (
    <>
      <g className="line">
        <Pole top={50} x={60} />
        <Pole top={50} x={180} />
      </g>
      <g className="wire">
        <path d="M0 72C18 72 30 62 45 49M75 49C95 80 145 80 165 49M195 49C210 62 222 72 240 72" />
        <path className="cable" d="M0 174h240" />
      </g>
    </>
  ),
  post: (
    <>
      <g className="line">
        <Pole top={50} x={60} />
        <path d="M34 122h52M64 122V96h32v26M72 96v-9M88 96v-9M96 102h6v14h-6" />
        <Pole arm={9} top={78} x={180} />
      </g>
      <g className="wire">
        <path d="M0 72C18 72 30 62 45 49M75 49C80 62 74 74 72 87" />
        <path d="M88 87C112 108 150 106 171 77M189 77C205 92 222 97 240 97" />
        <path className="cable" d="M0 174h60v-24" />
      </g>
    </>
  ),
  bransament: (
    <>
      <g className="line">
        <Pole arm={9} top={78} x={60} />
        <path d="M124 150v-46h84v46M114 108l52-40 52 40M158 150v-28h20v28M124 118h-9v14h9" />
      </g>
      <g className="wire">
        <path d="M0 97C18 97 36 92 51 77M69 77C88 96 106 102 124 104M124 104l-4 14" />
        <path className="cable" d="M60 150v24h180" />
      </g>
    </>
  ),
  instalatie: (
    <>
      <g className="line">
        <path d="M62 150V34h128v116M62 72h128M62 111h128M54 34h144" />
        <path d="M72 124h18v18h-18z" />
      </g>
      <g className="wire">
        <path className="cable" d="M0 174h81v-24" />
        <path d="M81 150v-8M81 124V44h84M81 82h84M81 121h84M110 44v6M137 44v6M165 44v6M110 82v6M137 82v6M165 82v6M110 121v6M137 121v6M165 121v6" />
      </g>
      <g className="lamps">
        {[53, 91, 130].map((y) => [110, 137, 165].map((x) => <circle cx={x} cy={y} key={`${x}-${y}`} r="4" />))}
      </g>
    </>
  ),
}

export const Scheme: React.FC<
  SectionProps & { items: { part: string; title: string; text: string }[] }
> = ({ items, ...section }) => (
  <Section {...section}>
    <ol className="scheme">
      {items.map((i) => (
        <li key={i.part}>
          <svg aria-hidden="true" viewBox="0 0 240 200">
            <path className="ground" d="M0 150h240" />
            {PARTS[i.part]}
          </svg>
          <div>
            <h3>{i.title}</h3>
            <p>{i.text}</p>
          </div>
        </li>
      ))}
    </ol>
  </Section>
)
