import type { Metadata } from 'next'
import { getAbout, getHome, getServices } from './content'
import type { Route } from './routes'
import { T } from './strings'
import type { Lang } from './types'

const SITE = 'FD Ingredients'
const URL_ = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')

export const base: Metadata = {
  metadataBase: new URL(URL_),
  title: SITE,
  // An unofficial prototype under a real company's name: never indexed.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
}

const text = async (r: Route, l: Lang): Promise<{ title: string; description: string }> => {
  const t = T[l]
  switch (r.kind) {
    case 'home': {
      const h = (await getHome())[l]
      return { title: h.title, description: h.lead }
    }
    case 'portfolio':
      return { title: t.portfolio, description: t.portfolioLead }
    case 'services':
      return { title: t.services, description: (await getServices())[l].lead }
    case 'about':
      return { title: t.about, description: (await getAbout())[l].lead }
    case 'news':
      return { title: t.news, description: t.newsLead }
    case 'contact':
      return { title: t.contact, description: t.contactLead }
    case 'group':
      return { title: r.group.title[l], description: `${t.ingredients}: ${r.group.items.map((i) => i.title[l]).join(', ')}.` }
    case 'item': {
      const list = r.item.blocks.map((b) => b.title[l]).join(', ')
      return { title: `${r.item.title[l]} | ${r.group.title[l]}`, description: `${r.item.title[l]}${r.item.lead[l] ? ` (${r.item.lead[l]})` : ''}. ${t.ingredients}: ${list || t.offer}.` }
    }
    case 'article':
      return { title: r.article.title[l], description: r.article.summary[l] }
  }
}

export const metadataFor = async (r: Route, l: Lang): Promise<Metadata> => {
  const { title, description } = await text(r, l)
  const full = r.kind === 'home' ? `${SITE}: ${title}` : `${title} | ${SITE}`
  return {
    title: full,
    description,
    alternates: { canonical: r.path[l], languages: r.kind === 'article' ? undefined : { ro: r.path.ro, en: r.path.en } },
    openGraph: { type: 'website', siteName: SITE, locale: l === 'ro' ? 'ro_RO' : 'en_US', title: full, description, url: r.path[l], images: [{ url: '/fdingredients-og.png', width: 1200, height: 630 }] },
  }
}
