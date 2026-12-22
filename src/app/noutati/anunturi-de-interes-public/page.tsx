import { Ext, LinkList, PageHead } from '@/components/Parts'
import { getAnnouncements } from '@/site/data'
import { OFFICIAL } from '@/site/links'
import { page } from '@/site/meta'

export const metadata = page('Anunțuri de interes public', 'Concursuri, achiziții și licitații ale Teatrului Luceafărul Iași, cu documentele publicate.')

export default async function Page() {
  return (
    <>
      <PageHead title="Anunțuri de interes public" lead="Concursuri, achiziții și licitații. Documentele se deschid de pe site-ul oficial." up={{ href: '/noutati', label: 'Noutăți' }} />
      <div className="wrap section">
        <LinkList items={(await getAnnouncements()).map((a) => ({ ...a, note: a.pdf ? 'PDF' : undefined }))} />
        <p className="after"><Ext href={`${OFFICIAL}/category/noutati-teatrul-luceafarul/anunturi-de-interes-public/`}>Arhiva completă a anunțurilor</Ext></p>
      </div>
    </>
  )
}
