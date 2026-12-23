import React from 'react'
import { type Fact, FactList } from '@/components/FactList'
import { A, joined } from '@/components/Md'
import type { Action } from '@/types'

/** The phone number in large type, the other details beside it. */
export const Contact: React.FC<{ title: string; phone: Action; items: Fact[]; tone?: 'pale' }> = ({ title, phone, items, tone }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`}>
    <div className="wrap contact">
      <div>
        <h2>{joined(title)}</h2>
        <p className="phone">
          <A href={phone.href}>{phone.label}</A>
        </p>
        <p className="muted">Telefon și fax</p>
      </div>
      <FactList items={items} />
    </div>
  </section>
)
