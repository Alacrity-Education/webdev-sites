import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'
import { Blocks } from '@/site/Blocks'
import { getMuseum, getPages, getSections } from '@/site/content'
import { PageHero } from '@/site/Hero'
import { OpenNow, Seasons } from '@/site/Live'
import { pageMeta } from '@/site/meta'
import type { SectionDoc } from '@/site/types'
import { A, tel, tidy } from '@/site/ui'

type Args = { params: Promise<{ slug?: string[] }> }
const slugOf = async (params: Args['params']) => ((await params).slug ?? ['home']).map(decodeURIComponent).join('/')

const find = async (slug: string) => {
  const section = slug.startsWith('sectii/') && (await getSections()).find((s) => `sectii/${s.slug}` === slug)
  if (section) return { section }
  const page = (await getPages()).find((p) => p.slug === slug)
  return page ? { page } : null
}

export const dynamicParams = false
export async function generateStaticParams() {
  const [pages, sections] = await Promise.all([getPages(), getSections()])
  return [...pages.filter((p) => p.slug !== 'home').map((p) => p.slug), ...sections.map((s) => `sectii/${s.slug}`)].map(
    (slug) => ({ slug: slug.split('/') }),
  )
}

async function Section({ s }: { s: SectionDoc }) {
  const m = await getMuseum()
  return (
    <main id="continut">
      <PageHero
        hero={{ crumb: { label: 'Secții', href: '/sectii' }, title: s.name, lead: s.summary, image: s.image, caption: s.caption }}
      >
        {!s.open && <p className="closed">{s.closed}</p>}
      </PageHero>
      <section className="block">
        <div className="wrap facts">
          <div>
            <h2>Program</h2>
            {s.open ? (
              <>
                <OpenNow />
                <Seasons />
                <p className="small">
                  Miercuri–duminică. Luni și marți închis, cu excepția zilelor cu manifestări culturale.{' '}
                  <A href="/program-si-bilete#tarife">Tarife</A>
                </p>
              </>
            ) : (
              <p>{s.closed}. Data redeschiderii nu este publicată.</p>
            )}
          </div>
          <div>
            <h2>Adresă</h2>
            <p>
              {tidy(s.address)}
              <br />
              <A href={s.map}>Vezi pe hartă</A>
            </p>
            {s.transport && <p className="small">{tidy(s.transport)}</p>}
          </div>
          <div>
            <h2>Telefon</h2>
            <p>
              <a href={tel(s.phone)}>{tidy(s.phone)}</a>
            </p>
            <p className="small">
              Sediu: <a href={tel(m.phones[0]!)}>{tidy(m.phones[0]!)}</a>
            </p>
          </div>
        </div>
      </section>
      <Blocks blocks={s.layout} />
      <p className="wrap source">
        Sursa: <A href={s.source}>pagina secției pe site-ul oficial</A>, citită pe {m.checked}.
      </p>
    </main>
  )
}

export default async function Page({ params }: Args) {
  const doc = await find(await slugOf(params))
  if (!doc) notFound()
  if (doc.section) return <Section s={doc.section} />
  return (
    <main id="continut">
      <PageHero hero={doc.page!.hero} />
      <Blocks blocks={doc.page!.layout} />
    </main>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const slug = await slugOf(params)
  const doc = await find(slug)
  if (!doc) return {}
  return pageMeta((doc.section ?? doc.page!).meta, slug === 'home' ? '/' : `/${slug}`)
}
