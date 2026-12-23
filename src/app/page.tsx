import { CallButtons, Cards, Pic, Source } from '@/components/Bits'
import { meta } from '@/components/meta'
import { CLEARANCE, COFFINS, LININGS, OFFERS, product, TOP_SALES } from '@content/products'
import { OFFICIAL } from '@content/site'

export const metadata = meta('Sicrie complet echipate și respete', `Producător de articole funerare: ${COFFINS.length} modele de sicrie complet echipate, respete și accesorii pentru magazinele de pompe funebre. Comenzi la 0742 578 187.`, '/')

export default function Home() {
  return (
    <>
      <div className="hero">
        <div className="wrap hero-text">
          <div>
            <h1>Sicrie complet echipate și respete, de la producător</h1>
            <p className="lead">Articole funerare pentru magazinele de pompe funebre și pentru antreprenorii de servicii funerare.</p>
          </div>
          <div>
            <p className="hero-call">Comenzi la</p>
            <CallButtons />
          </div>
        </div>
        <figure>
          <Pic name="hero" sizes="(min-width: 1400px) 1360px, (min-width: 701px) 96vw, 170vw" eager />
          <figcaption className="wrap"><a href="/sicriu-a-hex">Sicriu A hex.</a>, din lemn de fag</figcaption>
        </figure>
      </div>

      <section className="section tint">
        <div className="wrap">
          <h2>Catalog produse</h2>
          <ul className="kinds">
            <li className="kind">
              <Pic name="oct-1" sizes="(min-width: 900px) 860px, 100vw" alt="" />
              <div><h3><a href="/sicrie-complet-echipate">Sicrie complet echipate</a></h3><p>{COFFINS.length} modele, din lemn și din metal, fiecare cu fotografii și cu datele publicate de firmă.</p></div>
            </li>
            <li className="kind">
              <Pic name="ada-1" sizes="(min-width: 900px) 390px, 100vw" alt="" className="whole" />
              <div><h3><a href="/respete-sicriu">Respete sicriu</a></h3><p>{LININGS.length} modele din câte cinci piese, pentru sicrie în 4 și în 6 colțuri.</p></div>
            </li>
            <li className="kind">
              <Pic name="maner-kupola-stejar" sizes="(min-width: 900px) 390px, 100vw" alt="" />
              <div><h3><a href="/manere-sicriu">Mânere sicriu</a></h3><p>Mânere, crucifixe, cuie și șilduri, la telefon.</p></div>
            </li>
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>Top vânzări</h2>
          <p className="intro">Lista publicată de firmă pe site-ul oficial.</p>
          <Cards slugs={TOP_SALES} heading="h3" />
          <p className="more"><a href="/sicrie-complet-echipate">Vedeți toate cele {COFFINS.length} modele de sicrie</a></p>
        </div>
      </section>

      <section className="call-band lace">
        <div className="wrap steps-row">
          <h2>Cum comand</h2>
          <ol className="steps">
            <li>Alegeți modelul din catalog și rețineți-i numele.</li>
            <li>Sunați la unul dintre cele două numere.</li>
            <li>Spuneți modelul, culoarea și, la respete, piesele de care nu aveți nevoie.</li>
          </ol>
          <CallButtons />
        </div>
      </section>

      <section className="section">
        <div className="wrap two">
          <div>
            <h2><a href="/oferte-speciale">Oferte speciale</a></h2>
            <p>{OFFERS.length} modele de sicrie sunt trecute de firmă la oferte speciale. Întrebați la telefon ce preț au azi.</p>
          </div>
          <div>
            <h2><a href="/lichidari-stoc">Lichidări de stoc</a></h2>
            <p>În listă este un singur model: {product(CLEARANCE[0]).name}, sicriu complet din metal.</p>
          </div>
        </div>
      </section>
      <Source href={`${OFFICIAL}/`} label="Vedeți site-ul oficial" />
    </>
  )
}
