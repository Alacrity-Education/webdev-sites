import React from 'react'
import { A, joined } from '@/components/Md'
import { Phones } from '@/components/Phone'
import { getFirm } from '@/data/site'
import { Section, type SectionProps, Source } from './Section'

const Lines: React.FC<{ lines: string[] }> = ({ lines }) => (
  <address>
    {lines.map((l) => (
      <span className="line" key={l}>
        {l}
      </span>
    ))}
  </address>
)

/** Phones, e-mail, addresses and the company's registration data. `short` leaves the last two rows out. */
export const Contact: React.FC<SectionProps & { short?: boolean }> = async ({ short, ...section }) => {
  const { contact, address, seat, map, official, checked, legalName, cui, register } = await getFirm()
  return (
    <Section {...section}>
      <dl className="facts">
        <div>
          <dt>Telefon</dt>
          <dd className="big">
            <Phones contact={contact} />
          </dd>
        </div>
        <div>
          <dt>E-mail</dt>
          <dd>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </dd>
        </div>
        <div>
          <dt>Punct de lucru</dt>
          <dd>
            <Lines lines={address} />
            <A href={map}>Căutați adresa pe hartă</A>
          </dd>
        </div>
        {!short && (
          <>
            <div>
              <dt>Sediu social</dt>
              <dd>
                <Lines lines={seat} />
              </dd>
            </div>
            <div>
              <dt>Firmă</dt>
              <dd>
                {legalName}, CUI {cui}, {'Reg.\u00a0Com.\u00a0' + register}
              </dd>
            </div>
          </>
        )}
      </dl>
      <Source>
        Date de pe <A href={`${official.url}contact.html`}>pagina oficială de contact</A>, citită la {joined(checked)}.
      </Source>
    </Section>
  )
}
