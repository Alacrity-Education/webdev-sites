import React from 'react'
import { A } from '@/components/Md'
import { getCompany } from '@/data/site'
import { tel, whatsapp } from '@/utilities/siteMetadata'
import { Section } from './Section'
import { Missing } from './Simple'

/** Address, phone, WhatsApp and e-mail. `full` is the Contact page. */
export const Visit = async ({ title, full }: { title?: string; full?: boolean }) => {
  const c = await getCompany()
  const items: [string, React.ReactNode][] = [
    [
      'Adresa',
      <>
        {c.street}, {c.city}, {c.county}
        <br />
        {c.detail}
        <br />
        <A href={c.map}>Căutați adresa pe Google Maps</A>
      </>,
    ],
    ['Telefon', <a href={tel(c.phone)}>{c.phone}</a>],
    ['WhatsApp', <A href={whatsapp(c.phone, 'Bună ziua! Sunt interesat de un produs de pe pagina dvs.')}>{c.phone}</A>],
    ['E-mail', <a href={`mailto:${c.email}`}>{c.email}</a>],
    ...(full ? ([['Persoana de contact', c.contact], ['Firma', c.legalName]] as [string, string][]) : []),
  ]
  return (
    <Section title={title}>
      <dl className="facts">
        {items.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <Missing text={full ? 'programul de lucru, codul fiscal și numărul de la registrul comerțului. Sunați înainte de vizită.' : 'programul de lucru. Sunați înainte de vizită.'} />
    </Section>
  )
}
