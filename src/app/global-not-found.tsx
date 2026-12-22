import type { Metadata } from 'next'
import React from 'react'
import { Document } from '@/components/Document'
import { getTexts } from '@/data/site'
import { href, type Lang } from '@/lib/i18n'
import { baseMetadata } from '@/lib/metadata'

export const metadata: Metadata = {
  ...baseMetadata,
  title: 'Pagina nu a fost găsită | Pizza Drăguș',
  description: 'Adresa căutată nu există pe acest site.',
}

/** One page for the three languages: the server cannot tell which one the visitor was reading. */
export default async function NotFound() {
  const [ro, ...rest] = await Promise.all((['ro', 'en', 'de'] as Lang[]).map(async (lang) => ({ lang, t: await getTexts(lang) })))
  return (
    <Document lang="ro">
      <div className="page-head">
        <div className="wrap">
          <h1>{ro!.t.notFound.title}</h1>
          <p className="lead">{ro!.t.notFound.text}</p>
          <p className="actions">
            <a className="btn" href={href('meniu', 'ro')}>
              {ro!.t.home.menuButton}
            </a>
          </p>
          {rest.map(({ lang, t }) => (
            <p key={lang} lang={lang}>
              {t.notFound.title}. {t.notFound.text} <a href={href('meniu', lang)}>{t.home.menuButton}</a>
            </p>
          ))}
        </div>
      </div>
    </Document>
  )
}
