import { photos } from '@content/photos'
import { Buttons, Offer, Picture } from '@/components/Bits'
import { services } from '@/site/menu'

const what = [
  'Transport intern și internațional, rutier, feroviar și multimodal.',
  'Formalități de import, export și tranzit, în numele dumneavoastră.',
  'Colectăm datele și depunem on-⁠line declarația Intrastat.',
  'Documente și marfă, în Slatina și în județul Olt.',
]

export default function Home() {
  return (
    <>
      <div className="hero">
        <h1>Casă de expediții și comisionar în vamă la Slatina</h1>
        <div className="hero-photo"><Picture photo={photos.sign} eager /></div>
        <div className="hero-text">
          <p className="lead">Facem formalitățile vamale și organizăm transportul mărfii, în țară și în străinătate.</p>
          <Buttons />
        </div>
        <nav className="hero-services" aria-labelledby="servicii">
          <h2 id="servicii">Servicii</h2>
          <ul>
            {services.map((s, i) => (
              <li key={s.href}>
                <a href={s.href}>{s.label}</a>
                <span>{what[i]}</span>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <section className="section band" aria-labelledby="vama">
        <div className="wrap">
          <h2 id="vama">Marfa dumneavoastră în vamă</h2>
          <ol className="route">
            <li>
              <h3>Preluăm documentele</h3>
              <p>Venim după ele la sediul dumneavoastră și verificăm dacă sunt complete și corecte.</p>
            </li>
            <li>
              <h3>Depunem declarația</h3>
              <p>Calculăm drepturile vamale, vă informăm, apoi depunem declarația la biroul vamal și urmărim controlul.</p>
            </li>
            <li>
              <h3>Obținem liberul de vamă</h3>
              <p>Vă predăm documentele, iar marfa poate fi pusă în liberă circulație.</p>
            </li>
          </ol>
          <p><a href="/servicii#vama">Vedeți toți cei șapte pași</a></p>
        </div>
      </section>

      <section className="section wrap split" aria-labelledby="despre">
        <Picture photo={photos.office} />
        <div>
          <h2 id="despre">Firmă din Slatina, înființată în 2001</h2>
          <p>Nordik Group are capital 100% privat românesc. Comisionarul în vamă este autorizat și are personalul și logistica necesare pentru toate tipurile de operațiuni vamale.</p>
          <p>Pentru fiecare activitate avem personal cu experiență, care oferă consultanță vamală și de specialitate.</p>
          <p><a href="/despre-noi">Mai multe despre noi</a></p>
        </div>
      </section>

      <div className="band"><Offer /></div>
    </>
  )
}
