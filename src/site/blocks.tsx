import React from 'react'

import { getAlbums, getArtists, getGalleries, getSoloists } from './data'
import { GalleryGrid } from './GalleryGrid'
import { EventStatus } from './live'
import { Player } from './Player'
import type { Album, Artist, Img, LinkItem } from './types'
import { A, Links, Paras, Photo, Rich, Rosette } from './ui'

const Head: React.FC<{ title?: string; intro?: string }> = ({ title, intro }) =>
  title ? (
    <div className="section-head">
      <h2>{title}</h2>
      {intro && (
        <p>
          <Rich text={intro} />
        </p>
      )}
    </div>
  ) : null

/* ── Front page ─────────────────────────────────────────────────────────── */

export function HomeHero(p: { title: string; lead: string; image: Img; links: LinkItem[] }) {
  return (
    <section className="hero">
      {/* The photo is 60% of the screen high and cropped, so it is wider than a phone. */}
      <Photo eager img={p.image} sizes="max(100vw, 102vh)" />
      <div className="hero-band">
        <div className="wrap">
          <div>
            <h1>{p.title}</h1>
            <p className="lead">
              <Rich text={p.lead} />
            </p>
          </div>
          <Links links={p.links} />
        </div>
      </div>
    </section>
  )
}

/** Dated lines, newest first. `start` and `end` add the "ended" label. */
export function News(p: {
  title: string
  items: { when: string; title: string; text: string; start?: string; end?: string }[]
  links?: LinkItem[]
}) {
  return (
    <section className="wrap">
      <Head title={p.title} />
      <ul className="news">
        {p.items.map((i) => (
          <li key={i.title}>
            <p className="when">
              {i.when} {i.start && i.end && <EventStatus end={i.end} start={i.start} />}
            </p>
            <div>
              <h3>{i.title}</h3>
              <p>
                <Rich text={i.text} />
              </p>
            </div>
          </li>
        ))}
      </ul>
      <Links links={p.links} />
    </section>
  )
}

