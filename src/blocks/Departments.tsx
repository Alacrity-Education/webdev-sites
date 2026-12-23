import React from 'react'
import { A, joined } from '@/components/Md'

type Department = { title: string; href: string; items: { label: string; text: string; href: string }[] }

/** Front page: the two departments side by side, each with its services. */
export const Departments: React.FC<{ title: string; items: Department[] }> = ({ title, items }) => (
  <section className="band">
    <div className="wrap">
      <h2 className="sr">{title}</h2>
      <div className="departments">
        {items.map((d) => (
          <div key={d.href}>
            <h3>
              <A href={d.href}>{joined(d.title)}</A>
            </h3>
            <ul>
              {d.items.map((i) => (
                <li key={i.href}>
                  <A href={i.href}>{joined(i.label)}</A>
                  <p>{joined(i.text)}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
)
