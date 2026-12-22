import React from 'react'
import { getPhoto } from '@/site/content'
import { pageMeta } from '@/site/meta'
import { EMAIL, EMAIL_MARKETING, FACEBOOK, MAP, OFFICIAL, PHONES, YOUTUBE } from '@/site/nav'
import { Docs, Ext, Fact, PageHead, Section } from '@/site/parts'
import { Pic } from '@/site/Pic'

export const metadata = pageMeta('/contact', 'Contact', 'Adresa, telefoanele și e-mailurile Teatrului de Păpuși „Prichindel” Alba Iulia, str. Andrei Mureșanu nr. 3.')

const Phones = () => (
  <>
    <a href={PHONES[0]!.href}>{PHONES[0]!.label}</a>
    <br />
    <a href={PHONES[1]!.href}>{PHONES[1]!.label}</a>
    <br />
  </>
)
const pdf = `${OFFICIAL}wp-content/uploads/`

export default async function Contact() {
  const photo = await getPhoto(2)
  return (
    <>
      <PageHead title="Contact">
        <p>
          Str. Andrei Mureșanu nr.&nbsp;3, 510117 Alba Iulia, jud. Alba. <Ext href={MAP}>Vezi pe hartă</Ext>
        </p>
      </PageHead>
      <Section>
        <dl className="facts">
          <Fact title="Secretariat literar">
            <Phones />
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </Fact>
          <Fact title="Marketing cultural">
            <Phones />
            <a href={`mailto:${EMAIL_MARKETING}`}>{EMAIL_MARKETING}</a>
          </Fact>
          <Fact title="Contabilitate">
            <a href="tel:+40749264938">0749 264 938</a>
            <br />
            <a href="mailto:contabilitate@teatrulalba.ro">contabilitate@teatrulalba.ro</a>
          </Fact>
          <Fact title="Casieria">
            De luni până vineri, 9:00–14:00, și cu 30 de minute înainte de spectacol. <a href="/bilete">Prețuri</a>
          </Fact>
          <Fact title="Pe internet">
            <Ext href={FACEBOOK}>Facebook</Ext>
            <br />
            <Ext href={YOUTUBE}>YouTube</Ext>
          </Fact>
        </dl>
        <Pic photo={photo} sizes="(min-width: 1180px) 1180px, 90vw" className="wide" />
      </Section>
      <Section title="Cereri, informații, reclamații" id="cereri" tint>
        <p>
          Cererile se pot trimite la <a href={`mailto:${EMAIL}`}>{EMAIL}</a> sau prin{' '}
          <Ext href={`${OFFICIAL}cereri-informatii-reclamatii/`}>formularul de pe site-{'\u2060'}ul teatrului</Ext>.
          Formulare pentru informații de interes public (Legea 544/2001):
        </p>
        <Docs
          items={[
            { label: 'Solicitare de informații publice', href: `${pdf}2023/09/Solicitare-info-publice.pdf`, note: 'PDF' },
            { label: 'Reclamație administrativă, model 1', href: `${pdf}2023/09/Reclamatie-administrativa-1.pdf`, note: 'PDF' },
            { label: 'Reclamație administrativă, model 2', href: `${pdf}2023/09/Reclamatie-administrativa-2.pdf`, note: 'PDF' },
          ]}
        />
      </Section>
    </>
  )
}
