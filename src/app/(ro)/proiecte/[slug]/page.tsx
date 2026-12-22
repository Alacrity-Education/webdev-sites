import React from 'react'
import { Status } from '@/site/components/Status'
import { Ext, Facts, PageHead, Pic, Sections, Todo } from '@/site/components/ui'
import { projects } from '@/site/content'
import { OFFICIAL } from '@/site/facts'
import { pageMeta } from '@/site/meta'

type Props = { params: Promise<{ slug: string }> }
const get = async ({ params }: Props) => {
  const { slug } = await params
  return (await projects()).find((p) => p.slug === slug)!
}

export const dynamicParams = false
export const generateStaticParams = async () => (await projects()).map(({ slug }) => ({ slug }))
export const generateMetadata = async (props: Props) => {
  const p = await get(props)
  return pageMeta(`/proiecte/${p.slug}`, p.title, p.summary, 'ro', p.photo.variants?.[1]?.url ?? p.photo.url)
}

export default async function Page(props: Props) {
  const p = await get(props)
  const rows: [string, React.ReactNode][] = [
    [
      'Perioada',
      p.period ? (
        <>
          {p.period} <Status end={p.end} lang="ro" start={p.start} /> {!p.start && <Todo>data începerii</Todo>}
        </>
      ) : (
        <Todo>perioada proiectului</Todo>
      ),
    ],
    ['Finanțare', p.funder ?? <Todo>finanțatorul</Todo>],
  ]
  if (p.partners) rows.push(['Parteneri', p.partners])
  if (p.links)
    rows.push([
      'Legături',
      <ul className="plain" key="l">
        {p.links.map((l) => (
          <li key={l.href}>
            <Ext href={l.href}>{l.label}</Ext>
          </li>
        ))}
      </ul>,
    ])
  return (
    <>
      <PageHead lead={p.summary} title={p.title} up={{ label: 'Proiecte ACDB', href: '/proiecte' }} />
      <div className="band">
        <div className="wrap article">
          <aside>
            <Facts rows={rows} />
          </aside>
          <article className="prose">
            <Pic className="shot" eager photo={p.photo} sizes="(min-width: 1000px) 46rem, 100vw" />
            <Sections sections={p.sections} />
            {p.note && <p className="small">{p.note}</p>}
            <p className="small">
              Text preluat de pe{' '}
              <Ext href={`${OFFICIAL}/proiecte/${p.slug}`}>pagina proiectului de pe site-⁠ul oficial</Ext>. Verbele la
              viitor descriu planul de la începutul proiectului.
            </p>
          </article>
        </div>
      </div>
    </>
  )
}
