import { ADDRESS, COACH, MAP, PHONE, PHONE_ROUTES } from '@content/company'
import { Board } from '@/components/Board'
import { CallButton, Mail, Tel } from '@/components/Bits'
import { Vehicles } from '@/components/Vehicles'

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-photo">
          <img src={COACH.url} width={COACH.width} height={COACH.height} alt={COACH.alt} fetchPriority="high" />
        </div>
        <div className="hero-text">
          <h1>Transport intern și internațional</h1>
          <p className="lead">Curse regulate din Satu Mare și închirieri de microbuze și autocare. Companie înființată în 1998.</p>
          <p className="buttons">
            <a className="btn" href="#program">Program transport</a>
            <a className="btn btn-line" href="#inchirieri">Închirieri</a>
          </p>
        </div>
      </section>
      <section className="red" id="program">
        <div className="wrap section">
          <h2>Plecări din Satu Mare</h2>
          <p className="sub">
            Programul publicat nu are dată. Confirmați ora înainte de drum: <Tel n={PHONE} /> sau <Tel n={PHONE_ROUTES} />.
          </p>
          <Board />
          <p className="after"><a href="/program-transport">Orele spre Satu Mare și toate rutele</a></p>
        </div>
      </section>
      <section className="wrap section" id="inchirieri">
        <h2>Închirieri de microbuze și autocare</h2>
        <p className="intro">Tururi de oraș, tururi ale României și ale Europei, conferințe, transportul angajaților la serviciu pe bază de contract.</p>
        <Vehicles />
        <p className="small">Lista de pe site-ul oficial nu are dată. Tarifele nu sunt publicate: întrebați ce mașini sunt disponibile și la ce preț.</p>
        <p className="buttons"><CallButton /> <a className="btn btn-line" href="/servicii#oferta">Cum cereți o ofertă</a></p>
      </section>
      <section className="tint">
        <div className="wrap section two">
          <div>
            <h2>Rezervări și comenzi</h2>
            <p><Tel n={PHONE} className="big" /></p>
            <p><Mail /></p>
          </div>
          <div>
            <h2>Sediul</h2>
            <p>{ADDRESS.replace('nr. ', 'nr. ')}</p>
            <p><a href={MAP}>Caută strada Horia pe Google Maps</a></p>
          </div>
        </div>
      </section>
    </>
  )
}
