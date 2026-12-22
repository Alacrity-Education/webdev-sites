import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'

import { Crumbs } from '@/site/blocks'
import { getSoloists } from '@/site/data'
import { GalleryGrid } from '@/site/GalleryGrid'
import { A, Paras, Photo } from '@/site/ui'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { titleFor } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ slug: string }> }

const find = async (slug: string) => (await getSoloists()).find((a) => a.slug === slug)

export const dynamicParams = false

export async function generateStaticParams() {
  return (await getSoloists()).map((a) => ({ slug: a.slug! }))
}

export default async function SoloistPage({ params }: Args) {
  const { slug } = await params
  const artist = await find(slug)
  if (!artist?.profile) notFound()
  const { lead, text, albums, albumsNote, gallery, source } = artist.profile
  const others = (await getSoloists()).filter((a) => a.slug !== slug)
  return (
    <article className="wrap profile">
      <div className="profile-grid">
        {artist.image && (
          <Photo
            eager
            img={{ ...artist.image, alt: `Portret ${artist.name}` }}
            sizes="(min-width: 60rem) 400px, 100vw"
          />
        )}
        <div>
          <Crumbs parent={{ label: 'Orchestră', href: '/orchestra' }} title={artist.name} />
          <h1>{artist.name}</h1>
          <p className="when">{artist.role}</p>
          <p className="lead">{lead}</p>
          <div className="prose">
            <Paras items={text} />
          </div>
          {albums && (
            <>
              <h2>Discografie personală</h2>
              <ul className="album-lines">
                {albums.map((a) => (
                  <li key={a.title}>
                    <strong>{a.title}</strong>
                    {a.year && <span>{a.year}</span>}
                    {a.note && <p>{a.note}</p>}
                  </li>
                ))}
              </ul>
              {albumsNote && <p className="small">{albumsNote}</p>}
            </>
          )}
          <p className="source">
            Text rezumat după <A href={source}>pagina de pe site-ul oficial</A>, publicată în 2020.
          </p>
        </div>
      </div>
      {gallery && gallery.length > 0 && (
        <section className="profile-more">
          <h2>Fotografii</h2>
          <GalleryGrid photos={gallery} title={artist.name} />
        </section>
      )}
      <nav aria-label="Alți soliști vocali" className="profile-more">
        <h2>Alți soliști vocali</h2>
        <ul className="jump">
          {others.map((a) => (
            <li key={a.id}>
              <A href={`/orchestra/${a.slug}`}>{a.name}</A>
            </li>
          ))}
        </ul>
      </nav>
    </article>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug } = await params
  const artist = await find(slug)
  if (!artist?.profile) return {}
  const title = titleFor(artist.name)
  const description = artist.profile.lead
  const url = `/orchestra/${slug}`
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: mergeOpenGraph({ title, description, url }),
  }
}
