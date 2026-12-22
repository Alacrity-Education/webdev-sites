import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import React from 'react'

import { PageHero } from '@/blocks/ccs/PageHero'
import { getClubs, getEvents, GROUPS } from '@/components/ccs/content'
import { ClubPicture, Missing, Photo } from '@/components/ccs/ui'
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
  const group = GROUPS.find((g) => g.id === club.group)!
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
            <Link href="/cluburi">Cluburi</Link> /{' '}
            <Link href={`/cluburi#${group.id}`}>{group.name}</Link>
          </>
        }
        lead={club.kind + (club.since ? `, din ${club.since}` : '')}
      >
        <div className="page-hero__windows">
          <ClubPicture club={club} eager sizes="(max-width: 900px) 100vw, 640px" />
        </div>
      </PageHero>

      <div className="wrap section club">
        <div className="club__body">
          <p className="lead">{club.lead}</p>
          {club.body.map(([heading, text]) => (
            <section key={heading}>
              <h2>{heading}</h2>
              <p>{text}</p>
            </section>
          ))}
        </div>
        <aside className="club__aside">
          <h2>Ce găsești aici</h2>
          <ul>
            {club.learn.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
          {club.facts?.map(([k, v]) => (
            <p key={k}>
              <strong>{k}:</strong> {v}
            </p>
          ))}
          <Link href="/inscrieri" className="button button--big button--yellow">
            Cum te înscrii
          </Link>
          {club.links.length > 0 && (
            <ul className="club__links">
              {club.links.map(([label, href]) => (
                <li key={href}>
                  <a href={href} rel="noopener">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          )}
          <Missing>
            {club.placeholder ??
              'Orarul și tarifele nu sunt publicate pe pagina oficială a clubului.'}
          </Missing>
          <p className="small">
            <a href={club.source} rel="noopener">
              Pagina oficială a clubului
            </a>
          </p>
        </aside>
      </div>

      {!!club.gallery?.length && (
        <div className={`wrap gallery gallery--${club.gallery.length}`}>
          {club.gallery.map((img) => (
            <Photo
              key={img.id}
              image={img}
              sizes={club.gallery!.length > 1 ? '(max-width: 700px) 100vw, 640px' : '100vw'}
            />
          ))}
        </div>
      )}

      {events.length > 0 && (
        <section className="section wrap">
          <h2 className="display">Pe scenă</h2>
          <ul className="club-events">
            {events.map((e) => (
              <li key={e.slug}>
                <time dateTime={e.start}>{e.dateText}</time>
                <Link href={`/evenimente#${e.slug}`}>{e.title}</Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="section band-mist">
        <div className="wrap">
          <h2 className="display">Vezi și</h2>
          <ul className="others">
            {others.map((c) => (
              <li key={c.slug}>
                <ClubPicture club={c} sizes="(max-width: 700px) 100vw, 400px" />
                <h3>
                  <Link href={`/cluburi/${c.slug}`}>{c.name}</Link>
                </h3>
                <p>{c.kind}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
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
