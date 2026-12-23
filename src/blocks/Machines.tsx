import React from 'react'
import { A, joined, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Machine = { title: string; text: string; image: Media; href: string }

/** Front page: the machines as cards that lead to their description. */
export const Machines: React.FC<SectionProps & { items: Machine[]; note: string }> = ({ items, note, ...section }) => (
  <Section {...section}>
    <ul className="machines">
      {items.map((i) => (
        <li key={i.href}>
          <A className="card" href={i.href}>
            <Picture media={i.image} />
            <h3>{i.title}</h3>
            <p>{joined(i.text)}</p>
          </A>
        </li>
      ))}
    </ul>
    <p className="note">
      <Md>{note}</Md>
    </p>
  </Section>
)

type MachineRow = { id: string; title: string; sub: string; text: string; image: Media }

/** About page: the same machines with what each one does. */
export const MachineRows: React.FC<SectionProps & { items: MachineRow[]; note: string }> = ({ items, note, ...section }) => (
  <Section {...section}>
    <div className="machine-rows">
      {items.map((i) => (
        <article id={i.id} key={i.id}>
          <Picture media={i.image} />
          <h3>{i.title}</h3>
          <p className="sub">{joined(i.sub)}</p>
          <p>{joined(i.text)}</p>
        </article>
      ))}
    </div>
    <p className="note">
      <Md>{note}</Md>
    </p>
  </Section>
)
