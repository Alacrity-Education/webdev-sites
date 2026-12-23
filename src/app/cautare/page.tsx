import { Groups } from '@/components/Groups'
import { PageHead } from '@/components/RenderPage'
import { Search } from '@/components/Search'
import { pageMetadata } from '@/utilities/siteMetadata'

export const metadata = pageMetadata({
  slug: 'cautare',
  title: 'Căutare',
  meta: { description: 'Căutați în catalogul Ebac Tehnic după model, marcă, tip de sculă sau dimensiune.' },
})

export default function SearchPage() {
  return (
    <>
      <PageHead hero={{ title: 'Căutare', lead: 'După model, marcă, tip de sculă sau dimensiune.' }} />
      <div className="band">
        <div className="wrap">
          <Search />
          <Groups level="h2" />
        </div>
      </div>
    </>
  )
}
