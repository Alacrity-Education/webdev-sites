import Link from 'next/link'
import { Confirm } from '@/components/Confirm'
import { PageHead } from '@/components/RenderPage'
import { Search } from '@/components/Search'
import { count, getCatalog, getSubs, GROUPS, hrefOf } from '@/data/site'
import type { Group } from '@/types'
import { pageMetadata } from '@/utilities/siteMetadata'

export const metadata = pageMetadata({
  slug: 'produse',
  title: 'Toate produsele',
  meta: { description: 'Catalogul Condor Camp: parașute, echipamente pentru piloți militari, echipamente de salvare și recuperare pentru aviație.' },
})

export default async function Products() {
  const total = new Set((await getCatalog()).flatMap((c) => c.products.map((p) => p.id))).size
  const groups = await Promise.all((Object.keys(GROUPS) as Group[]).map(async (g) => ({ ...GROUPS[g], subs: await getSubs(g) })))
  return (
    <>
      <PageHead hero={{ title: 'Toate produsele', lead: `${count(total)}, pe categorii. Căutați în română ori după numele sau numărul din catalog.` }} />
      <div className="band">
        <div className="wrap">
          <Search />
          <div className="index">
            {groups.map((g) => (
              <section key={g.href}>
                <h2>
                  <Link href={g.href}>{g.title}</Link>
                </h2>
                {g.subs.map((s) => (
                  <div key={s.title}>
                    {g.subs.length > 1 && <h3>{s.title}</h3>}
                    <ul>
                      {s.categories.map((c) => (
                        <li key={c.id}>
                          <Link href={hrefOf(c)}>{c.title}</Link> {c.products.length > 1 && <span>{c.products.length}</span>}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </section>
            ))}
          </div>
          <Confirm />
        </div>
      </div>
    </>
  )
}
