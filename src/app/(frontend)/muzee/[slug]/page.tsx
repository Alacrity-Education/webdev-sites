import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import React from 'react'

import { Card, placeCard } from '@/site/Card'
import { getLocation, getLocations } from '@/site/data'
import { Gallery } from '@/site/Gallery'
import { Go } from '@/site/Go'
import { Hours } from '@/site/Hours'
import { Paragraphs } from '@/site/Paragraphs'
import { Photo } from '@/site/Photo'
import { SourceNote } from '@/site/SourceNote'
import { Todo } from '@/site/Todo'
import type { Location } from '@/site/types'
import { generateMeta } from '@/utilities/generateMeta'

type Args = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return (await getLocations()).map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const loc = await getLocation((await params).slug)
  if (!loc) return {}
  return generateMeta({
    doc: {
      meta: {
        title: loc.name.includes(loc.place) ? loc.name : `${loc.name}, ${loc.place}`,
        description: loc.lead,
        image: loc.image,
      },
    } as never,
    path: `/muzee/${loc.slug}`,
  })
}

const distance = (a: Location, b: Location) => Math.hypot(a.map.x - b.map.x, a.map.y - b.map.y)

export default async function LocationPage({ params }: Args) {
  const { slug } = await params
  const loc = await getLocation(slug)
  if (!loc) notFound()
  const all = await getLocations()
  const near = all
    .filter((l) => l.slug !== loc.slug)
    .sort((a, b) => distance(loc, a) - distance(loc, b))
    .slice(0, 3)

  return (
    <article>
      <header className={loc.image ? 'wrap loc-head' : 'wrap loc-head no-image'}>
        <div>
          <p>
            <Link href="/muzee">Toate secțiile muzeale</Link>
          </p>
          <h1>{loc.name}</h1>
          <p className="place">{loc.placeLong ?? loc.place}</p>
          <p className="lead">{loc.lead}</p>
        </div>
        {loc.image ? (
          <Photo media={loc.image} priority />
        ) : (
          <Todo text={`fotografia. ${loc.imageMissing ?? ''}`} />
        )}
      </header>

      <div className="wrap loc-body">
        <aside className="visit" aria-label="Date de vizitare">
          <h2>Vizitare</h2>
          <SourceNote what="Program, adresă și telefon preluate" />
          <dl>
            <div>
              <dt>Unde</dt>
              <dd>
                {loc.address}
                <br />
                <Go
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(loc.mapsQuery)}`}
                  label="Google Maps"
                />
              </dd>
            </div>
            <div>
              <dt>Program</dt>
              <dd>
                {loc.noHours ? 'De confirmat la telefon.' : <Hours />}
                {loc.hoursNote && <p className="note">{loc.hoursNote}</p>}
              </dd>
            </div>
            <div>
              <dt>Închis</dt>
              <dd>
                <span className="cap">{loc.closed}</span>
                {loc.closedNote && <p className="note">{loc.closedNote}</p>}
              </dd>
            </div>
            <div>
              <dt>Telefon</dt>
              <dd>
                <a href={`tel:+4${loc.phone.replace(/\s/g, '')}`}>{loc.phone}</a>
                {loc.phoneNote && <p className="note">{loc.phoneNote}</p>}
              </dd>
            </div>
            <div>
              <dt>Bilet</dt>
              <dd>
                Pentru tarifele la zi, vedeți site-ul oficial.
              </dd>
            </div>
            {loc.tour && (
              <div>
                <dt>De acasă</dt>
                <dd>
                  <Go href={loc.tour} label="Tur virtual 360°" />
                </dd>
              </div>
            )}
            {loc.website && (
              <div>
                <dt>Site propriu</dt>
                <dd>
                  <Go href={loc.website.url} label={loc.website.label} />
                </dd>
              </div>
            )}
          </dl>
          <p className="note">Înainte de un drum mai lung, sunați ca să confirmați programul.</p>
        </aside>

        <div className="loc-text">
          {loc.see && loc.see.length > 0 && (
            <section>
              <h2>Ce vedeți</h2>
              <dl className="see">
                {loc.see.map((s) => (
                  <div key={s.title}>
                    <dt>{s.title}</dt>
                    <dd>{s.text}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}
          {loc.sections?.map((s) => (
            <section key={s.title} id={s.id}>
              <h2>{s.title}</h2>
              <Paragraphs text={s.body} />
              {s.quote && (
                <blockquote>
                  <p>{s.quote.text}</p>
                  <footer>{s.quote.by}</footer>
                </blockquote>
              )}
              {s.image && <Photo media={s.image} caption />}
              {s.todo && <Todo text={s.todo} />}
              {s.link && (
                <p>
                  <Go {...s.link} />
                </p>
              )}
            </section>
          ))}
          {loc.missing && <Todo text={loc.missing} />}
        </div>
      </div>

      {loc.gallery && loc.gallery.length > 0 && (
        <section className="wrap block">
          <h2>Imagini din muzeu</h2>
          <Gallery images={loc.gallery} />
        </section>
      )}

      <section className="wrap block">
        <h2>Cele mai apropiate muzee</h2>
        <ul className="cards">
          {near.map((l) => (
            <Card key={l.slug} {...placeCard(l)} />
          ))}
        </ul>
        <Go className="btn btn-line" href="/#harta" label="Vezi harta" />
      </section>
    </article>
  )
}
