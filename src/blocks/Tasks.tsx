import Link from 'next/link'
import React from 'react'
import { joined } from '@/components/Md'

type Group = { title: string; items: { label: string; text: string; href: string }[] }

/** Home: what people come for, one list for physicians and one for patients. */
export const Tasks: React.FC<{ groups: Group[] }> = ({ groups }) => (
  <section className="band tasks">
    <div className="wrap tasks-grid">
      {groups.map((g) => (
        <div key={g.title}>
          <h2>{g.title}</h2>
          <ul>
            {g.items.map((i) => (
              <li key={i.href}>
                <Link href={i.href}>
                  <strong>{joined(i.label)}</strong>
                  <span>{joined(i.text)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </section>
)
