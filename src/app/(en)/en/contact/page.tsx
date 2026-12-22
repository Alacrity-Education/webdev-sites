import React from 'react'
import { Ext, Facts, PageHead, Pic, Todo } from '@/site/components/ui'
import { photo } from '@/site/content'
import { ADDRESS, EMAIL, FACEBOOK, MAP, NAME, PHONE, YOUTUBE } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta('/en/contact', 'Contact', 'Address, phone and e-mail of ACDB in Focșani, Romania.', 'en')

export default async function Page() {
  return (
    <>
      <PageHead title="Contact">
        <p className="lead">
          Found an injured animal? Call <a href="tel:112">112</a> or see{' '}
          <a href="/en/animal-in-difficulty">what to do until help comes</a>.
        </p>
      </PageHead>
      <section className="band">
        <div className="wrap split">
          <div>
            <h2>ACDB office</h2>
            <Facts
              rows={[
                ['Name', <span key="n" lang="ro">{NAME}</span>],
                [
                  'Address',
                  <React.Fragment key="a">
                    <span lang="ro">{ADDRESS}</span>, Romania
                    <br />
                    <Ext href={MAP} lang="en">
                      See it on the map
                    </Ext>
                  </React.Fragment>,
                ],
                ['Phone and fax', <a href={PHONE.href} key="t">{PHONE.label}</a>],
                ['E-mail', <a href={`mailto:${EMAIL}`} key="e">{EMAIL}</a>],
                ['Office hours', <Todo key="p" lang="en">office hours</Todo>],
                [
                  'Social media',
                  <React.Fragment key="s">
                    <Ext href={FACEBOOK} lang="en">
                      Facebook
                    </Ext>
                    ,{' '}
                    <Ext href={YOUTUBE} lang="en">
                      YouTube
                    </Ext>
                  </React.Fragment>,
                ],
              ]}
            />
          </div>
          <div>
            <h2>Rehabilitation Centre</h2>
            <p>
              The Centre is in Petrești, a few kilometres from Focșani.{' '}
              <a href="/en/rehabilitation-centre#contact">How to get to the Centre</a>
            </p>
            <Pic className="shot gap" lang="en" photo={await photo(55)} />
          </div>
        </div>
      </section>
    </>
  )
}
