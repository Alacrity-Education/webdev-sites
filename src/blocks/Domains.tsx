import React from 'react'
import { A, joined } from '@/components/Md'
import { SignIcon, type SignName } from '@/components/Sign'

type Props = { title: string; items: { sign: SignName; label: string; text: string; href: string }[] }

/** The fields of work on the front page, set like the legend of the plan above. */
export const Domains: React.FC<Props> = ({ title, items }) => (
  <section className="band">
    <div className="wrap">
      <h2>{joined(title)}</h2>
      <ul className="legend">
        {items.map((i) => (
          <li key={i.href}>
            <SignIcon name={i.sign} />
            <div>
              <A href={i.href}>{joined(i.label)}</A>
              <p>{joined(i.text)}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  </section>
)
