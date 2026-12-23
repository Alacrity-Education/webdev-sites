import { cargo, modeOrder, services } from '@content/services'
import { Opening, Photo, RiverMap } from '@/components/Bits'
import { label, type Lang, tr, url } from '@/site/pages'

const modeName = {
  sea: { ro: 'Maritim', en: 'Sea' },
  river: { ro: 'Fluvial', en: 'River' },
  road: { ro: 'Rutier', en: 'Road' },
  rail: { ro: 'Feroviar', en: 'Rail' },
  air: { ro: 'Aerian', en: 'Air' },
}

export const Home = ({ l }: { l: Lang }) => (
  <>
    <Opening
      l={l}
      photo="river"
      title={tr(l, 'De la fabrica furnizorului până la depozitul clientului', 'From the supplier’s factory to the client’s warehouse')}
      lead={tr(l, 'Orion Logistics este o casă de expediții din Constanța. Organizăm transport de marfă pe mare, pe fluviu, pe șosea, pe calea ferată și prin aer, intern și internațional.', 'Orion Logistics is a freight forwarder in Constanța, Romania. We arrange cargo transport by sea, river, road, rail and air, domestic and international.')}
    />

    <section className="wrap section" aria-labelledby="servicii">
      <h2 id="servicii">{tr(l, 'Servicii', 'Services')}</h2>
      <ul className="modes">
        {services.map((s) => (
          <li key={s.id}>
            <h3><a href={url(s.id, l)}>{label(s.id, l)}</a></h3>
            <p>{s.short[l]}</p>
            <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24"><path d="M4 12h15M13 5.5l6.5 6.5-6.5 6.5" fill="none" stroke="currentColor" strokeWidth="2.5" /></svg>
          </li>
        ))}
      </ul>
    </section>

    <section className="band section" aria-labelledby="marfa">
      <div className="wrap">
        <h2 id="marfa">{tr(l, 'Ce aveți de transportat?', 'What do you need to ship?')}</h2>
        <ul className="cargo">
          {cargo.map((c) => (
            <li key={c.name.en}>
              <h3>{c.name[l]}{c.note && <span> {c.note[l]}</span>}</h3>
              {modeOrder.map((m) => (c.modes.includes(m) ? <a key={m} href={url(m, l)}>{modeName[m][l]}</a> : <i key={m} />))}
            </li>
          ))}
        </ul>
        <p className="after">
          {tr(l, 'Pentru mărfuri periculoase, vedeți ', 'For dangerous goods, see the ')}<a href={url('imo', l)}>{tr(l, 'clasele IMO', 'IMO classes')}</a>
          {tr(l, '. Pentru vamă, depozitare și asigurare, vedeți ', '. For customs, storage and insurance, see ')}<a href={url('related', l)}>{tr(l, 'serviciile anexe transportului', 'related transport services')}</a>.
        </p>
      </div>
    </section>

    <section className="wrap section river" aria-labelledby="fluviu">
      <div>
        <h2 id="fluviu">{tr(l, 'De la Constanța la Rotterdam, pe apă', 'From Constanța to Rotterdam by water')}</h2>
        <p>{tr(l, 'Prin canalul Dunăre–Marea Neagră, portul Constanța deschide traficul către țări fără ieșire la mare: Ungaria, Serbia, Slovacia și Austria.', 'Through the Danube–Black Sea Canal, Constanța port opens traffic to landlocked countries: Hungary, Serbia, Slovakia and Austria.')}</p>
        <p>{tr(l, 'Convoaiele de 6–9 barje pot duce până la 10.000 de tone.', 'Convoys of 6–9 barges can carry up to 10,000 tonnes.')}</p>
        <p><a className="more" href={url('river', l)}>{label('river', l)}</a></p>
      </div>
      <RiverMap l={l} />
    </section>

    <section className="wrap section company" aria-labelledby="firma">
      <Photo name="rail" l={l} />
      <div>
        <h2 id="firma">{tr(l, 'Din 2007, în Constanța', 'In Constanța since 2007')}</h2>
        <p>{tr(l, 'Printr-⁠o rețea internațională de agenți corespondenți, marfa dumneavoastră poate fi transportată între mai mult de 300 de porturi din Europa, Orientul Mijlociu, subcontinentul indian, Orientul Îndepărtat, Africa, Australia și Americi.', 'Through an international network of correspondent agents, your cargo can be carried between more than 300 ports in Europe, the Middle East, the Indian subcontinent, the Far East, Africa, Australia and the Americas.')}</p>
        <p>{tr(l, 'Vă informăm regulat despre poziția mărfii și data de sosire la destinație.', 'We regularly inform you of the position of your cargo and its date of arrival.')}</p>
        <p>{tr(l, 'Oferim și servicii de navlosire și agenturare nave.', 'We offer chartering and ship agency as well.')}</p>
        <p><a className="more" href={url('about', l)}>{label('about', l)}</a></p>
      </div>
    </section>
  </>
)
