import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import React from 'react'

import { PageHero } from '@/blocks/ccs/Heroes'
import { getClubs, getEvents, GROUP_NAMES } from '@/components/ccs/content'
import { A, ClubCard, EventCard, Missing, Photo, Section } from '@/components/ccs/ui'
import { generateMeta } from '@/utilities/generateMeta'

type Args = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export async function generateStaticParams() {
  return (await getClubs()).map(({ slug }) => ({ slug }))
}

export default async function ClubPage({ params }: Args) {
  const { slug } = await params
  const clubs = await getClubs()
  const index = clubs.findIndex((c) => c.slug === slug)
  const club = clubs[index]
  if (!club) notFound()

  const { upcoming, past } = await getEvents()
  const events = [...upcoming, ...past].filter((e) => e.clubs.some((c) => c.slug === slug))
  const others = [
    ...clubs.filter((c) => c.group === club.group && c.slug !== slug),
    ...[...clubs.slice(index + 1), ...clubs.slice(0, index)].filter((c) => c.group !== club.group),
  ].slice(0, 3)

  return (
    <main id="continut">
      <PageHero
        title={club.name}
        kicker={
          <>
            <Link href="/cluburi">Cluburi</Link> / {GROUP_NAMES[club.group]}
          </>
        }
        lead={club.kind + (club.since ? `, din ${club.since}` : '')}
        image={club.image}
      />

      <div className="section">
        <div className="wrap with-aside">
          <div className="prose">
            <p className="lead">{club.lead}</p>
            {club.body.map(([heading, text]) => (
              <section key={heading}>
                <h2>{heading}</h2>
                <p>{text}</p>
              </section>
            ))}
          </div>
          <aside className="box">
            <h2>Ce găsești aici</h2>
            <ul className="bullets bullets--one">
              {club.learn.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
            {club.facts?.map(([k, v]) => (
              <p key={k}>
                <strong>{k}:</strong> {v}
              </p>
            ))}
            <p>
              <Link href="/inscrieri" className="button">
                Cum te înscrii
              </Link>
            </p>
            <Missing>
              {club.placeholder ??
                'Orarul și tarifele nu sunt publicate pe pagina oficială a clubului.'}
            </Missing>
            <ul>
              {[...club.links, ['Pagina oficială a clubului', club.source]].map(([label, href]) => (
                <li key={href}>
                  <A href={href!}>{label}</A>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>

      {!!club.gallery?.length && (
        <Section heading="Fotografii">
          <div className={club.gallery.length > 1 ? 'gallery gallery--pair' : 'gallery'}>
            {club.gallery.map((img) => (
              <Photo
                key={img.id}
                image={img}
                className="rounded"
                crop={club.gallery!.length > 1 ? 3 / 2 : undefined}
                sizes={club.gallery!.length > 1 ? '(max-width: 640px) 100vw, 620px' : '100vw'}
              />
            ))}
          </div>
        </Section>
      )}

      {events.length > 0 && (
        <Section heading="Pe scenă">
          <ul className="cards">
            {events.map((e) => (
              <EventCard key={e.slug} event={e} />
            ))}
          </ul>
        </Section>
      )}

      <Section heading="Vezi și" tint>
        <ul className="cards">
          {others.map((c) => (
            <ClubCard key={c.slug} club={c} short />
          ))}
        </ul>
      </Section>
    </main>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug } = await params
  const club = (await getClubs()).find((c) => c.slug === slug)
  if (!club) return {}
  return generateMeta({
    doc: { meta: { title: club.name, description: `${club.kind}. ${club.short}` } } as never,
    path: `/cluburi/${slug}`,
  })
}
