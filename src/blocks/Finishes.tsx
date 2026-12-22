import React from 'react'
import { getFinishes } from '@/data/site'
import { type Head, Section } from './Section'

/** The sample knob in every finish, with the company's code and name. */
export async function Finishes(head: Head) {
  const finishes = await getFinishes()
  return (
    <Section {...head}>
      <ul className="finishes">
        {finishes.map((f) => (
          <li key={f.code}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt={`Buton în finisajul ${f.name}`} decoding="async" height={f.height} loading="lazy" src={f.image} width={f.width} />
            <p>
              <span className="ring">{f.code}</span>
              <span>{f.name}</span>
            </p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
