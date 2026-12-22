import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import React from 'react'

import { getLocation, getLocations } from '@/site/data'
import { Gallery } from '@/site/Gallery'
import { Hours } from '@/site/Hours'
import { NetworkMap } from '@/site/NetworkMap'
import { Paragraphs } from '@/site/Paragraphs'
import { Photo } from '@/site/Photo'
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
      <header className="loc-head">
        <div className="wrap loc-head-grid">
          <div className="loc-title">
            <p className="crumb">
              <Link href="/muzee">Toate muzeele</Link>
            </p>
            <h1>{loc.name}</h1>
            <p className="loc-place">{loc.placeLong ?? loc.place}</p>
          </div>
          {loc.image ? (
            <Photo media={loc.image} priority className="loc-photo" />
          ) : (
            <p className="loc-nophoto">
              <strong>Fotografie de completat de instituție.</strong> {loc.imageMissing}
            </p>
          )}
        </div>
      </header>

      <div className="wrap loc-body">
        <aside className="visit" aria-label="Date de vizitare">
          <h2>Vizitare</h2>
          <dl>
            <div>
              <dt>Unde</dt>
              <dd>
                {loc.address}
                <br />
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(loc.mapsQuery)}`}
                >
                  Deschide în Google Maps
                </a>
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
                <a href="https://cmbn.ro/tarife/">Tarifele de pe site-ul oficial</a>
              </dd>
            </div>
            {loc.tour && (
              <div>
                <dt>De acasă</dt>
                <dd>
                  <a href={loc.tour}>Tur virtual 360°</a>
                </dd>
              </div>
            )}
            {loc.website && (
              <div>
                <dt>Site propriu</dt>
                <dd>
                  <a href={loc.website.url}>{loc.website.label}</a>
                </dd>
              </div>
            )}
          </dl>
          <p className="note">Înainte de un drum mai lung, sunați ca să confirmați programul.</p>
        </aside>

        <div className="loc-text">
          <p className="lead">{loc.lead}</p>
          {loc.missing && (
            <p className="todo">
              <strong>De completat de instituție:</strong> {loc.missing}
            </p>
          )}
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
            </section>
          ))}
        </div>
      </div>

      {loc.gallery && loc.gallery.length > 0 && (
        <section className="wrap block">
          <h2>Imagini din muzeu</h2>
          <Gallery images={loc.gallery} />
        </section>
      )}

      <section className="near">
        <div className="wrap near-grid">
          <div>
            <h2>Cele mai apropiate din rețea</h2>
            <ul className="near-list">
              {near.map((l) => (
                <li key={l.slug}>
                  <Link href={`/muzee/${l.slug}`}>{l.name}</Link>
                  <span>{l.place}</span>
                </li>
              ))}
            </ul>
            <Link className="btn btn-light" href="/muzee">
              Toate muzeele
            </Link>
          </div>
          <NetworkMap locations={all} active={loc.slug} compact />
        </div>
      </section>
    </article>
  )
}
