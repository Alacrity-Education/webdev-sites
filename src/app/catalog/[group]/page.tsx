import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Picker } from '@/blocks/RenderBlocks'
import { Confirm } from '@/components/Confirm'
import { joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { ProductRows } from '@/components/ProductRows'
import { PageHead } from '@/components/RenderPage'
import { Variants } from '@/components/Variants'
import { getCatalog } from '@/data/site'
import { pageMetadata } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ group: string }> }

export const dynamicParams = false
export const generateStaticParams = async () => (await getCatalog()).map((g) => ({ group: g.slug }))

const find = async ({ params }: Args) => {
  const { group } = await params
  return (await getCatalog()).find((g) => g.slug === group)
}

export const generateMetadata = async (args: Args): Promise<Metadata> => {
  const g = await find(args)
  return g ? pageMetadata({ slug: `catalog/${g.slug}`, title: g.title, meta: { description: `${g.title}, ${g.kind[0]!.toLowerCase()}${g.kind.slice(1)}. ${g.lead}` } }) : {}
}

export default async function GroupPage(args: Args) {
  const g = await find(args)
  if (!g) notFound()
  return (
    <>
      <PageHead crumbs={[{ label: 'Catalog Online', href: '/catalog' }]} hero={{ title: g.title, lead: g.lead }} kind={g.kind} />
      <div className="wrap group">
        {g.subs.length > 1 && (
          <nav aria-label="Pe această pagină" className="jump">
            <ul>
              {g.subs.map((s) => (
                <li key={s.slug}>
                  <a href={`#${s.slug}`}>{joined(s.title)}</a>
                </li>
              ))}
            </ul>
          </nav>
        )}
        {g.text && (
          <div className="prose">
            {g.text.map((t) => (
              <p key={t}>{joined(t)}</p>
            ))}
          </div>
        )}
        {g.slug === 'organe-de-asamblare' && <Picker />}
        {g.subs.map((s) => (
          <section id={s.slug} key={s.slug}>
            <h2>{joined(s.title)}</h2>
            {s.text && <p className="muted">{s.text}</p>}
            {s.products && <ProductRows group={g.slug} products={s.products} />}
            {s.items && (
              <ul className="tools">
                {s.items.map((i) => (
                  <li id={i.slug} key={i.slug}>
                    <Picture decorative media={i.image} />
                    <h3>{joined(i.title)}</h3>
                    <Variants title={`${g.title}: ${i.title}`} variants={i.variants} />
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
        {g.offer && (
          <section>
            <h2>{g.offer.title}</h2>
            <ul className="dots cols">
              {g.offer.items.map((i) => (
                <li key={i}>{joined(i)}</li>
              ))}
            </ul>
          </section>
        )}
        <Confirm official={g.official} />
      </div>
    </>
  )
}
