import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { Shell } from '@/components/Shell'
import { TrailPage } from '@/components/TrailPage'
import { getPages, getTrails, pageHref, trailHref, TRAILS_PAGE } from './content'
import { t } from './strings'
import type { Lang } from './types'

type Params = { params: Promise<{ path?: string[] }> }
const TRAIL = { ro: 'traseul-', en: 'trail-' }

/** The page or trail at an address, and the address of the same one in the other language. */
const resolve = async (lang: Lang, path: string[] = []) => {
  const other: Lang = lang === 'ro' ? 'en' : 'ro'
  if (path.length === 2 && path[0] === TRAILS_PAGE[lang]) {
    const trails = await getTrails()
    const trail = trails.find((x) => `${TRAIL[lang]}${x.id}` === path[1])
    return trail && { trail, trails, twin: trailHref(trail.id, other) }
  }
  const page = (await getPages(lang)).find((p) => p.slug === (path.join('/') || 'home'))
  if (!page) return undefined
  const twin = (await getPages(other)).find((p) => p.id === page.id)
  if (!twin) throw new Error(`content: page ${page.id} (${page.slug}) has no ${other} version`)
  return { page, twin: pageHref(twin.slug, other) }
}

export const pagesOf = (lang: Lang) => ({
  params: async () => [
    ...(await getPages(lang)).map((p) => ({ path: p.slug === 'home' ? [] : [p.slug] })),
    ...(await getTrails()).map((x) => ({ path: [TRAILS_PAGE[lang], `${TRAIL[lang]}${x.id}`] })),
  ],
  metadata: async ({ params }: Params): Promise<Metadata> => {
    const { path } = await params
    const hit = await resolve(lang, path)
    if (!hit) return {}
    const s = t(lang)
    const [title, description] = 'trail' in hit && hit.trail
      ? [`${s.trail} ${hit.trail.id}: ${hit.trail.name[lang]} | ${s.site}`, hit.trail.intro[lang]]
      : [hit.page!.meta.title ?? `${hit.page!.title} | ${s.site}`, hit.page!.meta.description]
    const url = pageHref(path?.join('/') || 'home', lang)
    return {
      title,
      description,
      alternates: { canonical: url, languages: { [lang]: url, [lang === 'ro' ? 'en' : 'ro']: hit.twin } },
      openGraph: { title, description, url, siteName: s.site, type: 'website', images: ['/og.jpg'], locale: lang === 'ro' ? 'ro_RO' : 'en_GB' },
    }
  },
  Page: async ({ params }: Params) => {
    const hit = await resolve(lang, (await params).path)
    if (!hit) notFound()
    return (
      <Shell lang={lang} twin={hit.twin}>
        {'trail' in hit && hit.trail
          ? <TrailPage lang={lang} trail={hit.trail} trails={hit.trails} />
          : <RenderBlocks blocks={hit.page!.layout} lang={lang} />}
      </Shell>
    )
  },
})
