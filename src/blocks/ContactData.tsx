import React from 'react'
import { type Fact, FactList } from '@/components/FactList'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'

/** Contact data beside a short text on how to ask for an offer. */
export const ContactData: React.FC<{ items: Fact[]; title: string; text: string[]; actions?: Action[]; company: { title: string; items: Fact[] } }> = ({
  items,
  title,
  text,
  actions,
  company,
}) => (
  <>
    <section className="band">
      <div className="wrap halves">
        <FactList items={items} />
        <div className="prose panel">
          <h2>{joined(title)}</h2>
          <Paragraphs text={text} />
          <Buttons actions={actions} />
        </div>
      </div>
    </section>
    <section className="band band-next" id="firma">
      <div className="wrap company">
        <h2>{joined(company.title)}</h2>
        <FactList items={company.items} />
      </div>
    </section>
  </>
)
