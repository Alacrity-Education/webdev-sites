import { MAILTO, MOBILE } from '@content/company'
import { blue, cabs, yard } from '@content/photos'
import { Offer, Picture, telHref } from '@/components/Bits'

export default function Page() {
  return (
    <>
      <div className="hero">
        <div className="wrap hero-text">
          <h1>Transport intern și internațional de mărfuri</h1>
          <p>Mărfuri generale, în întreaga țară și în Europa.</p>
          <p className="buttons">
            <a className="btn btn-white" href={telHref(MOBILE)}>Sunați la {MOBILE.replaceAll(' ', ' ')}</a>
            <a className="btn btn-clear" href={MAILTO}>Cereți o ofertă</a>
          </p>
        </div>
        <img
          src="/images/convoi-1024.webp"
          srcSet="/images/convoi-640.webp 640w, /images/convoi-1024.webp 1024w, /images/convoi-1800.webp 1800w"
          sizes="100vw"
          width={1024}
          height={530}
          alt="Trei camioane GRIGMAN Spedition, albastru, roșu și alb, sub cerul senin"
          fetchPriority="high"
        />
      </div>

      <section className="wrap section">
        <div className="title-row">
          <h2>Camioanele GRIGMAN</h2>
          <a href="/galerie-foto">Galeria foto, 2012</a>
        </div>
        <ul className="cabs">
          {cabs.map((c) => (
            <li key={c.id}><img src={`/images/cap-${c.id}-384.webp`} width={384} height={480} alt={c.alt} loading="lazy" /></li>
          ))}
        </ul>
      </section>

      <Offer />

      <section className="wrap section two">
        <div className="prose">
          <Picture photo={blue} sizes="(max-width: 860px) 100vw, 580px" />
          <h2>Distanța nu contează, punctualitatea da</h2>
          <p>Echipa GRIGMAN vă asigură că marfa va ajunge întotdeauna la timp, indiferent de distanță.</p>
          <p>Oferim seriozitate, punctualitate și transportul mărfii în cele mai bune condiții. Avem și respectăm proceduri de lucru care asigură un nivel înalt și constant al serviciilor.</p>
          <p>Fiecare serviciu pornește de la profilul, cerințele și așteptările clientului. Principala noastră preocupare este să vă sprijinim în găsirea celor mai bune soluții.</p>
          <p><a href="/produse-si-servicii">Produse și servicii</a></p>
        </div>
        <div className="prose">
          <Picture photo={yard} sizes="(max-width: 860px) 100vw, 580px" />
          <h2>Sediul din Arbore</h2>
          <p>Suntem în nordul județului Suceava, la 14 km sud de Rădăuți și la 40 km de municipiul Suceava.</p>
          <p><a href="/localizare">Localizare</a></p>
        </div>
      </section>
    </>
  )
}
