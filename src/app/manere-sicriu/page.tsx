import { CallBand, Gap, PageHead, Pic, Source } from '@/components/Bits'
import { meta } from '@/components/meta'
import { HANDLES, product } from '@content/products'
import { OFFICIAL_PAGES } from '@content/site'

export const metadata = meta('Mânere sicriu', 'Mânere pentru sicrie și alte accesorii: crucifixe, cuie, șilduri. Modelele se cer la telefon, la 0742 578 187 sau 0744 520 398.', '/manere-sicriu')

export default function Page() {
  return (
    <>
      <PageHead title="Mânere sicriu" lead="Oferim și accesorii pentru sicrie: mânere, crucifixe, cuie și șilduri. Întrebați la telefon ce modele sunt disponibile." />
      <div className="wrap section">
        <h2>Mânerele de pe sicriele din catalog</h2>
        <p className="intro">Detalii din fotografiile modelelor. Întrebați la telefon dacă un mâner se vinde și separat.</p>
        <ul className="shots handles">
          {HANDLES.map(([name, slug]) => (
            <li key={slug}><Pic name={name} sizes="(min-width: 700px) 390px, 50vw" /><p><a href={`/${slug}`}>{product(slug).name}</a></p></li>
          ))}
        </ul>
        <Gap>modelele de mânere, crucifixe, cuie și șilduri vândute separat. Pe site-ul oficial, categoria nu are încă produse.</Gap>
      </div>
      <CallBand />
      <Source href={OFFICIAL_PAGES.handles} />
    </>
  )
}
