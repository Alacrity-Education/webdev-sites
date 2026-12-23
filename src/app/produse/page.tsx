import { Products } from '@/components/Lists'
import { PageHead } from '@/components/RenderPage'
import { Search } from '@/components/Search'
import { pageMetadata } from '@/utilities/siteMetadata'

export const metadata = pageMetadata({
  slug: 'produse',
  title: 'Produse',
  meta: { description: 'Curele dințate, trapezoidale și canelate, curele la metru liniar, fulii, cleme, adezivi și scule: căutare după profil, lungime sau cod.' },
})

export default function ProductsPage() {
  return (
    <>
      <PageHead hero={{ title: 'Produse', lead: 'Căutați o dimensiune sau alegeți o categorie. Pentru stoc și preț, sunați la [0727 874 243](tel:+40727874243).' }} />
      <div className="band">
        <div className="wrap">
          <Search />
          <Products level="h2" />
        </div>
      </div>
    </>
  )
}
