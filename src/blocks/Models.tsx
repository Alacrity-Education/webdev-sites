import React from 'react'
import { MODELS } from '@/data/prevectron'
import { Section, type SectionProps } from './Section'

/** One model per row; on phones each becomes a card with its labels. */
export const Models: React.FC<SectionProps> = (section) => (
  <Section {...section}>
    <table className="models">
      <caption className="sr">Modelele Prevectron 3</caption>
      <thead>
        <tr>
          <th scope="col">Model</th>
          <th scope="col">Cod</th>
          <th scope="col">Avans de amorsare ΔT</th>
          <th scope="col">Greutate</th>
          <th scope="col">Circuite</th>
          <th scope="col">Diametru × înălțime</th>
        </tr>
      </thead>
      <tbody>
        {MODELS.map((m) => (
          <tr key={m.name}>
            <th scope="row">
              <div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img alt="" height={358} loading="lazy" src={m.image} width={310} />
                <span>{m.name.replace(' ', '\u00a0')}</span>
              </div>
            </th>
            <td data-label="Cod">{m.code}</td>
            <td data-label="Avans de amorsare ΔT">{m.advance}&nbsp;µs</td>
            <td data-label="Greutate">{m.weight.replace(' ', '\u00a0')}</td>
            <td data-label="Circuite">{m.circuits}</td>
            <td data-label="Diametru × înălțime">{m.size}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </Section>
)
