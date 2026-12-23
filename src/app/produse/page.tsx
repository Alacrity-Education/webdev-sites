import Link from 'next/link'
import { rowId } from '@/components/DataTable'
import { joined } from '@/components/Md'
import { ModelIndex } from '@/components/ModelIndex'
import { Ask, PageHead } from '@/components/Parts'
import { Picture } from '@/components/Picture'
import { getCategories, getGroups, getPage } from '@/data/site'
import type { ProductsPage } from '@/types'
import { metadataFor } from '@/utilities/siteMetadata'

export default async function Products() {
  const [p, groups, cats] = await Promise.all([getPage<ProductsPage>('produse'), getGroups(), getCategories()])
  const rows = cats.flatMap((c) =>
    c.sections.flatMap((s) =>
      (s.index ?? []).map(([name, what]) => {
        const page = `/${c.group}/${c.slug}`
        return { name, what, href: `${page}#${s.id}`, group: c.title, keys: (s.keys ?? []).map((k) => ({ code: k, href: `${page}#${rowId(k)}` })) }
      }),
    ),
  )
  return (
    <>
      <PageHead lead={p.lead} title={p.title} />
      <div className="wrap products">
        <ModelIndex rows={rows} />
        <nav aria-label="Grupe de produse" className="tree" id="grupe">
          {groups.map((g) => (
            <div key={g.slug}>
              <h2>
                <Link href={`/${g.slug}`}>{g.title}</Link>
              </h2>
              <ul>
                {g.items.map((i) => (
                  <li key={i.slug ?? i.id}>
                    <Link href={i.slug ? `/${g.slug}/${i.slug}` : `/${g.slug}#${i.id}`}>{i.title ?? cats.find((x) => x.slug === i.slug)!.title}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div id="wireless">
            <h2>{p.wireless.title}</h2>
            <div className="tree-row">
              <p>
                {joined(p.wireless.text)} <Link href="/contact">Cereți modelele disponibile</Link>
              </p>
              <Picture media={p.wireless.photo} />
            </div>
          </div>
          <div>
            <h2>
              <Link href="/senzori-honeywell">Senzori Honeywell</Link>
            </h2>
            <p>Limitatoare de cursă, microîntrerupătoare și senzori, după codul de produs.</p>
          </div>
        </nav>
      </div>
      <Ask />
    </>
  )
}

export const generateMetadata = async () => {
  const p = await getPage('produse')
  return metadataFor('/produse', p.title, p.meta.description)
}
