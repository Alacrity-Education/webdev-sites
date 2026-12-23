import Link from 'next/link'
import { AddOwn } from '@/components/AddOwn'
import { CallBand, PageHead } from '@/components/Bits'
import { PickList } from '@/components/PickList'
import { Picture } from '@/components/Picture'
import { getCatalog, itemsOf } from '@/data/site'
import { pageMetadata } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = async () => (await getCatalog()).map(({ slug }) => ({ slug }))

export default async function CategoryPage({ params }: Args) {
  const { slug } = await params
  const catalog = await getCatalog()
  const at = catalog.findIndex((c) => c.slug === slug)
  const cat = catalog[at]!
  const extra = cat.sections.find((s) => s.photo)?.photo
  return (
    <>
      <PageHead crumbs={[{ label: 'Produse', href: '/produse' }]} lead={cat.lead} title={cat.title}>
        {cat.photo && (
          <div className="head-photos">
            <Picture eager media={cat.photo} />
            {extra && <Picture eager media={extra} />}
          </div>
        )}
      </PageHead>
      <div className="band">
        <div className="wrap category">
          <div>
            {cat.sections.length > 0 && <p className="hint">Bifați produsele dorite pentru o cerere de ofertă.</p>}
            {cat.sections.map((s) => (
              <section key={s.title}>
                <h2>{s.title}</h2>
                <PickList items={itemsOf(s)} />
              </section>
            ))}
            {cat.placeholder && <p className="placeholder">{cat.placeholder}</p>}
            {(!cat.sections.length || slug === 'consumabile') && <AddOwn label={cat.sections.length ? 'Ce consumabile căutați?' : 'Ce reactiv căutați?'} prefix={cat.sections.length ? 'Consumabile' : 'Reactiv'} />}
          </div>
          <nav aria-label="Categorii de produse" className="side">
            <h2>Categorii</h2>
            <ul>
              {catalog.map((c) => (
                <li key={c.slug}>
                  <Link aria-current={c.slug === slug ? 'page' : undefined} href={`/produse/${c.slug}`}>
                    {c.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
      <CallBand />
    </>
  )
}

export const generateMetadata = async ({ params }: Args) => {
  const { slug } = await params
  const c = (await getCatalog()).find((x) => x.slug === slug)!
  return pageMetadata(`/produse/${slug}`, c.title, `${c.title} la EMSAR, București. ${c.lead} Ofertă la 031 101 31 82.`)
}
