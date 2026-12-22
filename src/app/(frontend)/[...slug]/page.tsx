import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'
import { Blocks } from '@/muzeu/Blocks'
import { getEvents, getPage, getPages } from '@/muzeu/content'
import { formatRange } from '@/muzeu/dates'
import { EventPage } from '@/muzeu/EventPage'
import { PageHero } from '@/muzeu/Hero'
import { pageMeta } from '@/muzeu/meta'

type Args = { params: Promise<{ slug?: string[] }> }
const slugOf = async (params: Args['params']) =>
  ((await params).slug ?? ['home']).map(decodeURIComponent).join('/')
const findEvent = async (slug: string) =>
  (await getEvents()).find((e) => e.body && `${e.list}/${e.slug}` === slug)

export const dynamicParams = false
export async function generateStaticParams() {
  const pages = (await getPages()).filter((p) => p.slug !== 'home').map((p) => p.slug)
  const events = (await getEvents()).filter((e) => e.body).map((e) => `${e.list}/${e.slug}`)
  return [...pages, ...events].map((s) => ({ slug: s.split('/') }))
}

export default async function Page({ params }: Args) {
  const slug = await slugOf(params)
  const page = await getPage(slug)
  if (page)
    return (
      <main id="continut">
        <PageHero hero={page.hero} />
        <Blocks blocks={page.layout} />
      </main>
    )
  const event = await findEvent(slug)
  if (!event) notFound()
  return <EventPage event={event} />
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const slug = await slugOf(params)
  const page = await getPage(slug)
  if (page) return pageMeta(page.meta, slug === 'home' ? '/' : `/${slug}`, page.hero.image)
  const e = await findEvent(slug)
  if (!e) return {}
  const description = `${e.kind}, ${formatRange(e.start, e.end)}. ${e.summary}`
  return pageMeta({ title: e.title, description }, `/${slug}`, e.image)
}
