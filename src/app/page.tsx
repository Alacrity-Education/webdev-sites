import { places, services } from '@content/company'
import { Buttons, Offer, Picture } from '@/components/Bits'
import { Digger, Tipper } from '@/components/Drawings'

export default function Home() {
  return (
    <>
      <div className="hero">
        <div className="wrap hero-text">
          <h1>Transport, excavații și intervenții la conducte</h1>
          <p className="lead">Firmă românească din Ploiești, înființată în 1997, cu flotă de camioane și utilaje.</p>
          <Buttons />
        </div>
        <div className="hero-ground"><div className="hero-pipe" /></div>
        <div className="wrap hero-scene"><Tipper /><Digger /></div>
      </div>

      <section className="wrap section">
        <h2>Servicii</h2>
        <ul className="services">
          {services.map((s) => (
            <li key={s.id}>
              <Picture p={s.photo} />
              <div>
                <h3><a href={`/servicii#${s.id}`}>{s.name}</a></h3>
                <p>{s.short}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="more">Închiriem și mijloace auto, utilaje și echipamente pentru construcții. <a href="/servicii#inchirieri">Detalii despre închirieri</a></p>
      </section>

      <section className="band section">
        <div className="wrap two">
          <div className="prose">
            <h2>Cine suntem</h2>
            <p>Suntem o societate cu capital privat românesc. Facem transport, construcții civile și industriale și intervenții la rețele de apă, canalizare și transport petrolier.</p>
            <p>Pentru noi, clientul mulțumit este cea mai bună recomandare.</p>
            <p><a href="/despre">Mai multe despre firmă</a></p>
          </div>
          <dl className="facts">
            {places.map((p) => <div key={p.name}><dt>{p.name}</dt><dd>{p.where}</dd></div>)}
          </dl>
        </div>
      </section>
      <Offer />
    </>
  )
}
