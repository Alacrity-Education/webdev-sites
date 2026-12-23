import React from 'react'
import { type Fact, FactList } from '@/components/FactList'
import { joined } from '@/components/Md'

/** The company's motto in the logo's red, beside its few figures. */
export const Motto: React.FC<{ label: string; motto: string; title: string; items: Fact[] }> = ({ label, motto, title, items }) => (
  <section className="band">
    <div className="wrap split">
      <p className="motto">
        <span>{label}</span> <strong>{joined(motto)}</strong>
      </p>
      <div className="stack-s">
        <h2>{joined(title)}</h2>
        <FactList items={items} />
      </div>
    </div>
  </section>
)
