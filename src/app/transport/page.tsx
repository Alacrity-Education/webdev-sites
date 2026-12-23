import type { Metadata } from 'next'

import { depts, DIRECTOR } from '@content/company'
import { photos } from '@content/photos'
import { Gap, Head, Mail, Picture, Reach } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Transport intern și internațional de marfă',
  description: 'Transport de marfă cu Labirint Com, Frătăuții Vechi: țările Uniunii Europene, Norvegia, Ucraina, Republica Moldova. Camioane cu lungimea utilă de 13,60 m.',
}

// Side view, 20 units to a metre: only the height of the load space differs.
const Truck = ({ height, label }: { height: number; label: string }) => (
  <svg viewBox="0 0 370 92" role="img" aria-label={label}>
    <path fill="#d10000" d={`M8 ${70 - height * 20}h272v${height * 20}H8zM290 20h34l14 24v26h-48z`} />
    <path fill="#fff" d="M314 26h8l10 18h-18z" />
    <path fill="#8d9197" d="M8 72h330v5H8z" />
    {[40, 64, 88, 254, 322].map((x) => <circle key={x} cx={x} cy="79" r="10" fill="#23272c" stroke="#fff" strokeWidth="2" />)}
  </svg>
)

export default function Page() {
  return (
    <>
      <Head
        title="Transport intern și internațional de marfă"
        lead="Oricare ar fi destinația, căutăm cea mai bună soluție pentru cererea dumneavoastră. Interesul nostru pentru client începe de la primul contact telefonic."
        aside={<Reach dept={depts.transport} />}
      >
        <p className="buttons"><a className="btn" href="/precomanda">Cere o ofertă de transport</a></p>
      </Head>
      <div className="wrap section two">
        <section className="prose">
          <h2>Unde transportăm</h2>
          <ul className="big-list"><li>România</li><li>țările Uniunii Europene</li><li>Norvegia</li><li>Ucraina</li><li>Republica Moldova</li></ul>
        </section>
        <div className="own-size"><Picture photo={photos.truck} /></div>
      </div>
      <section className="tint">
        <div className="wrap section">
          <h2>Dimensiuni utile</h2>
          <div className="trucks">
            <figure>
              <Truck height={2.8} label="Camion văzut din lateral" />
              <figcaption><h3>Camioane</h3><dl><div><dt>Lungime</dt><dd>13,60 m</dd></div><div><dt>Lățime</dt><dd>2,48 m</dd></div><div><dt>Înălțime</dt><dd>2,80 m</dd></div></dl></figcaption>
            </figure>
            <figure>
              <Truck height={3} label="Camion mega văzut din lateral" />
              <figcaption><h3>Camioane mega</h3><dl><div><dt>Lungime</dt><dd>13,60 m</dd></div><div><dt>Lățime</dt><dd>2,48 m</dd></div><div><dt>Înălțime</dt><dd>3,00 m</dd></div></dl></figcaption>
            </figure>
          </div>
          <p className="note">Întrebați la telefon ce camioane sunt disponibile la data încărcării.</p>
        </div>
      </section>
      <div className="wrap section two">
        <section className="prose">
          <h2>Pentru parteneri europeni</h2>
          <p>Vrem să dezvoltăm transportul în Uniunea Europeană împreună cu parteneri de acolo, de exemplu pe relațiile:</p>
          <ul><li>Franța – Spania</li><li>Germania – Polonia</li><li>Germania – Marea Britanie</li><li>Austria către alte destinații</li><li>țările scandinave și cele baltice</li></ul>
          <p>Scrieți-ne la <Mail to={depts.transport.email} />.</p>
        </section>
        <section className="prose">
          <h2>Cu cine vorbiți</h2>
          <p>Director transport: <strong>{DIRECTOR}</strong>, la numerele de transport din această pagină.</p>
          <Gap>numărul actual de camioane și tipurile de marfă acceptate.</Gap>
        </section>
      </div>
    </>
  )
}
