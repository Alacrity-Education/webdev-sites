import { Finder } from '@/components/Finder'
import { Machines, Parts } from '@/components/Machines'
import { PageHead } from '@/components/RenderPage'
import { pageMetadata } from '@/utilities/siteMetadata'

export const metadata = pageMetadata({
  slug: 'produse',
  title: 'Produse',
  meta: { description: 'Piese de schimb Cromix Prodcom pe tip de utilaj, marcă și model: tractoare, utilaje de construcții, combine, încărcătoare telescopice și prese de balotat.' },
})

export default function Products() {
  return (
    <>
      <PageHead hero={{ title: 'Produse', lead: 'Căutați modelul utilajului sau codul piesei, ori alegeți marca din listă.' }}>
        <Finder inline />
      </PageHead>
      <div className="band">
        <div className="wrap">
          <h2>După utilaj și marcă</h2>
          <Machines />
        </div>
      </div>
      <div className="band" data-tone="pale">
        <div className="wrap">
          <h2>După tipul piesei, la tractoare</h2>
          <Parts />
        </div>
      </div>
    </>
  )
}
