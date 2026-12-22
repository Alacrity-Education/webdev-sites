import React from 'react'
import { Bank } from '@/site/components/Bank'
import { Ext, PageHead, Pic } from '@/site/components/ui'
import { photo } from '@/site/content'
import { ADDRESS, CARD, CARD_OTHER, CONTRACT, EMAIL, FORM230, PAGO, TEAMING } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta('/en/get-involved', 'Support ACDB', 'Give by card, bank transfer or monthly, donate food, or volunteer.', 'en')

export default async function Page() {
  return (
    <>
      <PageHead
        lead="Your money goes to food, medicines and treatment for the animals at the Centre, and to wildlife conservation."
        title="Support ACDB"
      />
      <section className="band">
        <div className="wrap split">
          <div id="card">
            <h2>By card</h2>
            <p>Choose an amount in Romanian lei. You pay on the page of the NETOPIA payment service.</p>
            <p className="actions">
              {CARD.map(([l, h]) => (
                <Ext className="btn" href={h} key={h} lang="en">
                  {l}
                </Ext>
              ))}
              <Ext className="btn btn-line" href={CARD_OTHER} lang="en">
                Other amount
              </Ext>
            </p>
          </div>
          <div id="transfer">
            <h2>Bank transfer</h2>
            <Bank lang="en" />
          </div>
        </div>
      </section>
      <section className="band tint">
        <div className="wrap split">
          <div>
            <h2>1 euro a month</h2>
            <p>
              Sign up once on Teaming with an e-mail address and a card. The donation of 1 euro repeats every month, with
              no fees.
            </p>
            <p className="actions">
              <Ext className="btn" href={TEAMING} lang="en">
                Give 1 euro a month
              </Ext>
              <Ext className="btn btn-line" href={PAGO} lang="en">
                Donate with PAGO
              </Ext>
            </p>
          </div>
          <Pic className="shot" lang="en" photo={await photo(41)} />
        </div>
      </section>
      <section className="band">
        <div className="wrap split">
          <div>
            <h2>If you pay tax in Romania</h2>
            <p>
              You can direct 3.5% of your income tax to ACDB at no cost to you. ACDB gives 25 March of each year as the
              deadline.
            </p>
            <p className="more">
              <Ext href={FORM230} lang="en">
                Online form 230 (in Romanian)
              </Ext>
            </p>
          </div>
          <div>
            <h2>For companies</h2>
            <p>
              Companies can direct up to 20% of their profit tax. Sign the contract by 31 December and send it to ACDB,{' '}
              {ADDRESS}. You can also hold a team-building day at the Centre.
            </p>
            <p className="more">
              <Ext href={CONTRACT} lang="en">
                Sponsorship contract (docx, in Romanian)
              </Ext>
            </p>
          </div>
        </div>
      </section>
      <section className="band tint" id="volunteering">
        <div className="wrap split">
          <div>
            <h2>Volunteering</h2>
            <p>
              We work with volunteers from Romania and abroad who care about conservation, studying biodiversity,
              fieldwork or communication.
            </p>
            <ol className="steps">
              <li>
                Send a letter of intent and your CV to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
              </li>
              <li>We read your application. If you are a good match, we invite you to an interview.</li>
            </ol>
            <p className="more">
              <a href="/en/rehabilitation-centre#donate-food">Donate food instead</a>
            </p>
          </div>
          <Pic className="shot" lang="en" photo={await photo(26)} sizes="(min-width: 900px) 36rem, 100vw" />
        </div>
      </section>
    </>
  )
}
