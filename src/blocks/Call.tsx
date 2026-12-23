import React from 'react'
import { joined, Paragraphs } from '@/components/Md'

/** Phone numbers and e-mail, large, on the sage of the logo. */
export const Call: React.FC<{ title: string; text?: string[]; items: { label: string; value: string; href: string }[] }> = ({
  title,
  text,
  items,
}) => (
  <section className="band call-band">
    <div className="wrap call-row">
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
      </div>
      <dl className="numbers">
        {items.map((i) => (
          <div key={i.href}>
            <dt>{i.label}</dt>
            <dd>
              <a href={i.href}>{i.value}</a>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
)