/** Picture cards; the whole card is the link. */
export function PhotoCards(p: {
  title: string
  intro?: string
  items: { title: string; text: string; href: string; image: Img }[]
}) {
  return (
    <section className="wrap">
      <Head intro={p.intro} title={p.title} />
      <ul className="cards">
        {p.items.map((i) => (
          <li className="card" key={i.title}>
            <Photo img={{ ...i.image, alt: '' }} sizes="(min-width: 60rem) 400px, 100vw" />
            <div>
              <h3>
                <A href={i.href}>{i.title}</A>
              </h3>
              <p>{i.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

/** The page's one coloured section: a few tracks of one album. */
export async function Listen(p: { title: string; text: string; album: string; tracks: number[] }) {
  const album = (await getAlbums()).find((a) => a.slug === p.album)
  if (!album) throw new Error(`listen: no album "${p.album}"`)
  const all = album.discs.flatMap((d) => d.tracks)
  return (
    <section className="band">
      <div className="wrap listen">
        <div>
          <h2>{p.title}</h2>
          <p>
            <Rich text={p.text} />
          </p>
          <Links
            links={[
              { label: `Tot albumul (${all.length} de piese)`, href: `/discografie/${album.slug}` },
              { label: 'Toată discografia', href: '/discografie' },
            ]}
          />
        </div>
        <Player discs={[{ tracks: p.tracks.map((n) => all[n - 1]!) }]} label={album.title} />
      </div>
    </section>
  )
}

/* ── Inner pages ────────────────────────────────────────────────────────── */

export const Crumbs: React.FC<{ title: string; parent?: LinkItem }> = ({ title, parent }) => (
  <nav aria-label="Fir de navigare" className="crumbs">
    <A href="/">Acasă</A> <span aria-hidden="true">/</span>{' '}
    {parent && (
      <>
        <A href={parent.href}>{parent.label}</A> <span aria-hidden="true">/</span>{' '}
      </>
    )}
    <span aria-current="page">{title}</span>
  </nav>
)

export function PageHead(p: {
  title: string
  lead?: string
  image?: Img
  links?: LinkItem[]
  jump?: LinkItem[]
}) {
  return (
    <div className={`page-head${p.image ? ' with-photo' : ''}`}>
      <div className="wrap">
        <div>
          <Crumbs title={p.title} />
          <h1>{p.title}</h1>
          {p.lead && (
            <p className="lead">
              <Rich text={p.lead} />
            </p>
          )}
          <Links links={p.links} />
          {p.jump && (
            <nav aria-label="Pe această pagină">
              <ul className="jump">
                {p.jump.map((l) => (
                  <li key={l.href}>
                    <A href={l.href}>{l.label}</A>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
        {p.image && <Photo eager img={p.image} sizes="(min-width: 60rem) 45vw, 100vw" />}
      </div>
    </div>
  )
}

export function Prose(p: { title?: string; text: string[]; id?: string; links?: LinkItem[] }) {
  return (
    <section className="wrap" id={p.id}>
      <Head title={p.title} />
      <div className="prose">
        <Paras items={p.text} />
      </div>
      <Links links={p.links} />
    </section>
  )
}

export function Split(p: {
  title: string
  text: string[]
  image: Img
  links?: LinkItem[]
  flip?: boolean
  id?: string
}) {
  return (
    <section className={`wrap split${p.flip ? ' flip' : ''}`} id={p.id}>
      <Photo img={p.image} sizes="(min-width: 60rem) 50vw, 100vw" />
      <div>
        <h2>{p.title}</h2>
        <div className="prose">
          <Paras items={p.text} />
        </div>
        <Links links={p.links} />
      </div>
    </section>
  )
}

/** Something the ensemble still has to supply, impossible to mistake for content. */
export function Placeholder(p: { text: string }) {
  return (
    <div className="wrap todo-wrap">
      <p className="todo">
        <strong>De completat de ansamblu:</strong> <Rich text={p.text} />
      </p>
    </div>
  )
}

export function Timeline(p: {
  title: string
  intro?: string
  id?: string
  items: { year: string; text: string }[]
  note?: string
}) {
  return (
    <section className="wrap" id={p.id}>
      <Head intro={p.intro} title={p.title} />
      <ol className="timeline">
        {p.items.map((i) => (
          <li key={i.year}>
            <strong>{i.year}</strong>
            <p>
              <Rich text={i.text} />
            </p>
          </li>
        ))}
      </ol>
      {p.note && (
        <p className="small">
          <Rich text={p.note} />
        </p>
      )}
    </section>
  )
}

export function Quotes(p: {
  title: string
  intro?: string
  id?: string
  items: { text: string; name: string; role: string }[]
}) {
  return (
    <section className="wrap" id={p.id}>
      <Head intro={p.intro} title={p.title} />
      <div className="quotes">
        {p.items.map((q) => (
          <figure key={q.name}>
            <blockquote>
              <p>{q.text}</p>
            </blockquote>
            <figcaption>
              <strong>{q.name}</strong>
              {q.role}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

const Person: React.FC<{ a: Artist }> = ({ a }) => (
  <li>
    {a.image ? (
      <Photo img={{ ...a.image, alt: `Portret ${a.name}` }} sizes="220px" />
    ) : (
      <div className="no-photo">
        <Rosette />
      </div>
    )}
    <h3>{a.slug ? <A href={`/orchestra/${a.slug}`}>{a.name}</A> : a.name}</h3>
    <p>{a.role}</p>
  </li>
)

/** One group of artists from content/artists. */
export async function People(p: {
  title: string
  intro?: string
  id?: string
  group: Artist['group']
  era: Artist['era']
}) {
  const people = (await getArtists()).filter((a) => a.group === p.group && a.era === p.era)
  if (!people.length) throw new Error(`people: nobody in ${p.group}/${p.era}`)
  return (
    <section className="wrap" id={p.id}>
      <Head intro={p.intro} title={p.title} />
      <ul className="people">
        {people.map((a) => (
          <Person a={a} key={a.id} />
        ))}
      </ul>
    </section>
  )
}

/** The soloists who have their own page, for the front page. */
export async function Soloists(p: { title: string; intro?: string }) {
  const people = await getSoloists()
  return (
    <section className="wrap">
      <Head intro={p.intro} title={p.title} />
      <ul className="people people-wide">
        {people.map((a) => (
          <Person a={a} key={a.id} />
        ))}
      </ul>
      <Links links={[{ label: 'Toată orchestra', href: '/orchestra' }]} />
    </section>
  )
}

export const Cover: React.FC<{ album: Album; eager?: boolean }> = ({ album, eager }) =>
  album.cover ? (
    <Photo
      className="cover"
      eager={eager}
      img={album.cover}
      sizes="(min-width: 60rem) 800px, 200vw"
    />
  ) : (
    <div className="cover no-cover">
      <Rosette />
      <span>{album.year ?? ''}</span>
    </div>
  )

export async function AlbumList() {
  const albums = await getAlbums()
  return (
    <section className="wrap">
      <ul className="cards albums">
        {albums.map((a) => (
          <li className="card" key={a.slug}>
            <Cover album={a.cover ? { ...a, cover: { ...a.cover, alt: '' } } : a} />
            <div>
              <p className="when">{[a.year, a.part].filter(Boolean).join(', ') || 'An nepublicat'}</p>
              <h2>
                <A href={`/discografie/${a.slug}`}>{a.title}</A>
              </h2>
              <p>{a.text}</p>
              <p className="muted">{a.discs.flatMap((d) => d.tracks).length} de piese de ascultat</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

const galleryFor = async (slug: string) => {
  const g = (await getGalleries()).find((x) => x.slug === slug)
  if (!g) throw new Error(`no gallery "${slug}"`)
  return g
}

/** One event: facts, text and its photos from content/galleries. */
export async function EventSection(p: {
  id: string
  title: string
  when: string
  start?: string
  end?: string
  place?: string
  text: string[]
  gallery?: string
  poster?: Img
  links?: LinkItem[]
}) {
  const g = p.gallery ? await galleryFor(p.gallery) : null
  return (
    <section className="wrap event" id={p.id}>
      <div className={p.poster ? 'event-with-poster' : ''}>
        <div>
          <h2>{p.title}</h2>
          <p className="when">
            {p.when} {p.start && p.end && <EventStatus end={p.end} start={p.start} />}
          </p>
          {p.place && <p className="muted">{p.place}</p>}
          <div className="prose">
            <Paras items={p.text} />
          </div>
          <Links links={p.links} />
        </div>
        {p.poster && <Photo className="poster" img={p.poster} sizes="320px" />}
      </div>
      {g && (
        <>
          {g.text && <p className="gallery-note">{g.text}</p>}
          <GalleryGrid photos={g.photos} tall={g.tall} title={g.title} />
        </>
      )}
    </section>
  )
}

/** Photo sets from content/galleries, one after another. */
export async function Galleries(p: { title?: string; intro?: string; id?: string; slugs: string[] }) {
  const sets = await Promise.all(p.slugs.map(galleryFor))
  return (
    <section className="wrap" id={p.id}>
      <Head intro={p.intro} title={p.title} />
      <div className="sets">
        {sets.map((g) => (
          <div id={g.slug} key={g.slug}>
            {p.title ? <h3>{g.title}</h3> : <h2>{g.title}</h2>}
            {g.text && <p className="gallery-note">{g.text}</p>}
            <GalleryGrid photos={g.photos} tall={g.tall} title={g.title} />
            <p className="gallery-more">
              <A href={g.source}>Tot setul, pe site-ul oficial</A>
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

export function Contact(p: {
  groups: { title: string; rows: { label?: string; value: string }[] }[]
}) {
  return (
    <section className="wrap contact">
      {p.groups.map((g) => (
        <div key={g.title}>
          <h2>{g.title}</h2>
          <dl>
            {g.rows.map((r) => (
              <div key={r.value}>
                <dt className={r.label ? '' : 'sr-only'}>{r.label ?? g.title}</dt>
                <dd>
                  <Rich text={r.value} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </section>
  )
}
