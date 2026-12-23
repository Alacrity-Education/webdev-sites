import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PAGES } from '@/components/pages'
import { Shell } from '@/components/Shell'
import { ROUTES, type Lang } from './routes'
import { SITE_NAME, T } from './strings'

type Args = { params: Promise<{ slug?: string[] }> }

/** The three page functions of one language's route. */
export const pagesOf = (lang: Lang) => {
  const base = lang === 'ro' ? '' : `/${lang}`
  const keyOf = (slug?: string[]) => {
    const path = [base, ...(slug ?? [])].join('/') || '/'
    return Object.keys(ROUTES).find((k) => ROUTES[k][lang] === path)
  }
  return {
    params: async () =>
      Object.values(ROUTES).map((r) => ({ slug: r[lang].slice(base.length).split('/').filter(Boolean) })),
    metadata: async ({ params }: Args): Promise<Metadata> => {
      const key = keyOf((await params).slug)
      if (!key) return {}
      const { title: t, description } = PAGES[key].meta[lang]
      const title = key === 'home' ? t : `${t} | ${SITE_NAME}`
      const url = ROUTES[key][lang]
      return {
        title,
        description,
        alternates: { canonical: url, languages: ROUTES[key] },
        openGraph: { type: 'website', siteName: SITE_NAME, locale: T[lang].locale, title, description, url, images: ['/images/distribuire.jpg'] },
      }
    },
    Page: async ({ params }: Args) => {
      const key = keyOf((await params).slug)
      if (!key) notFound()
      const { Body } = PAGES[key]
      return (
        <Shell lang={lang} page={key}>
          <Body lang={lang} />
        </Shell>
      )
    },
  }
}
