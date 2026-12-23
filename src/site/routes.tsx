import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { RenderPage } from '@/components/RenderPage'
import { getPage, getPageByKey, getPages } from '@/data/site'
import { addressOf, SITE_NAME, SITE_URL, type Lang } from './strings'

type Args = { params: Promise<{ slug?: string[] }> }

/** What every root layout shares. */
export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  // An unofficial prototype under a real company's name: never indexed.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
  twitter: { card: 'summary_large_image' },
}

/** The three exports of a catch-all route, for one language. */
export const routesFor = (lang: Lang) => {
  const pageOf = async ({ params }: Args) => getPage(lang, (await params).slug?.join('/') ?? 'home')
  return {
    generateStaticParams: async () =>
      (await getPages(lang)).map((p) => ({ slug: p.slug === 'home' ? [] : p.slug.split('/') })),
    generateMetadata: async (args: Args): Promise<Metadata> => {
      const page = await pageOf(args)
      if (!page) return {}
      const other = await getPageByKey(lang === 'ro' ? 'en' : 'ro', page.key)
      const title = page.meta.title ?? `${page.title} | ${SITE_NAME}`
      const { description } = page.meta
      const url = addressOf(lang, page.slug)
      const languages = { [lang]: url, ...(other && { [other.lang]: addressOf(other.lang, other.slug) }) }
      return {
        title,
        description,
        alternates: { canonical: url, languages },
        openGraph: {
          type: 'website', siteName: SITE_NAME, locale: lang === 'ro' ? 'ro_RO' : 'en_GB', title, description, url,
          images: [{ url: '/og.jpg', width: 1200, height: 630, alt: SITE_NAME }],
        },
      }
    },
    Page: async (args: Args) => {
      const page = await pageOf(args)
      if (!page) notFound()
      return <RenderPage page={page} />
    },
  }
}
