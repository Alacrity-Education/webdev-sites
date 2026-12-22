import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { groupOf, IDS, path, type PageId } from '@content/routes'
import { type Lang, OFFICIAL, PHONES } from '@content/site'

import { CallButtons, Pic, Tel } from './Bits'
import { PAGES } from './menu'

const T = {
  ro: {
    any: 'Ne puteți suna la orice oră din zi și din noapte.', call: 'Sunați la', or: 'sau',
    source: (d: string) => <>Informații de pe site-ul oficial, pagină modificată ultima dată la {d}. Pentru situația de azi, sunați.</>, page: 'Vedeți pagina oficială',
  },
  en: {
    any: 'You can call us at any time of day or night.', call: 'Call', or: 'or',
    source: (d: string) => <>Information from the official website, a page last changed on {d}. For the situation today, please call.</>, page: 'See the official page',
  },
}
const day = (iso: string, lang: Lang) =>
  new Intl.DateTimeFormat(lang === 'ro' ? 'ro-RO' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(iso))

const prefix = (lang: Lang) => (lang === 'ro' ? '/' : '/en/')
export const params = (lang: Lang) =>
  IDS.map((id) => ({ slug: id === 'home' ? [] : path(id, lang).slice(prefix(lang).length).split('/') }))
const find = (lang: Lang, slug: string[] = []) =>
  IDS.find((id) => path(id, lang) === (slug.length ? prefix(lang) + slug.join('/') : path('home', lang)))

export function pageMetadata(lang: Lang, slug?: string[]): Metadata {
  const id = find(lang, slug)
  if (!id) return {}
  const p = PAGES[lang][id]
  return {
    title: `${p.title} | DenisAlex`, description: p.desc,
    alternates: { canonical: path(id, lang), languages: { ro: path(id, 'ro'), en: path(id, 'en') } },
    openGraph: { title: p.title, description: p.desc, url: path(id, lang), siteName: 'DenisAlex', locale: lang === 'ro' ? 'ro_RO' : 'en_GB', type: 'website',
      images: [{ url: `/brand/share-${lang}.png`, width: 1200, height: 630, alt: `DenisAlex, ${PAGES[lang].home.title}: ${PHONES.funeral.join(', ')}` }] },
    twitter: { card: 'summary_large_image' },
  }
}

export function SitePage({ lang, slug }: { lang: Lang; slug?: string[] }) {
  const id: PageId | undefined = find(lang, slug)
  if (!id) notFound()
  const p = PAGES[lang][id]
  const t = T[lang]
  const source = (
    <div className="wrap source"><p className="small">{t.source(day(p.mod, lang))} <a href={OFFICIAL + p.src}>{t.page}</a></p></div>
  )
  if (id === 'home')
    return (
      <>
        <div className="hero">
          <div className="hero-panel">
            <h1>{p.title}</h1>
            <p className="lead">{p.lead}</p>
            <CallButtons numbers={PHONES.funeral} lang={lang} />
            <p className="hero-note">{t.any}</p>
          </div>
          <div className="hero-photo"><Pic id="inger" lang={lang} eager /></div>
        </div>
        {p.body}
        {source}
      </>
    )
  const group = groupOf(id)
  const numbers = p.monuments ? PHONES.monuments : PHONES.funeral
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          {group && group !== id && <p className="trail"><a href={path(group, lang)}>{PAGES[lang][group].nav}</a></p>}
          <h1>{p.title}</h1>
          {p.lead && <p className="lead">{p.lead}</p>}
          {id !== 'contact' && <p className="head-call">{t.call} {numbers.map((n, i) => <span key={n}>{i > 0 && ` ${t.or} `}<Tel n={n} /></span>)}</p>}
        </div>
      </div>
      {p.body}
      {source}
    </>
  )
}
