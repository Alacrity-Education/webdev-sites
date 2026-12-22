import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import React from 'react'
import { Placeholder } from '@/blocks/Placeholder'
import { Section } from '@/blocks/Section'
import { Gallery } from '@/components/Gallery'
import { Hero } from '@/components/Hero'
import { A, Paragraphs } from '@/components/Md'
import { getProjects } from '@/data/site'
import { pageMetadata } from '@/utilities/siteMetadata'
import { count, formatDate } from '@/utilities/text'

type Args = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = async () => (await getProjects()).map((p) => ({ slug: p.slug }))

export default async function ProjectPage({ params }: Args) {
  const all = await getProjects()
  const { slug } = await params
  const at = all.findIndex((p) => p.slug === slug)
  const p = all[at]
  if (!p) notFound()
  const [newer, older] = [all[at - 1], all[at + 1]]
  return (
    <>
      <Hero hero={{ title: p.title, lead: p.summary, parent: { label: 'Toate proiectele', href: '/proiecte' }, image: p.photos[0]!.image, caption: p.photos[0]!.caption }} />
      <Section>
        <div className="project">
          <div className="prose">
            <Paragraphs text={p.text} />
          </div>
          <dl className="project-facts">
            {p.place && (
              <div>
                <dt>Localitate</dt>
                <dd>{p.place}</dd>
              </div>
            )}
            <div>
              <dt>Materiale</dt>
              <dd>{p.materials}</dd>
            </div>
            <div>
              <dt>Publicat</dt>
              <dd>
                {formatDate(p.date)}, <A href={p.official}>articolul de pe lignaprod.ro</A>
                {p.total && `, cu ${count(p.total, 'fotografie', 'fotografii')}`}
              </dd>
            </div>
          </dl>
        </div>
      </Section>
      {p.photos.length > 1 && (
        <Section title="Detalii din proiect">
          <Gallery captions photos={p.photos.slice(1)} />
        </Section>
      )}
      {!p.total && <Placeholder text="Fotografiile de detaliu ale acestui proiect trebuie puse la dispoziție de firmă." title="galeria proiectului" />}
      <nav aria-label="Alte proiecte" className="wrap pager">
        {newer && (
          <Link href={`/proiecte/${newer.slug}`}>
            <span>Proiect mai nou</span>
            {newer.title}
          </Link>
        )}
        {older && (
          <Link className="next" href={`/proiecte/${older.slug}`}>
            <span>Proiect mai vechi</span>
            {older.title}
          </Link>
        )}
      </nav>
    </>
  )
}

export const generateMetadata = async ({ params }: Args): Promise<Metadata> => {
  const { slug } = await params
  const p = (await getProjects()).find((x) => x.slug === slug)
  return p ? pageMetadata({ slug: `proiecte/${p.slug}`, title: p.title, meta: { description: p.summary } }) : {}
}
