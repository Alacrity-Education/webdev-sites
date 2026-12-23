import { Groups } from '@/components/Groups'
import { PageHead } from '@/components/RenderPage'
import { SearchForm } from '@/components/SearchForm'
import { pageMetadata } from '@/utilities/siteMetadata'

export const metadata = pageMetadata({
  slug: 'catalog',
  title: 'Catalog Online',
  meta: { description: 'Catalogul Ebac Tehnic: Makita, Hitachi, Topex, Stone, Enar, Fein, organe de asamblare și generatoare SDMO, cu date tehnice și cerere de ofertă.' },
})

export default function CatalogPage() {
  return (
    <>
      <PageHead hero={{ title: 'Catalog Online', lead: 'Alegeți marca sau grupa ori căutați direct modelul.' }} />
      <div className="band">
        <div className="wrap">
          <SearchForm />
          <Groups level="h2" />
        </div>
      </div>
    </>
  )
}
