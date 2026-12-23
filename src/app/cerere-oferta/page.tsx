import { CallBand, PageHead } from '@/components/Bits'
import { RequestList } from '@/components/RequestList'
import { getGlobal, getPage } from '@/data/site'
import type { Contact } from '@/types'
import { pageMetadata } from '@/utilities/siteMetadata'

export default async function Request() {
  const [page, c] = await Promise.all([getPage('cerere-oferta'), getGlobal<Contact>('contact')])
  return (
    <>
      <PageHead lead={page.lead} title={page.title} />
      <div className="band">
        <div className="wrap">
          <RequestList email={c.emails[0]!} />
        </div>
      </div>
      <CallBand />
    </>
  )
}

export const generateMetadata = async () => {
  const p = await getPage('cerere-oferta')
  return pageMetadata('/cerere-oferta', p.title, p.meta.description)
}
