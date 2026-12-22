import React from 'react'
import { FactList, type Fact } from '@/components/FactList'
import { Section, type SectionProps } from './Section'

const Fraction: React.FC<{ top: string; bottom: string }> = ({ top, bottom }) => (
  <span className="fraction">
    <span>{top}</span>
    <span>{bottom}</span>
  </span>
)

/** Cost per kilometre: C = P/(A×K) + T/K + (Ce×L)/Cb, with the meaning of every letter. */
export const Formula: React.FC<SectionProps & { items: Fact[]; note?: string }> = ({ items, note, ...section }) => (
  <Section {...section}>
    <p aria-label="C este egal cu P împărțit la A ori K, plus T împărțit la K, plus Ce ori L împărțit la Cb" className="formula" role="img">
      <b>C</b> = <Fraction bottom="A × K" top="P" /> + <Fraction bottom="K" top="T" /> + <Fraction bottom="Cb" top="Ce × L" />
    </p>
    <FactList items={items} />
    {note && <p className="note">{note}</p>}
  </Section>
)
