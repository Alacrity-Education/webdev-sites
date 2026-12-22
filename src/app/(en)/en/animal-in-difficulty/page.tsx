import React from 'react'
import { Bullets, Ext, PageHead, Todo } from '@/site/components/ui'
import { CENTRE_OFFICIAL, PHONE } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta('/en/animal-in-difficulty', 'Animal in difficulty', 'What to do if you find a sick or injured wild animal in Romania.', 'en')

export default function Page() {
  return (
    <>
      <PageHead title="Found a wild animal in difficulty?">
        <p className="lead">
          Do not go near it before you talk to a wildlife specialist. Even small animals can injure you.
        </p>
        <p className="actions">
          <a className="btn btn-big" href="tel:112">
            Call 112
          </a>
          <a className="btn btn-line btn-big" href={PHONE.href}>
            ACDB, {PHONE.label}
          </a>
        </p>
        <p>
          112 will direct you to the nearest specialised unit. You can also ask the ACDB Centre for help; its contact
          person is on the{' '}
          <Ext href={CENTRE_OFFICIAL} lang="en">
            Centre’s official page (in Romanian)
          </Ext>
          .
        </p>
        <p>
          <Todo lang="en">an emergency number for the Centre. In 2017 ACDB announced the free line 0800 800 778; to be confirmed whether it still works</Todo>
        </p>
      </PageHead>
      <section className="band">
        <div className="wrap split">
          <div>
            <h2>Signs that an animal is sick or injured</h2>
            <Bullets
              items={[
                'It has wounds or is bleeding',
                'It has trouble breathing',
                'It struggles to hold its head up',
                'It struggles to stand or cannot stand',
                'A bird cannot fly properly',
                'It has seizures or walks in circles',
              ]}
            />
            <h2 className="after">Were you bitten?</h2>
            <p>Get medical help at once.</p>
          </div>
          <div>
            <h2>Until help comes</h2>
            <p>Follow these steps only if the specialist does not tell you otherwise.</p>
            <ol className="steps">
              <li>Wear gloves. Wild animals can carry diseases.</li>
              <li>
                Prepare a transport cage or a cardboard box. Make small air holes before the animal goes in, and line the
                bottom with a towel or newspaper.
              </li>
              <li>Keep the animal somewhere quiet and dark. Stress can make it worse.</li>
              <li>Take it to a vet or to the nearest wildlife rehabilitation centre.</li>
            </ol>
          </div>
        </div>
      </section>
    </>
  )
}
