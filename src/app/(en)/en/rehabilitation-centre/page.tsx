import React from 'react'
import { Ext, Facts, PageHead, Pic, Todo } from '@/site/components/ui'
import { photo } from '@/site/content'
import { CENTRE_OFFICIAL, EMAIL, PAGO, PHONE } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta('/en/rehabilitation-centre', 'Wildlife Rehabilitation Centre', 'ACDB’s centre in Petrești, Vrancea, has treated and released injured, sick and orphaned wild animals since 2007.', 'en')

const STORIES: [string, string][] = [
  ['Pistrui, the first lynx cub rehabilitated in Romania', 'He was cared for at the Centre and released in the mountains of Vrancea.'],
  ['Tihuța and Fulger, two orphaned lynx cubs', 'After two years of rehabilitation they were released in the Vrancea Mountains with satellite collars that showed where they were every day.'],
  ['The chained bear cub', 'It had spent many days tied to a post in the sun. We took it in and cared for it at the Centre.'],
  ['The swan of Ciușlea', 'It arrived exhausted and injured. Now it is free on the lake, with other swans.'],
]

export default async function Page() {
  return (
    <>
      <PageHead
        lead="Injured, sick or orphaned wild animals come here to be treated and prepared for life in the wild."
        title="Wildlife Rehabilitation Centre"
      >
        <p className="actions">
          <a className="btn" href="/en/animal-in-difficulty">
            I found an injured animal
          </a>
        </p>
      </PageHead>
      <section className="band">
        <div className="wrap split">
          <div>
            <h2>About the Centre</h2>
            <p>
              ACDB founded the Centre in 2007 on the site of the former zoo in Petrești, a few kilometres from Focșani.
              It was the first authorised centre in Romania and, according to ACDB, is the largest by area. The year is the one on the
              Centre’s official page; <Ext href="https://www.acdb.ro/about-us">ACDB’s page about itself</Ext> gives 2004.
            </p>
            <p>
              Vets, biologists and volunteers work here. The Centre can take in any species of Romanian wildlife, from
              small birds to bears, wolves and lynxes.
            </p>
            <p>
              It is authorised nationwide but gives priority to cases in the region. Cases near other centres are sent to
              them, because time matters.
            </p>
          </div>
          <Pic className="shot" lang="en" photo={await photo(57)} />
        </div>
      </section>
      <section className="band tint" id="success-stories">
        <div className="wrap split">
          <div>
            <h2>Success stories</h2>
            <ul className="stories">
              {STORIES.map(([t, p]) => (
                <li key={t}>
                  <h3>{t}</h3>
                  <p>{p}</p>
                </li>
              ))}
            </ul>
          </div>
          <Pic className="shot" lang="en" photo={await photo(41)} />
        </div>
      </section>
      <section className="band">
        <div className="wrap split">
          <div id="volunteer">
            <h2>Come as a volunteer!</h2>
            <p>
              Do you love nature and want to help rescue wild animals? Write to us at{' '}
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
            </p>
            <p className="more">
              <a href="/en/get-involved#volunteering">How to apply</a>
            </p>
          </div>
          <div id="donate-food">
            <h2>Donate food!</h2>
            <p>
              The Centre needs cereals, concentrated pellets, fruit, alfalfa and hay. Write to{' '}
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a> and our team will collect them. Cereals can also be left in the
              special boxes in the villages of Biliești and Vânători.
            </p>
            <p className="more">
              <Ext href={PAGO} lang="en">
                Donate with PAGO
              </Ext>
            </p>
          </div>
        </div>
      </section>
      <section className="band tint" id="contact">
        <div className="wrap">
          <h2>Contact and access</h2>
          <Facts
            rows={[
              ['Emergencies', <a href="tel:112" key="1">112</a>],
              ['ACDB phone', <a href={PHONE.href} key="2">{PHONE.label}</a>],
              [
                'Centre phone',
                <React.Fragment key="3">
                  <Todo lang="en">an emergency number for the Centre. In 2017 ACDB announced the free line 0800 800 778; to be confirmed whether it still works</Todo>
                  <br />
                  The contact person is on the{' '}
                  <Ext href={CENTRE_OFFICIAL} lang="en">
                    Centre’s official page (in Romanian)
                  </Ext>
                  .
                </React.Fragment>,
              ],
              ['E-mail', <a href={`mailto:${EMAIL}`} key="4">{EMAIL}</a>],
              ['How to get here', 'Take the E85 to the roundabout at the junction with county road DJ204E, then drive 1 km on communal road DC144.'],
              ['Opening hours', <Todo key="5" lang="en">opening hours, and whether the Centre can be visited</Todo>],
            ]}
          />
        </div>
      </section>
    </>
  )
}
