import React from 'react'
import { pageMeta } from '@/site/meta'
import { EMAIL, EMAIL_MARKETING, FACEBOOK, MAP, PHONES, YOUTUBE } from '@/site/nav'
import { Ext, Fact, PageHead, Section } from '@/site/parts'

export const metadata = pageMeta('/en/contact', 'Contact', 'Address, phone numbers and e-mail of “Prichindel” Puppet Theatre Alba Iulia.', 'en')

const Phones = () => (
  <>
    <a href={PHONES[0]!.href}>+40 372 758 351</a>
    <br />
    <a href={PHONES[1]!.href}>+40 258 811 752</a>
    <br />
  </>
)

export default function Contact() {
  return (
    <>
      <PageHead title="Contact">
        <p>
          Str. Andrei Mureșanu nr.&nbsp;3, 510117 Alba Iulia, Alba County, Romania.{' '}
          <Ext href={MAP} lang="en">
            See the map
          </Ext>
        </p>
      </PageHead>
      <Section>
        <dl className="facts">
          <Fact title="Literary secretariat">
            <Phones />
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </Fact>
          <Fact title="Marketing">
            <Phones />
            <a href={`mailto:${EMAIL_MARKETING}`}>{EMAIL_MARKETING}</a>
          </Fact>
          <Fact title="Accounting">
            <a href="tel:+40749264938">+40 749 264 938</a>
            <br />
            <a href="mailto:contabilitate@teatrulalba.ro">contabilitate@teatrulalba.ro</a>
          </Fact>
          <Fact title="Box office">Monday to Friday, 9:00–14:00, and 30 minutes before a performance. Cash only.</Fact>
          <Fact title="Online">
            <Ext href={FACEBOOK} lang="en">Facebook</Ext>
            <br />
            <Ext href={YOUTUBE} lang="en">YouTube</Ext>
          </Fact>
        </dl>
      </Section>
    </>
  )
}
