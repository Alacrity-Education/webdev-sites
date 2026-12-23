import React from 'react'
import { type Fact, FactList } from '@/components/FactList'

export const Facts: React.FC<{ items: Fact[] }> = ({ items }) => (
  <section className="wrap band">
    <FactList items={items} />
  </section>
)
