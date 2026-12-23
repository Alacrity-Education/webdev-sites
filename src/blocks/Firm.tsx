import React from 'react'
import { A } from '@/components/Md'
import { Phones } from '@/components/Phones'
import { getFirm } from '@/data/site'
import { Section, type SectionProps } from './Section'

/** `full` adds the registration numbers, for the contact page. */
export const Contact: React.FC<SectionProps & { full?: boolean }> = async ({ full, ...section }) => {
  const { address, email, legal, register, taxId } = await getFirm()
  const place = `${address.street}, ${address.town}`
  return (
    <Section {...section}>
      <dl className="facts">
        <div>
          <dt>Telefon</dt>
          <dd>
            <Phones />
          </dd>
        </div>
        <div>
          <dt>E-mail</dt>
          <dd>
            <a href={`mailto:${email}`}>{email}</a>
          </dd>
        </div>
        <div>
          <dt>Adresă</dt>
          <dd>
            <address>{place}</address>
            <A href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`}>Căutați adresa pe hartă</A>
          </dd>
        </div>
        {full && (
          <>
            <div>
              <dt>Denumire</dt>
              <dd>{legal}</dd>
            </div>
            <div>
              <dt>Registrul comerțului</dt>
              <dd>{register}</dd>
            </div>
            <div>
              <dt>Cod fiscal</dt>
              <dd>{taxId}</dd>
            </div>
          </>
        )}
      </dl>
    </Section>
  )
}
