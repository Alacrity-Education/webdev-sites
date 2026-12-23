import React from 'react'
import { Body } from '@/components/Body'
import { getTerms } from '@/data/site'

export const Glossary: React.FC = async () => {
  const terms = await getTerms()
  return (
    <div className="glossary">
      <nav aria-label="Afecțiuni">
        <ul>
          {terms.map((t) => (
            <li key={t.id}>
              <a href={`#${t.id}`}>{t.title}</a>
            </li>
          ))}
        </ul>
      </nav>
      <div>
        {terms.map((t) => (
          <article className="stack" id={t.id} key={t.id}>
            <h2>
              {t.title}
              {t.also && <span>{t.also}</span>}
            </h2>
            <Body lines={t.text} />
          </article>
        ))}
      </div>
    </div>
  )
}
