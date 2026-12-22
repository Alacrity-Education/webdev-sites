import type { ReactNode } from 'react'

import type { ImageKey } from '@content/images'
import { words } from '@content/site'
import { Ask, Img } from '@/components/Bits'
import type { MenuLink } from '@/components/SiteMenu'
import { product } from '@/site/content'
import { DOORS, link, part, WINDOWS } from '@/site/menu'
import type { Lang } from '@/site/routes'

const Card = ({ lang, img, title, links }: { lang: Lang; img?: ImageKey; title: ReactNode; links?: MenuLink[] }) => (
  <li className={img ? undefined : 'cat-plain'}>
    {img && <div className="cat-pic"><Img name={img} lang={lang} alt="" /></div>}
    <div>
      <h2>{title}</h2>
      {links && <ul>{links.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}</ul>}
    </div>
  </li>
)

/** The product groups in the order of the official menu. */
export function Products({ lang }: { lang: Lang }) {
  const w = words(lang)
  const single = (l: MenuLink) => <a href={l.href}>{l.label}</a>
  return (
    <>
      <div className="page-head"><div className="wrap"><h1>{w.productsTitle}</h1><p className="lead">{w.productsLead}</p></div></div>
      <div className="wrap body">
        <ul className="cats">
          <Card lang={lang} img="gear" title={w.windows} links={WINDOWS.map((k) => link(k, lang))} />
          <Card lang={lang} img="lockPoints" title={w.doors} links={DOORS.map((k) => link(k, lang))} />
          <Card lang={lang} img="bar" title={single(link('weatherBars', lang))} />
          <Card lang={lang} img="shutterHouse" title={single(link('shutters', lang))} />
          <Card lang={lang} img="screwFrame" title={single(link('screws', lang))} />
          <Card lang={lang} title={product('more', lang).name} links={(['sealants', 'handles', 'nets'] as const).map((k) => part(k, lang))} />
        </ul>
      </div>
      <Ask lang={lang} />
    </>
  )
}
