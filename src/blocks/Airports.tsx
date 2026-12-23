import React from 'react'
import { getAirports } from './airport-list'
import { Section, type SectionProps } from './Section'

/** The fuel airports as a table, with both codes. */
export async function Airports({ after, ...section }: SectionProps & { after?: string }) {
  const airports = await getAirports()
  return (
    <Section {...section}>
      <table className="airports">
        <thead>
          <tr>
            <th scope="col">Airport</th>
            <th scope="col">ICAO</th>
            <th scope="col">IATA</th>
          </tr>
        </thead>
        <tbody>
          {airports.map((a) => (
            <tr key={a.icao}>
              <th scope="row">{a.name}</th>
              <td>{a.icao}</td>
              <td>{a.iata}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {after && <p>{after}</p>}
    </Section>
  )
}
