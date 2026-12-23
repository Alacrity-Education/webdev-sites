import React from 'react'
import { A, joined, Md } from '@/components/Md'
import type { Action } from '@/types'

/** The yellow band: telephone numbers large, then the other ways to reach the company. */
export const Call: React.FC<{ title: string; text: string; phones: Action[]; lines: string[] }> = ({ title, text, phones, lines }) => (
  <section className="call-band">
    <div className="wrap">
      <div>
        <h2>{joined(title)}</h2>
        <p>
          <Md>{text}</Md>
        </p>
      </div>
      <div>
        <p className="call-phones">
          {phones.map((p) => (
            <A href={p.href} key={p.href}>
              {p.label}
            </A>
          ))}
        </p>
        {lines.map((l) => (
          <p key={l}>
            <Md>{l}</Md>
          </p>
        ))}
      </div>
    </div>
  </section>
)
