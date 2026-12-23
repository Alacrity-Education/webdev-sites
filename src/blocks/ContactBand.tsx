import React from 'react'
import { joined, Md } from '@/components/Md'

/** Dark band with the ways to reach the company. */
export const ContactBand: React.FC<{ title: string; text?: string; items: { label: string; value: string }[] }> = ({ title, text, items }) => (
  <section className="contact-band">
    <div className="wrap">
      <div>
        <h2>{joined(title)}</h2>
        {text && (
          <p>
            <Md>{text}</Md>
          </p>
        )}
      </div>
      <dl>
        {items.map((i) => (
          <div key={i.label}>
            <dt>{i.label}</dt>
            <dd>
              <Md>{i.value}</Md>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
)
