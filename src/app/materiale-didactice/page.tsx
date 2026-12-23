import type { Metadata } from 'next'
import { Labs } from '@/components/Labs'
import { A } from '@/components/Md'
import { PageHead } from '@/components/RenderPage'
import { Search } from '@/components/Search'
import { pageMetadata } from '@/utilities/siteMetadata'

const page = {
  slug: 'materiale-didactice',
  title: 'Materiale didactice',
  meta: { description: 'Laboratoare și ateliere școlare complet echipate: științe, auto, mecanică, electrotehnică, mecatronică, energie, robotică. Cataloage și liste de prețuri Tera Impex.' },
}
export const metadata: Metadata = pageMetadata(page)

export default function Materials() {
  return (
    <>
      <PageHead hero={{ title: page.title, lead: 'Pentru școli generale, colegii, licee tehnologice, universități și consorții regionale. Alegeți laboratorul sau căutați direct echipamentul.' }} />
      <div className="wrap band-first">
        <Search />
        <Labs />
        <section className="labs">
          <h2>Altele</h2>
          <ul>
            <li>
              <A href="/christiani">Produse Christiani pe domenii</A>
              <p>
                Mecanică, mecatronică, automatizări, auto, energii regenerabile, universitar și academie, pe{' '}
                <span className="nowrap">site-ul</span> producătorului.
              </p>
            </li>
            <li>
              <A href="/comanda">Mobilier școlar</A>
              <p>Mobilier pentru laboratoare și ateliere, la cerere.</p>
            </li>
            <li>
              <A href="/comanda#conditii">Termeni și condiții</A>
              <p>Comandă, livrare, transport, plată și retur.</p>
            </li>
          </ul>
        </section>
      </div>
    </>
  )
}
