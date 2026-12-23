import Link from 'next/link'
import { Ask, PageHead } from '@/components/Parts'
import { SectionView } from '@/components/SectionView'
import { getCategories, getGroups } from '@/data/site'
import { metadataFor } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ group: string; category: string }> }

export const dynamicParams = false
export const generateStaticParams = async () => (await getCategories()).map((c) => ({ group: c.group, category: c.slug }))

const load = async ({ params }: Args) => {
  const { category } = await params
  return (await getCategories()).find((c) => c.slug === category)!
}

export default async function CategoryPage(args: Args) {
  const [c, cats, groups] = await Promise.all([load(args), getCategories(), getGroups()])
  const g = groups.find((x) => x.slug === c.group)!
  const others = cats.filter((x) => x.group === c.group && x.slug !== c.slug)
  return (
    <>
      <PageHead
        lead={c.lead}
        title={c.title}
        trail={[
          { label: 'Produse', href: '/produse' },
          { label: g.short ?? g.title, href: `/${g.slug}` },
        ]}
      />
      <div className="wrap category">
        <nav aria-label="Pe această pagină" className="local">
          {c.sections.length > 1 && (
            <>
              <h2>Pe această pagină</h2>
              <ul>
                {c.sections.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`}>{s.title}</a>
                  </li>
                ))}
              </ul>
            </>
          )}
          <h2>{g.short ?? g.title}</h2>
          <ul>
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/${o.group}/${o.slug}`}>{o.title}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="models">
          {c.sections.map((s) => (
            <SectionView key={s.id} s={s} />
          ))}
        </div>
      </div>
      <Ask />
    </>
  )
}

export const generateMetadata = async (args: Args) => {
  const c = await load(args)
  return metadataFor(`/${c.group}/${c.slug}`, c.title, c.lead)
}
