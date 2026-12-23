import React from 'react'
import { Catalog } from '@/components/Catalog'
import { cardOf, MachineCard } from '@/components/MachineCard'
import { CATEGORIES } from '@/data/catalog'
import { getMachines } from '@/data/site'
import { Section } from './Section'

/** The machine list: all of them with a choice of brand, or those of one `brand`. */
export async function Machines({ brand }: { brand?: string }) {
  const machines = (await getMachines()).filter((m) => !brand || m.brand === brand).map(cardOf)
  if (!brand)
    return (
      <Section>
        <Catalog machines={machines} />
      </Section>
    )
  return (
    <Section>
      {CATEGORIES.map((c) => ({ ...c, items: machines.filter((m) => m.category === c.id) }))
        .filter((g) => g.items.length)
        .map((g) => (
          <section className="group" id={g.id} key={g.id}>
            <h2>{g.label}</h2>
            <ul className="cards">
              {g.items.map((m) => (
                <MachineCard key={m.slug} machine={m} />
              ))}
            </ul>
          </section>
        ))}
    </Section>
  )
}
