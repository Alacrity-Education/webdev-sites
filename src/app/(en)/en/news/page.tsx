import React from 'react'
import { Card, day, Ext, PageHead, Todo } from '@/site/components/ui'
import { photo } from '@/site/content'
import { OFFICIAL } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta('/en/news', 'News', 'News from ACDB in English.', 'en')

const NEWS: { date: string; title: string; text: string; path: string; photo?: number }[] = [
  { date: '2026-10-28', title: 'We attended the 5th TusnadEcoBear International Conference', text: 'Our colleagues spoke in Băile Tușnad on 20–23 October, including about how mammals in Putna-Vrancea adapt to the presence of people.', path: 'i-attended-the-5th-edition-of-the-tusnadecobear-international-conference', photo: 53 },
  { date: '2025-09-24', title: 'We intervene directly to preserve meadows and protect butterflies', text: 'Putna Vrancea Natural Park is home to 714 butterfly species.', path: 'we-intervene-directly-to-preserve-meadows-and-protect-butterflies', photo: 52 },
  { date: '2025-09-04', title: 'Special protections for garbage bins in Putna Vrancea Natural Park', text: 'Unprotected rubbish bins change the behaviour of bears.', path: 'special-protections-for-garbage-bins-in-putna-vrancea-natural-park', photo: 63 },
]

export default async function Page() {
  const items = await Promise.all(NEWS.map(async (n) => ({ ...n, pic: n.photo ? await photo(n.photo) : undefined })))
  return (
    <>
      <PageHead lead="The titles lead to the full articles on the official website." title="News" />
      <section className="band">
        <div className="wrap">
          <h2 className="vh">Latest articles in English</h2>
          <ul className="cards three">
            {items.map((n) => (
              <Card
                external
                href={`${OFFICIAL}/${n.path}.html`}
                key={n.path}
                lang="en"
                photo={n.pic}
                sub={<time dateTime={n.date}>{day(n.date, 'en')}</time>}
                text={n.text}
                title={n.title}
              />
            ))}
          </ul>
          <p className="more">
            <Ext href={`${OFFICIAL}/news`} lang="en">
              All news in English
            </Ext>
            <a href="/stiri" hrefLang="ro">
              More recent news, in Romanian
            </a>
          </p>
        </div>
      </section>
      <section className="band tint">
        <div className="wrap split">
          <div id="annual-reports">
            <h2>Annual reports</h2>
            <p>The reports for 2021, 2022 and 2023 are published in Romanian.</p>
            <p className="more">
              <a href="/stiri/rapoarte-anuale" hrefLang="ro">
                See the reports
              </a>
            </p>
            <p>
              <Todo lang="en">the annual reports for 2024 and 2025</Todo>
            </p>
          </div>
          <div id="newsletter">
            <h2>Newsletter</h2>
            <p>ACDB sends an e-mail when it publishes news. You can unsubscribe at any time.</p>
            <p className="more">
              <Ext href={`${OFFICIAL}/newsletter`} lang="en">
                Sign up on the official website (in Romanian)
              </Ext>
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
