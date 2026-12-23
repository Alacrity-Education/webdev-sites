import React from 'react'
import { FactList } from '@/components/FactList'
import { Section, type SectionProps } from './Section'

/** How to order: phone, e-mail, hours. The same everywhere, so it is written once. */
export const Order: React.FC<SectionProps> = (section) => (
  <Section {...section}>
    <FactList
      items={[
        { label: 'La telefon', value: '[0756 566 656](tel:+40756566656) sau [021 255 56 55](tel:+40212555655), luni–vineri, 09:00–17:00' },
        { label: 'Prin e-mail', value: '[office@coffee-expert.ro](mailto:office@coffee-expert.ro)' },
        { label: 'Unde ne găsiți', value: 'Drumul Osiei nr. 53-55, București, Sector 6, punct de reper Metro Militari. Sunați înainte să veniți.' },
      ]}
    />
  </Section>
)
