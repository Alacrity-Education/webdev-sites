import React from 'react'
import { Section, type SectionProps } from './Section'

/** The four ways a leaf opens, each drawn from the side of the room with the leaf ajar. */
const Drawing: React.FC<{ kind: string }> = ({ kind }) => (
  <svg aria-hidden="true" className="opening" viewBox="0 0 160 150">
    <rect className="b-frame" height="120" width="100" x="30" y="16" />
    <rect className="b-hole" height="104" width="84" x="38" y="24" />
    {kind === 'rotativ' && <path className="b-leaf" d="M38 24L94 38V142L38 128Z" />}
    {kind === 'basculant' && <path className="b-leaf" d="M38 128H122L134 48H26Z" />}
    {kind === 'rotobasculant' && (
      <>
        <path className="b-leaf" d="M38 128H122L134 48H26Z" />
        <path className="b-leaf b-dash" d="M38 24L94 38V142L38 128Z" />
      </>
    )}
    {kind === 'paralel' && (
      <>
        <path className="b-arm" d="M38 24L52 34M122 24L136 34M38 128L52 138M122 128L136 138" />
        <rect className="b-leaf" height="104" width="84" x="52" y="34" />
      </>
    )}
  </svg>
)

export const Openings: React.FC<SectionProps & { items: { kind: string; title: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="openings">
      {items.map((i) => (
        <li key={i.kind}>
          <Drawing kind={i.kind} />
          <span>{i.title}</span>
        </li>
      ))}
    </ul>
  </Section>
)
