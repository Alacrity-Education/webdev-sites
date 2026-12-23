import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Shots } from '@/blocks/RenderBlocks'
import { A, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { Items } from '@/components/Products'
import { PageHead } from '@/components/RenderPage'
import { categoryHref, counted, getCatalog, getGlobal, getGroups } from '@/data/site'
import type { Contact } from '@/types'
import { pageMetadata } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ group: string; category: string }> }

export const dynamicParams = false
export const generateStaticParams = async () => (await getCatalog()).map((c) => ({ group: c.group, category: c.slug }))

const find = async ({ params }: Args) => {
  const { group, category } = await params
  const all = await getCatalog()
  const i = all.findIndex((c) => c.slug === category && c.group === group)
  return { c: all[i], next: all[(i + 1) % all.length]!, siblings: all.filter((c) => c.group === group) }
}

export const generateMetadata = async (args: Args): Promise<Metadata> => {
  const { c } = await find(args)
  if (!c) return {}
  const what = c.products.length ? `${counted(c.products.length, 'produs', 'produse')} din catalogul Euro Safety Invest, Constanța, cu pozele și datele publicate de firmă.` : 'Tipuri și accesorii din catalogul Euro Safety Invest, Constanța.'
  return pageMetadata({ slug: categoryHref(c).slice(1), title: c.title, meta: { description: `${c.title}: ${what}` } })
}

export default async function CategoryPage(args: Args) {
  const { c, next, siblings } = await find(args)
  if (!c) notFound()
  const [groups, contact] = await Promise.all([getGroups(), getGlobal<Contact>('contact')])
  const g = groups.find((x) => x.slug === c.group)!
  const phone = contact.phones[0]!
  const n = c.products.length
  return (
    <>
      <PageHead
        crumbs={[
          { label: 'Produse', href: '/produse' },
          { label: g.title, href: `/produse/${g.slug}` },
        ]}
        hero={{
          title: c.title,
          lead: `${n ? `${counted(n, 'produs', 'produse').replace(/^u/, 'U')}. ` : ''}Pentru preț și disponibilitate sunați la [${phone.label}](${phone.href})${n ? ' sau adăugați produsele în [lista de comandă](/comenzi)' : ''}.`,
        }}
      />
      <div className="wrap category">
        <nav aria-label={g.title}>
          <p>{g.title}</p>
          <ul>
            {siblings.map((s) => (
              <li key={s.slug}>
                <Link aria-current={s.slug === c.slug ? 'page' : undefined} href={categoryHref(s)}>
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="category-main">
          {n > 0 && <Items c={c} />}
          {c.photo && (
            <div className="single-photo">
              <Picture media={c.photo} priority />
            </div>
          )}
          {c.panels && (
            <section>
              <h2>{c.panels.title}</h2>
              <p>{c.panels.text}</p>
              <dl className="specs specs-wide">
                {c.panels.specs.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{joined(v)}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}
          {c.workshop && (
            <section>
              <h2>Confecție la cerere</h2>
              <p>
                La cerere, echipamentul de lucru se poate confecționa conform modelului acceptat de client, atât cel de vară, cât și cel de iarnă. Aspectul și prețul se modifică în funcție de complexitatea produsului.
              </p>
            </section>
          )}
          {c.gallery && (
            <section>
              <h2>{c.gallery.title}</h2>
              <Shots items={c.gallery.items} />
            </section>
          )}
          {c.lists?.map((l) => (
            <section key={l.title}>
              <h2>{l.title}</h2>
              <ul className={l.items[0]!.length < 6 ? 'chips' : 'names'}>
                {l.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </section>
          ))}
          {c.printing && (
            <section>
              <h2>Cu sigla firmei dumneavoastră</h2>
              <p>
                Articolele textile se pot inscripționa prin serigrafie, transfer termic sau broderie, într-una sau mai multe culori. <Link href="/inscriptionare">Confecții și inscripționare</Link>
              </p>
            </section>
          )}
          <p className="source">
            Datele și standardele sunt cele publicate de firmă pe pagina <A href={c.official}>{c.title}</A>, citită la 23 decembrie 2026. Confirmați-le telefonic înainte de comandă.
          </p>
          <p className="next">
            Categoria următoare: <Link href={categoryHref(next)}>{next.title}</Link>
          </p>
        </div>
      </div>
    </>
  )
}
