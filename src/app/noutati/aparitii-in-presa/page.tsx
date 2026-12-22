import { LinkList, PageHead } from '@/components/Parts'
import { getPress } from '@/site/data'
import { page } from '@/site/meta'

export const metadata = page('Apariții în presă', 'Interviuri, reportaje și cronici despre Teatrul Luceafărul Iași.')

export default async function Page() {
  return (
    <>
      <PageHead title="Apariții în presă" lead="Interviuri, reportaje și cronici, adunate pe site-ul oficial." up={{ href: '/noutati', label: 'Noutăți' }} />
      <div className="wrap section"><LinkList items={await getPress()} /></div>
    </>
  )
}
