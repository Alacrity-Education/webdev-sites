import { CallButtons, PageHead, Pic, Source } from '@/components/Bits'
import { meta } from '@/components/meta'
import { CLEARANCE, product } from '@content/products'
import { OFFICIAL } from '@content/site'

export const metadata = meta('Lichidări de stoc', 'Sicriul Boston American Zinc, complet din metal, este în lista de lichidări de stoc. Întrebați la 0742 578 187 dacă mai este disponibil.', '/lichidari-stoc')

export default function Page() {
  const p = product(CLEARANCE[0])
  return (
    <>
      <PageHead title="Lichidări de stoc" lead="În listă este un singur model. Întrebați la telefon dacă mai este disponibil și la ce preț." />
      <div className="wrap section product">
        <div className="product-main"><Pic name="boston-2" sizes="(min-width: 1000px) 780px, 100vw" eager /></div>
        <div className="product-info">
          <h2><a href={`/${p.slug}`}>{p.name}</a></h2>
          {p.text.map((t) => <p key={t}>{t}</p>)}
          <CallButtons />
          <p><a href={`/${p.slug}`}>Vedeți toate fotografiile</a></p>
        </div>
      </div>
      <Source href={`${OFFICIAL}/lichidari-stoc/`} />
    </>
  )
}
