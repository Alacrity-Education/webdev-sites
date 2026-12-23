import React from 'react'
import { type Fact, FactList } from '@/components/FactList'
import { Section, type SectionProps } from './Section'

/** The parts of a self-supporting pole, drawn from top to bottom in the order the text gives them. */
export const Pole: React.FC<SectionProps & { items: Fact[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <div className="pole">
      <svg aria-label="Schema unui stâlp autoportant: Prevectron, catarg, tronsoane, ancoră de fundație" role="img" viewBox="0 0 400 560">
        <rect className="pole-ground" height="110" width="400" y="450" />
        <path className="pole-block" d="M70 458h100v82H70z" />
        <path className="pole-anchor" d="M100 452v66m40-66v66m-46-10h52M88 452h64" />
        <path className="pole-part" d="M106 446h28l-3-122h-22zM110 320h20l-2-108h-16zM113 208h14l-2-94h-10z" />
        <path className="pole-mast" d="M120 112V48" />
        <path className="pole-tip" d="M120 18l9 26h-18zM111 44l-9 14m27-14l9 14" />
        <g className="pole-labels">
          <path d="M138 36h52M126 80h64M134 268h56M176 500h14" />
          <text x="200" y="42">Prevectron</text>
          <text x="200" y="86">Catarg</text>
          <text x="200" y="274">Tronsoane</text>
          <text x="200" y="506">Ancoră de fundație</text>
        </g>
      </svg>
      <FactList items={items} />
    </div>
  </Section>
)
