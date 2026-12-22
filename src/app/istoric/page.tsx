import React from 'react'
import { pageMeta } from '@/site/meta'
import { Ext, PageHead, Section } from '@/site/parts'
import { REPORT_2025 } from '@/site/nav'
import { AWARDS, DIRECTORS, LANDMARKS, TIMELINE, TOURS } from './data'

export const metadata = pageMeta(
  '/istoric',
  'Scurt istoric',
  'Istoria Teatrului „Vasilache” din Botoșani, din 1953 până azi: spectacole de referință, premii, turnee și directori.',
)

export default function History() {
  return (
    <>
      <PageHead title="Scurt istoric">
        <p>
          Peste 70 de ani de povești: Creangă, Eminescu și Sadoveanu, dar și Andersen, Perrault, Frații
          Grimm, Kipling și Shakespeare.
        </p>
      </PageHead>
      <Section>
        <ol className="timeline">
          {TIMELINE.map(([year, text, page]) => (
            <li key={year + text}>
              <strong>{year}</strong>
              <p>
                {text}
                {page && (
                  <>
                    {' '}
                    (<Ext href={REPORT_2025}>raportul de activitate pe 2025, p. {page}</Ext>)
                  </>
                )}
              </p>
            </li>
          ))}
        </ol>
      </Section>
      <Section title="Premii" tint>
        <p>Peste 60 de premii și distincții la festivaluri din țară și din străinătate. Printre ele:</p>
        <dl className="credits">
          {AWARDS.map(([year, items]) => (
            <div key={year}>
              <dt>{year}</dt>
              <dd>
                <ul>
                  {items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </Section>
      <Section title="Spectacole de referință">
        <ul className="columns">
          {LANDMARKS.map(([title, year]) => (
            <li key={title + year}>
              {title} <span>{year}</span>
            </li>
          ))}
        </ul>
      </Section>
      <Section title="Turnee în străinătate" tint>
        <dl className="credits">
          {TOURS.map(([country, where]) => (
            <div key={country}>
              <dt>{country}</dt>
              <dd>{where}</dd>
            </div>
          ))}
        </dl>
      </Section>
      <Section title="Directorii teatrului">
        <ul className="columns">
          {DIRECTORS.map(([name, years]) => (
            <li key={name}>
              {name} <span>{years}</span>
            </li>
          ))}
        </ul>
        <p className="more">
          <Ext href="https://teatrulvasilache.ro/istoric.html">
            Istoricul complet, cu toate premiile și lista regizorilor
          </Ext>
        </p>
      </Section>
    </>
  )
}
