import { CallBand, PageHead } from '@/components/Bits'
import { Finder } from '@/components/Finder'
import { getCatalog, getPage, itemsOf } from '@/data/site'
import { pageMetadata } from '@/utilities/siteMetadata'

export default async function Products() {
  const [page, catalog] = await Promise.all([getPage('produse'), getCatalog()])
  return (
    <>
      <PageHead lead={page.lead} title={page.title} />
      <div className="band">
        <div className="wrap">
          <Finder
            groups={catalog.map((c) => ({
              title: c.title,
              href: `/produse/${c.slug}`,
              empty: c.sections.length ? undefined : 'Scrieți ce reactiv căutați',
              sections: c.sections.map((s) => ({ title: s.title, items: itemsOf(s) })),
            }))}
          />
        </div>
      </div>
      <CallBand />
    </>
  )
}

export const generateMetadata = async () => {
  const p = await getPage('produse')
  return pageMetadata('/produse', p.title, p.meta.description)
}
