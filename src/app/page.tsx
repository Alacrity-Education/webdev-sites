import { crane, crate, excavator } from '@content/photos'
import { services } from '@content/services'
import { Call, Offer, OfferBand, Pic } from '@/components/Bits'

export default function Home() {
  return (
    <>
      <section className="hero">
        <img
          className="hero-photo" src={crate.src} srcSet={`${crate.small} 768w, ${crate.src} 1600w`} sizes="(max-width: 700px) 140vw, 100vw"
          width={crate.width} height={crate.height} alt={crate.alt} fetchPriority="high"
        />
        <div className="board">
          <div className="wrap">
            <h1>Transporturi agabaritice</h1>
            <div className="board-row">
              <p>Utilaje grele, încărcături mari și mărfuri, în România și în Europa. Doral Steel, Bistrița.</p>
              <p className="buttons"><Offer /><Call /></p>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap section split">
        <h2>Servicii</h2>
        <ul className="rows">
          {services.map((s) => (
            <li key={s.id}>
              <a href={`/servicii#${s.id}`}>
                <strong>{s.name}</strong>
                <span>{s.line ?? 'Detalii la telefon.'}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap section-tail">
        <h2>De la excavatoare la macarale</h2>
        <div className="pair">
          <Pic photo={crane} sizes="(max-width: 700px) 100vw, 640px" />
          <Pic photo={excavator} sizes="(max-width: 700px) 100vw, 640px" />
        </div>
        <p className="more"><a href="/flota">Vedeți flota</a></p>
      </section>

      <section className="wrap section-tail split">
        <h2>Către orice destinație europeană</h2>
        <div className="prose">
          <p>Chiar dacă doriți o livrare către o destinație mai puțin comercială, cu siguranță vom găsi o soluție. Bineînțeles, acoperim și rutele interne.</p>
          <p>Pentru fiecare dintre serviciile oferite, punem accent pe siguranța mărfii transportate și pe promptitudinea livrării.</p>
          <p className="more"><a href="/rute">Despre rute</a></p>
        </div>
      </section>

      <OfferBand />
    </>
  )
}
