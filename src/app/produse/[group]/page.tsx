import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { A } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { CategoryTiles } from '@/components/Products'
import { PageHead } from '@/components/RenderPage'
import { getCatalog, getGroups } from '@/data/site'
import { pageMetadata } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ group: string }> }

export const dynamicParams = false
export const generateStaticParams = async () => (await getGroups()).map((g) => ({ group: g.slug }))

const find = async ({ params }: Args) => {
  const { group } = await params
  return (await getGroups()).find((g) => g.slug === group)
}

export const generateMetadata = async (args: Args): Promise<Metadata> => {
  const g = await find(args)
  return g ? pageMetadata({ slug: `produse/${g.slug}`, title: g.title, meta: { description: `${g.title}, din catalogul Euro Safety Invest, Constanța. ${g.lead}` } }) : {}
}

export default async function GroupPage(args: Args) {
  const g = await find(args)
  if (!g) notFound()
  const items = (await getCatalog()).filter((c) => c.group === g.slug)
  return (
    <>
      <PageHead crumbs={[{ label: 'Produse', href: '/produse' }]} hero={{ title: g.title, lead: g.lead }}>
        <Picture media={g.image} priority />
      </PageHead>
      <section className="block">
        <div className="wrap">
          <h2>Categorii</h2>
          <CategoryTiles items={items} />
          <p className="source">
            Aceeași grupă pe site-ul oficial: <A href={g.official}>{g.title}</A>
          </p>
        </div>
      </section>
    </>
  )
}
