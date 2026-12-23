import { AccessMap, nb, OfferLink, Picture, RORO, Rows } from '@/components/Bits'
import { Quote } from '@/components/Quote'
import { type Lang, url } from '@/site/pages'

export function Home({ l }: { l: Lang }) {
  const ro = l === 'ro'
  return (
    <>
      <section className="hero">
        <Picture className="hero-photo" name="nava-si-utilitare" l={l} sizes="max(100vw, 1100px)" eager />
        <div className="wrap hero-row">
          <div className="hero-text">
            <h1>{ro ? `Terminal ${RORO} pentru vehicule` : `${RORO} terminal for vehicles`}</h1>
            <p className="lead">{ro ? 'Încărcăm, descărcăm și stocăm vehicule în portul Constanța Sud-⁠Agigea, la Dana PL6.' : 'We load, unload and store vehicles in Constanța Sud-⁠Agigea port, at berth PL6.'}</p>
            <p className="buttons"><OfferLink l={l} /><a className="btn btn-line" href={url('terminal', l)}>{ro ? 'Vedeți terminalul' : 'See the terminal'}</a></p>
          </div>
        </div>
      </section>

      <section className="wrap section">
        <h2>{ro ? 'De pe navă până la destinație' : 'From the ship to the destination'}</h2>
        <div className="three">
          <div>
            <Picture name="urcare-la-bord" l={l} sizes="(max-width: 800px) 92vw, 30vw" />
            <h3>{ro ? 'La navă' : 'At the ship'}</h3>
            <p>{ro ? `Încărcăm și descărcăm nave ${RORO}.` : `We load and unload ${RORO} ships.`}</p>
          </div>
          <div>
            <Picture name="langa-tren" l={l} sizes="(max-width: 800px) 92vw, 30vw" />
            <h3>{ro ? 'În terminal' : 'In the terminal'}</h3>
            <p>{ro ? 'Recepționăm, inspectăm și stocăm vehiculele după cerințele și manualele de calitate ale clientului.' : 'We receive, inspect and store vehicles according to the client’s requirements and quality manuals.'}</p>
          </div>
          <div>
            <Picture name="transportoare" l={l} sizes="(max-width: 800px) 92vw, 30vw" />
            <h3>{ro ? 'Spre destinație' : 'To the destination'}</h3>
            <p>{ro ? 'Încărcăm și descărcăm trenuri. Camioanele transportoare de autoturisme au acces în terminal.' : 'We load and unload trains. Car-transporter trucks have access to the terminal.'}</p>
          </div>
        </div>
        <p className="more"><a href={url('services', l)}>{ro ? 'Toate serviciile' : 'All services'}</a></p>
      </section>

      <section className="band">
        <div className="wrap section split">
          <div>
            <h2>{ro ? `Două dane, ${nb('105.000 m²')} de stocare` : `Two berths, ${nb('105,000 m²')} of storage`}</h2>
            <p>{ro ? 'Dana PL6 este într-un bazin interior al portului, aproape de Canalul Dunăre–Marea Neagră. Pentru navele cu pescaj mai mare lucrăm la Dana 120.' : 'Berth PL6 lies in an inner basin of the port, close to the Danube–Black Sea Canal. For ships with a deeper draft we work at berth 120.'}</p>
            <p><strong>{ro ? 'Sunați înainte să programați o navă, ca să confirmăm adâncimea și locurile libere.' : 'Please call before you schedule a ship, so that we can confirm depth and free space.'}</strong></p>
            <p><a href={url('terminal', l)}>{ro ? 'Datele complete ale terminalului' : 'Full terminal data'}</a></p>
          </div>
          <Rows rows={ro ? [
            ['Suprafață Dana PL6', nb('71.000 m²')],
            ['Cheu Dana PL6', nb('200 m')],
            ['Pescaj maxim Dana PL6', nb('6,5 m')],
            ['Dana 120', `pescaj ${nb('7–10 m')}`],
            ['Stocare, ambele dane', `până la ${nb('7.500')} de autoturisme`],
          ] : [
            ['Area, berth PL6', nb('71,000 m²')],
            ['Quay, berth PL6', nb('200 m')],
            ['Maximum draft, berth PL6', nb('6.5 m')],
            ['Berth 120', `draft of ${nb('7–10 m')}`],
            ['Storage, both berths', 'up to 7,500 vehicles'],
          ]} />
        </div>
      </section>

      <section className="wrap section split split-map">
        <div>
          <h2>{ro ? 'La 200 m de Poarta 10' : '200 m from Gate 10'}</h2>
          <p>{ro ? 'Din DN39 ieșiți la Eforie Nord pe DN39A, care duce la Poarta 10 a portului.' : 'Leave road DN39 at Eforie Nord and take DN39A, which leads to Gate 10 of the port.'}</p>
          <p>{ro ? 'Pe calea ferată, o linie dublă și una simplă deservesc numai dana noastră.' : 'By rail, one double and one single line serve our berth only.'}</p>
          <p><a href={url('maps', l)}>{ro ? 'Hărți și planul portului' : 'Maps and port plan'}</a></p>
        </div>
        <AccessMap l={l} />
      </section>

      <Quote l={l} />
    </>
  )
}
