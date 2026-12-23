import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ProductCard } from '@/components/Card'
import { Confirm } from '@/components/Confirm'
import { Crumbs } from '@/components/Crumbs'
import { PageHead } from '@/components/RenderPage'
import { count, getCatalog, GROUPS, hrefOf, subId } from '@/data/site'
import { pageMetadata } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ slug: string }> }

export const dynamicParams = false
const leaves = async () => (await getCatalog()).filter((c) => c.group === 'salvare' && c.products.length)
export const generateStaticParams = async () => (await leaves()).map((c) => ({ slug: c.slug }))
const find = async ({ params }: Args) => {
  const { slug } = await params
  return (await leaves()).find((c) => c.slug === slug)
}

export const generateMetadata = async (args: Args): Promise<Metadata> => {
  const c = await find(args)
  return c
    ? pageMetadata({ slug: `salvare-si-recuperare/${c.slug}`, title: c.title, meta: { description: `${c.title}: ${count(c.products.length).toLowerCase()} în oferta Condor Camp, București. Cereți ofertă la 021 255 56 60.` } })
    : {}
}

export default async function CategoryPage(args: Args) {
  const c = await find(args)
  if (!c) notFound()
  const others = (await leaves()).filter((o) => o.sub === c.sub && o.id !== c.id)
  const { title, href } = GROUPS.salvare
  return (
    <>
      <PageHead hero={{ title: c.title, lead: `${count(c.products.length)}.` }}>
        <Crumbs
          items={[
            { label: title, href },
            { label: c.sub, href: `${href}#${subId(c.sub)}` },
          ]}
        />
      </PageHead>
      <div className="band">
        <div className="wrap">
          <ul className="cards">
            {c.products.map((p) => (
              <ProductCard key={p.id} p={p} />
            ))}
          </ul>
          <Confirm />
          {others.length > 0 && (
            <nav aria-label={`Alte categorii: ${c.sub}`} className="others">
              <h2>Alte categorii din {c.sub}</h2>
              <ul>
                {others.map((o) => (
                  <li key={o.id}>
                    <Link href={hrefOf(o)}>{o.title}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
      </div>
    </>
  )
}
