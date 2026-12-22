import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'

import { Cover, Crumbs, Placeholder } from '@/site/blocks'
import { getAlbums } from '@/site/data'
import { Player } from '@/site/Player'
import { A } from '@/site/ui'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { titleFor } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ slug: string }> }

const find = async (slug: string) => (await getAlbums()).find((a) => a.slug === slug)

export const dynamicParams = false

export async function generateStaticParams() {
  return (await getAlbums()).map(({ slug }) => ({ slug }))
}

export default async function AlbumPage({ params }: Args) {
  const { slug } = await params
  const album = await find(slug)
  if (!album) notFound()
  const others = (await getAlbums()).filter((a) => a.slug !== slug)
  return (
    <article className="wrap album-page">
      <div className="album-side">
        <Cover album={album} eager />
        <p className="source">
          Înregistrările se redau de pe{' '}
          <A href={album.source}>pagina albumului de pe site-ul oficial</A>.
        </p>
      </div>
      <div>
        <Crumbs parent={{ label: 'Discografie', href: '/discografie' }} title={album.title} />
        <h1>{album.title}</h1>
        <p className="when">{[album.year, album.part].filter(Boolean).join(', ') || 'An nepublicat'}</p>
        <p className="lead">{album.text}</p>
        <Player discs={album.discs} label={album.title} />
        {album.todo && <Placeholder text={album.todo} />}
        <nav aria-label="Alte albume" className="profile-more">
          <h2>Alte albume</h2>
          <ul className="jump">
            {others.map((a) => (
              <li key={a.slug}>
                <A href={`/discografie/${a.slug}`}>
                  {[a.title, a.part, a.year].filter(Boolean).join(', ')}
                </A>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </article>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug } = await params
  const album = await find(slug)
  if (!album) return {}
  const title = titleFor([album.title, album.part, album.year].filter(Boolean).join(', '))
  const url = `/discografie/${slug}`
  return {
    title,
    description: album.text,
    alternates: { canonical: url },
    openGraph: mergeOpenGraph({ title, description: album.text, url }),
  }
}
