import { Categories } from '@/components/Categories'
import { PageHead } from '@/components/RenderPage'
import { Search } from '@/components/Search'
import { pageMetadata } from '@/utilities/siteMetadata'

export const metadata = pageMetadata({
  slug: 'produse',
  title: 'Produse',
  meta: { description: 'Produsele Messystech pe categorii: presiune, nivel, temperatură, umiditate, regulatoare, calibrare, analiză, circuite electronice și valve industriale.' },
})

export default function Products() {
  return (
    <>
      <PageHead hero={{ title: 'Produse', lead: 'Alegeți o categorie sau căutați după nume ori după numărul fișei tehnice.' }} />
      <div className="band">
        <div className="wrap">
          <Search />
          <Categories level="h2" />
          <p className="note">
            Datele sunt cele publicate pe site-ul oficial. Confirmați disponibilitatea și caracteristicile la telefon <a href="tel:+40314272202">031 427 22 02</a> înainte de comandă.
          </p>
        </div>
      </div>
    </>
  )
}
