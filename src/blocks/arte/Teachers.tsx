import React from 'react'

import { getTeachers } from '@/components/arte/content'
import { nb, Section, type Common } from '@/components/arte/ui'

/** Teachers by department (content/teachers). */
export const Teachers = async (section: Common) => (
  <Section {...section}>
    <div className="rows rows--wide">
      {(await getTeachers()).map((d) => (
        <div key={d.id}>
          <h3>{nb(d.name)}</h3>
          <ul className="people">
            {d.people.map(([name, subject]) => (
              <li key={name + subject}>
                {nb(name)}
                {subject && <span className="small">{nb(subject)}</span>}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </Section>
)
