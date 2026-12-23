import React from 'react'
import { Buttons } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

type Floor = { title: string; rows: { room: string; area: string; floor: string }[] }

/** The rooms of a house plan, one table per storey. */
export const Rooms: React.FC<SectionProps & { floors: Floor[]; actions?: Action[] }> = ({ floors, actions, ...section }) => (
  <Section {...section}>
    <div className="rooms">
      {floors.map((f) => (
        <table key={f.title}>
          <caption>{f.title}</caption>
          <thead>
            <tr>
              <th scope="col">Încăpere</th>
              <th scope="col">Pardoseală</th>
              <th scope="col">Suprafață</th>
            </tr>
          </thead>
          <tbody>
            {f.rows.map((r) => (
              <tr key={r.room + r.area}>
                <th scope="row">{r.room}</th>
                <td>{r.floor}</td>
                <td>{r.area.replace(' ', ' ')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ))}
    </div>
    <Buttons actions={actions} />
  </Section>
)
