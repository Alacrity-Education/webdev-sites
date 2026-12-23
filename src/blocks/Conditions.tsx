import React from 'react'
import { type Fact, FactList } from '@/components/FactList'
import { joined, Paragraphs } from '@/components/Md'

/** When butterflies can be released, and how they are delivered. */
export const Conditions: React.FC<{ title: string; text: string; items: Fact[]; deliveryTitle: string; delivery: string[] }> = ({
  title,
  text,
  items,
  deliveryTitle,
  delivery,
}) => (
  <section className="band">
    <div className="wrap split">
      <div>
        <h2>{joined(title)}</h2>
        <p className="under">{joined(text)}</p>
        <FactList items={items} />
      </div>
      <div className="prose">
        <h2>{joined(deliveryTitle)}</h2>
        <Paragraphs text={delivery} />
      </div>
    </div>
  </section>
)
