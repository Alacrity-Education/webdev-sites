import React from 'react'
import { Icon } from '@/components/Drawing'
import { A } from '@/components/Md'

type Item = { icon: React.ComponentProps<typeof Icon>['name']; title: string; items: string[]; href: string; label: string }

/** Front page: the three departments, side by side in the centre's blues. */
export const Services: React.FC<{ title: string; items: Item[] }> = ({ title, items }) => (
  <section className="services-band">
    <h2 className="sr">{title}</h2>
    <ul>
      {items.map((s) => (
        <li key={s.href}>
          <Icon name={s.icon} />
          <h3>{s.title}</h3>
          <ul>
            {s.items.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
          <A className="btn btn-white" href={s.href}>
            {s.label}
          </A>
        </li>
      ))}
    </ul>
  </section>
)
