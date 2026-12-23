import { CallButton, Star, Tel } from '@/components/Bits'
import { PHONE, PHONE_2 } from '@content/company'
import photo from '@content/media/1-microbuz-copil-trans.json'
import { offers } from '@content/offer'
import { directions } from '@content/timetable'

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-row">
          <div className="hero-text">
            <h1>Microbuz <span className="nowrap">Negrești-Oaș –</span> Baia Mare</h1>
            <p className="lead">Cu noi ajungi întotdeauna la timp acolo unde vrei.</p>
            <CallButton className="btn btn-white" />
          </div>
          <img className="van" src="/images/microbuz.svg" width={660} height={254} alt="Desen: microbuz alb cu numele Copil Trans scris cu roșu" />
        </div>
      </section>

      <section className="departures" aria-label="Traseul și orele de plecare">
        <ol className="road" aria-label="Opririle, în ordine">
          {directions[0]!.stops.map((s) => <li key={s}><Star /><span>{s}</span></li>)}
        </ol>
        <div className="wrap">
          <p className="warn"><strong>Confirmați ora la telefon înainte de plecare:</strong> <Tel n={PHONE} /> sau <Tel n={PHONE_2} />.</p>
          <div className="ends">
            {directions.map((d) => (
              <div key={d.id}>
                <h2>Plecări din {d.from}</h2>
                <dl>
                  <div><dt>Luni – vineri</dt><dd>{d.week.map((r) => <span key={r[0]}>{r[0]}</span>)}</dd></div>
                  <div><dt>Duminică</dt><dd>{d.sunday.map((r) => <span key={r[0]}>{r[0]}</span>)}</dd></div>
                </dl>
              </div>
            ))}
          </div>
          <div className="after">
            <p>Pentru sâmbătă și sărbători, sunați la <Tel n={PHONE} />.</p>
            <a className="btn btn-line" href="/orar">Orele la fiecare oprire</a>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap section">
          <h2>Transport la cerere, pentru excursii</h2>
          <ul className="cards">
            {offers.map((o) => (
              <li key={o.id}>
                <h3><a href={`/oferta#${o.id}`}>{o.title}</a></h3>
                <p>{o.vehicle ? `${o.vehicle}.` : o.text}</p>
              </li>
            ))}
          </ul>
          <p>Întrebați la telefon ce vehicule sunt disponibile și cât costă.</p>
        </div>
      </section>

      <section className="wrap section about">
        <img src={photo.url} width={photo.width} height={photo.height} alt={photo.alt} loading="lazy" />
        <div>
          <h2>Bun venit la Copil Trans</h2>
          <p>Societatea Copil Trans se pune în slujba celor care au nevoie de transport în comun, un transport în siguranță și la timp.</p>
          <p>Punem în față siguranța clienților și suntem flexibili la cerințele lor. Dispunem de licență de transport persoane; cereți licența în vigoare.</p>
        </div>
      </section>
    </>
  )
}
