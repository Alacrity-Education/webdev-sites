import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { words } from '@content/site'
import { Shell } from '@/components/Shell'
import { About } from '@/views/About'
import { Catalogues } from '@/views/Catalogues'
import { Home } from '@/views/Home'
import { Product } from '@/views/Product'
import { Products } from '@/views/Products'

import { product } from './content'
import { hasPage, href, LANGS, pagesIn, ROUTES, type Lang, type PageKey } from './routes'

const LOCALE = { hu: 'hu_HU', ro: 'ro_RO', en: 'en_GB' }

const head = (key: PageKey, lang: Lang): { title: string; description: string } => {
  const w = words(lang)
  switch (key) {
    case 'home': return { title: w.homeMeta, description: w.homeDesc }
    case 'products': return { title: `${w.productsTitle} | Pegazus`, description: w.productsDesc }
    case 'catalogues': return { title: `${w.catTitle} | Pegazus`, description: w.catDesc }
    case 'about': return { title: `${w.aboutMeta} | Pegazus`, description: w.aboutDesc }
    default: { const p = product(key, lang); return { title: `${p.title} | Pegazus`, description: p.description } }
  }
}

const View = ({ page, lang }: { page: PageKey; lang: Lang }) => {
  switch (page) {
    case 'home': return <Home lang={lang} />
    case 'products': return <Products lang={lang} />
    case 'catalogues': return <Catalogues lang={lang} />
    case 'about': return <About lang={lang} />
    default: return <Product lang={lang} page={page} />
  }
}

type Args = { params: Promise<{ path?: string[] }> }

/** Everything the three language trees share: which paths exist, what they show, their title and description. */
export const pagesOf = (lang: Lang) => {
  const find = (path: string[] = []) => pagesIn(lang).find((k) => ROUTES[k][lang] === path.join('/'))
  const params = () => pagesIn(lang).map((k) => ({ path: ROUTES[k][lang] ? ROUTES[k][lang].split('/') : [] }))

  const metadata = async ({ params }: Args): Promise<Metadata> => {
    const key = find((await params).path)
    if (!key) return {}
    const { title, description } = head(key, lang)
    const url = href(key, lang)
    return {
      title,
      description,
      robots: { index: false, follow: false },
      alternates: { canonical: url, languages: Object.fromEntries(LANGS.filter((l) => hasPage(key, l)).map((l) => [l, href(key, l)])) },
      openGraph: { title, description, url, siteName: 'Pegazus', locale: LOCALE[lang], images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Pegazus' }] },
    }
  }

  const Page = async ({ params }: Args) => {
    const key = find((await params).path)
    if (!key) notFound()
    return <Shell lang={lang} page={key}><View page={key} lang={lang} /></Shell>
  }
  return { params, metadata, Page }
}
