import { CallButtons, Gap, PageHead, Source } from '@/components/Bits'
import { meta } from '@/components/meta'
import { OFFICIAL_PAGES } from '@content/site'

export const metadata = meta('Cum comand', 'Comandați la telefon, la 0742 578 187 sau 0744 520 398: spuneți modelul, culoarea și, la respete, piesele de care nu aveți nevoie.', '/cum-comand')

export default function Page() {
  return (
    <>
      <PageHead title="Cum comand" lead="Alegeți din catalog, apoi sunați la oricare dintre cele două numere." />
      <div className="wrap section two">
        <div>
          <ol className="steps steps-plain">
            <li><h2>Alegeți modelul</h2><p>Din <a href="/sicrie-complet-echipate">sicriele complet echipate</a> sau dintre <a href="/respete-sicriu">respete</a>. Rețineți numele de sub fotografie.</p></li>
            <li><h2>Sunați</h2><CallButtons /></li>
            <li><h2>Spuneți ce doriți</h2>
              <ul>
                <li>numele modelului și numărul de bucăți;</li>
                <li>culoarea sau nuanța, dintre cele trecute la model;</li>
                <li>la respete, forma sicriului (4 sau 6 colțuri) și piesele de care nu aveți nevoie.</li>
              </ul>
            </li>
            <li><h2>Întrebați de preț și de livrare</h2><p>Prețurile valabile azi și condițiile de livrare nu sunt publicate. Stabiliți-le la telefon înainte de a confirma comanda.</p></li>
          </ol>
        </div>
        <div className="prose">
          <h2>Comanda pe site-ul oficial</h2>
          <p>Site-ul oficial are și un coș de cumpărături, cu cont de client. Pașii sunt descriși acolo.</p>
          <p><a href={OFFICIAL_PAGES.buy}>Cum cumpăr, pe rianacom.ro</a></p>
          <Gap>prețurile, comanda minimă, zona, costul și termenul de livrare, modalitățile de plată.</Gap>
        </div>
      </div>
      <Source href={OFFICIAL_PAGES.buy} />
    </>
  )
}
