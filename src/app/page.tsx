import { MAP, STREET, TOWN } from '@content/company'
import { photos } from '@content/photos'
import { price, type Price } from '@content/prices'
import { CallButton, Ext, Mail, Picture, Prices, PriceSource, Reception } from '@/components/Bits'
import { Today, Week, WeekNotes } from '@/components/Program'

const pick = (id: string, label: string, note?: string): Price => ({ label, note, lei: price(id).lei })
const main: Price[] = [
  pick('adult', 'Intrare adult', '2 ore, cu bazine și saune'),
  pick('copil', 'Intrare copil, 0,85–1,20 m', '2 ore'),
  pick('ab8', 'Abonament', '8 ședințe de 2 ore'),
  pick('init8', 'Curs de inițiere în înot', '8 ședințe de 50 de minute'),
  pick('aqua8', 'Aquagym', '8 ședințe de 50 de minute'),
  pick('hotel', 'Cazare la hotel', 'fără spa'),
  pick('hotelSpa', 'Cazare la hotel', 'cu spa'),
]

const cards = [
  { href: '/cursuri', title: 'Cursuri de înot', photo: photos.lanes, text: 'Pentru copii și adulți, în grup sau individual. Copiii lucrează pe culoare separate, după nivel.' },
  { href: '/aquagym', title: 'Aquagym', photo: photos.aquagym, text: 'Luni, joi și vineri, de la 19:00, cu Marinela Zaharia.' },
  { href: '/spa-si-hotel', title: 'Saune, masaj, hotel', photo: photos.steam, text: 'Saună uscată, umedă și cu sare de Himalaya, jacuzzi, masaj și un hotel cu 11 camere.' },
]

export default function Home() {
  return (
    <>
      <div className="hero">
        <div className="hero-photo"><Picture photo={photos.pool} eager /></div>
        <div className="hero-band">
          <div className="wrap hero-row">
            <div>
              <h1>Bazin de înot și saune în Piatra Neamț</h1>
              <p className="lead">Bazin mare de 25 m, bazin mic, trei saune și cursuri de înot, pe {STREET.replace('Str.', 'strada').replace('nr. ', 'nr. ')}.</p>
              <p className="buttons"><CallButton /> <a className="btn btn-line" href="/tarife">Toate tarifele</a></p>
            </div>
            <Today />
          </div>
        </div>
      </div>

      <section className="wrap section two" id="program">
        <div className="wide"><PriceSource /></div>
        <div>
          <h2>Program</h2>
          <Week />
          <WeekNotes />
        </div>
        <div>
          <h2>Tarife</h2>
          <Prices items={main} />
          <p className="more"><a href="/tarife">Toate tarifele și abonamentele</a></p>
        </div>
      </section>

      <section className="band">
        <div className="wrap section">
          <h2>Ce găsiți la Delmadi</h2>
          <div className="cards">
            {cards.map((c) => (
              <a className="card" key={c.href} href={c.href}>
                <Picture photo={c.photo} />
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap section two">
        <div className="prose">
          <h2>Ce aduceți cu dumneavoastră</h2>
          <p>
            Accesul în bazin este permis numai cu cască de înot, șlapi, slip sau costum de baie și prosop. Aceeași regulă este valabilă și la
            saune.
          </p>
          <p>Saunele sunt pentru persoane de peste 16 ani.</p>
          <p><a href="/tarife#regulament">Regulile complexului</a></p>
        </div>
        <div className="prose">
          <h2>Cum ajungeți</h2>
          <p>{STREET}, {TOWN}. Complexul are 40 de locuri de parcare.</p>
          <p><Reception /><br /><Mail /></p>
          <p><Ext to={MAP}>Deschideți harta</Ext></p>
        </div>
      </section>
    </>
  )
}
