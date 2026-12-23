import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Film } from '@/blocks/Events'
import { Gallery } from '@/blocks/Gallery'
import { Hero } from '@/components/Hero'
import { getEvents } from '@/data/site'
import { longDate } from '@/utilities/dates'
import { pageMetadata } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export const generateStaticParams = async () => (await getEvents()).map((e) => ({ slug: e.slug }))

export default async function EventPage({ params }: Args) {
  const { slug } = await params
  const all = await getEvents()
  const n = all.findIndex((e) => e.slug === slug)
  if (n < 0) notFound()
  const e = all[n]!
  const newer = all[n - 1]
  const older = all[n + 1]
  return (
    <>
      <Hero hero={{ title: e.title, lead: e.text }}>
        <p className="date">
          <time dateTime={e.date}>{longDate(e.date)}</time>
        </p>
      </Hero>
      {e.video && (
        <div className="wrap film">
          <Film url={e.video} />
        </div>
      )}
      {e.photos.length > 0 && <Gallery items={e.photos.map((image) => ({ image }))} />}
      <nav aria-label="Alte evenimente" className="wrap pager">
        {newer && <Link href={`/noutati/${newer.slug}`}>← {newer.title}</Link>}
        <Link href="/noutati">Toate noutățile</Link>
        {older && <Link href={`/noutati/${older.slug}`}>{older.title} →</Link>}
      </nav>
    </>
  )
}

export const generateMetadata = async ({ params }: Args): Promise<Metadata> => {
  const { slug } = await params
  const e = (await getEvents()).find((x) => x.slug === slug)
  if (!e) return {}
  return pageMetadata({
    slug: `noutati/${e.slug}`,
    title: e.title,
    image: e.cover,
    meta: { description: `${e.title}, ${longDate(e.date)}: ${e.photos.length ? 'fotografii' : 'film'} de la un eveniment la care a participat Tricorp.` },
  })
}
