import React from 'react'
import { Md } from '@/components/Md'

/** Terms from A to Z, with links to each letter. */
export const Glossary: React.FC<{ terms: { term: string; text: string }[] }> = ({ terms }) => {
  const letters = [...new Set(terms.map((t) => t.term[0]!.toUpperCase()))]
  return (
    <section className="band">
      <div className="wrap stack">
        <nav aria-label="Litere" className="letters">
          {letters.map((l) => (
            <a href={`#litera-${l.toLowerCase()}`} key={l}>
              {l}
            </a>
          ))}
        </nav>
        {letters.map((l) => (
          <section className="letter" id={`litera-${l.toLowerCase()}`} key={l}>
            <h2>{l}</h2>
            <dl className="facts">
              {terms
                .filter((t) => t.term[0]!.toUpperCase() === l)
                .map((t) => (
                  <div key={t.term}>
                    <dt>{t.term}</dt>
                    <dd>
                      <Md>{t.text}</Md>
                    </dd>
                  </div>
                ))}
            </dl>
          </section>
        ))}
      </div>
    </section>
  )
}
