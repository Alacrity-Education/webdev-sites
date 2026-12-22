import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Ask } from '@/blocks/Ask'
import { Swatch } from '@/blocks/Colours'
import { Hero } from '@/components/Hero'
import { A, Paragraphs } from '@/components/Md'
import { Photos } from '@/components/Photos'
import { getCompany, getPages, getProjects, getSeries } from '@/data/site'
import { SITE_NAME, metadataFor } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export const generateStaticParams = async () => (await getProjects()).map(({ slug }) => ({ slug }))

/** One work: what it is made of, in which colours, and its photos. */
export default async function ProjectPage({ params }: Args) {
  const { slug } = await params
  const [projects, series, company, pages] = await Promise.all([getProjects(), getSeries(), getCompany(), getPages()])
  const at = projects.findIndex((p) => p.slug === slug)
  const p = projects[at]
  if (!p) notFound()
  const colours = series.flatMap((s) => s.colours).filter((c) => p.colours.includes(c.id))
  const next = projects[(at + 1) % projects.length]!
  return (
    <>
      <Hero hero={{ title: p.title, parent: { label: 'Toate proiectele', href: '/proiecte' } }} />
      <div className="wrap project">
        <div className="project-text">
          <div className="stack">
            <Paragraphs text={p.text} />
          </div>
          <dl className="facts">
            <div>
              <dt>Materiale</dt>
              <dd>{p.materials.join(', ')}</dd>
            </div>
            {colours.length > 0 && (
              <div>
                <dt>Culori din paletar</dt>
                <dd className="swatch-row">
                  {colours.map((c) => (
                    <Swatch colour={c} href={`/materiale/culori#${c.id}`} key={c.id} small />
                  ))}
                </dd>
              </div>
            )}
            {p.date && (
              <div>
                <dt>Data</dt>
                <dd>{p.date}</dd>
              </div>
            )}
            <div>
              <dt>Vedeți și</dt>
              <dd>
                {p.products.map((x) => (
                  <Link className="line" href={`/produse/${x}`} key={x}>
                    {pages.find((q) => q.slug === `produse/${x}`)!.title}
                  </Link>
                ))}
              </dd>
            </div>
          </dl>
        </div>
        <Photos email={company.emails[0]!} images={p.images} />
        <p className="project-links">
          <A href={p.source}>Pagina proiectului pe site-ul oficial</A>
          <Link href={`/proiecte/${next.slug}`}>Proiectul următor: {next.title}</Link>
        </p>
      </div>
      <Ask />
    </>
  )
}

export const generateMetadata = async ({ params }: Args): Promise<Metadata> => {
  const { slug } = await params
  const p = (await getProjects()).find((x) => x.slug === slug)
  return p ? metadataFor(`/proiecte/${slug}`, `${p.title} | ${SITE_NAME}`, `${p.title}: ${p.short}. Lucrare Invento Art Design, cu ${p.images.length} fotografii.`) : {}
}
