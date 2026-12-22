import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'
import { Blocks, HomeHero, PageTitle } from '@/muzeu/Blocks'
import { getEvents, getPage, getPages, pathOf } from '@/muzeu/content'
import { EventPage } from '@/muzeu/EventPage'
import { pageMeta } from '@/muzeu/meta'

// One route for pages (content/pages) and for exhibitions and events (content/events),
// because /expozitii/permanenta is a page and /expozitii/<name> an exhibition.
type Args = { params: Promise<{ slug?: string[] }> }
const slugOf = async (params: Args['params']) =>
  ((await params).slug ?? ['home']).map(decodeURIComponent).join('/')
const findEvent = async (slug: string) => (await getEvents()).find((e) => pathOf(e) === `/${slug}`)

export const dynamicParams = false
export async function generateStaticParams() {
  const pages = (await getPages()).filter((p) => p.slug !== 'home').map((p) => p.slug)
  const events = (await getEvents()).map((e) => pathOf(e).slice(1))
  return [...pages, ...events].map((s) => ({ slug: s.split('/') }))
}

export default async function Page({ params }: Args) {
  const slug = await slugOf(params)
  const page = await getPage(slug)
  if (!page) {
    const event = await findEvent(slug)
    if (!event) notFound()
    return <EventPage e={event} />
  }
  return (
    <>
      {slug === 'home' ? <HomeHero hero={page.hero} /> : <PageTitle hero={page.hero} />}
      <Blocks blocks={page.layout} />
    </>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const slug = await slugOf(params)
  const page = await getPage(slug)
  if (page) return pageMeta(page.meta, slug === 'home' ? '/' : `/${slug}`)
  const e = await findEvent(slug)
  return e ? pageMeta({ title: e.title, description: e.summary }, pathOf(e)) : {}
}
