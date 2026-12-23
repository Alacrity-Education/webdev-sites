import { Gap, nb, PageHead, Picture, RORO, Rows } from '@/components/Bits'
import { Quote } from '@/components/Quote'
import type { Lang } from '@/site/pages'

export function Terminal({ l }: { l: Lang }) {
  const ro = l === 'ro'
  return (
    <>
      <PageHead title={ro ? 'Facilități portuare' : 'Port facilities'} lead={ro ? 'Operăm două dane în portul Constanța. Sunați înainte să programați o navă, ca să confirmăm datele de mai jos.' : 'We operate two berths in Constanța port. Please call before you schedule a ship, so that we can confirm the data below.'} />
      <Picture className="wide" name="platou" l={l} sizes="100vw" eager />
      <div className="wrap section split">
        <section>
          <h2>{ro ? 'Dana PL6, terminalul principal' : 'Berth PL6, the main terminal'}</h2>
          <Rows rows={ro ? [
            ['Suprafață', nb('71.000 m²')],
            ['Deschidere la apă', nb('200 m')],
            ['Adâncime la cheu', nb('7 m')],
            ['Pescaj maxim admis', nb('6,5 m')],
            ['Nave', `${RORO} de dimensiuni medii, de cel mult 1.850 de autoturisme`],
          ] : [
            ['Area', nb('71,000 m²')],
            ['Quay length', nb('200 m')],
            ['Quay depth', nb('7 m')],
            ['Maximum draft allowed', nb('6.5 m')],
            ['Ships', `medium-sized ${RORO} ships, of up to 1,850 vehicles`],
          ]} />
          <p>{ro ? 'Dana este în interiorul portului Constanța Sud, aproape de Canalul Dunăre–Marea Neagră. Bazinul interior oferă condiții excelente de acostare pe orice vreme.' : 'The berth is inside Constanța Sud port, close to the Danube–Black Sea Canal. The inner basin offers excellent mooring conditions in any weather.'}</p>
        </section>
        <section>
          <h2>{ro ? 'Dana 120, terminalul secundar' : 'Berth 120, the second terminal'}</h2>
          <p>{ro ? <>Primește nave cu pescaj mare, de {nb('7–10 m')}.</> : <>It takes ships with a deeper draft, of {nb('7–10 m')}.</>}</p>
          <h2 className="next">{ro ? 'Înălțimea cheului' : 'Quay height'}</h2>
          <p>{ro ? <>{nb('2,20 m')}. O rampă de acces o coboară la {nb('1,80 m')}, ca navele de orice tip să fie încărcate și descărcate mai ușor.</> : <>{nb('2.20 m')}. An access ramp lowers it to {nb('1.80 m')}, which makes loading and unloading easier for any type of ship.</>}</p>
        </section>
      </div>
      <section className="band">
        <div className="wrap section split">
          <div>
            <h2>{ro ? 'Stocare' : 'Storage'}</h2>
            <Rows rows={ro ? [
              ['Suprafață, ambele terminale', nb('105.000 m²')],
              ['Capacitate', '7.500 de autoturisme simultan'],
              ['Zone separate', 'recepție, inspecție, stocare, încărcare și descărcare'],
            ] : [
              ['Area, both terminals', nb('105,000 m²')],
              ['Capacity', '7,500 vehicles at the same time'],
              ['Separate areas', 'reception, inspection, storage, loading and unloading'],
            ]} />
            <p>{ro ? 'Suprafețele sunt asfaltate și marcate la standarde internaționale.' : 'All surfaces are paved and marked to international standards.'}</p>
          </div>
          <div>
            <h2>{ro ? 'Dotări și pază' : 'Facilities and security'}</h2>
            <ul>
              {(ro ? ['Iluminare, canalizare și hidranți', 'Perimetru împrejmuit, supraveghere video și pază cu personal specializat', 'Birouri în interiorul danei, de unde se coordonează operațiunile curente'] : ['Lighting, drainage and hydrants', 'Fenced perimeter, video surveillance and trained security staff', 'Offices inside the berth, from which daily operations are managed']).map((x) => <li key={x}>{x}</li>)}
            </ul>
            <h3>{ro ? 'Personal' : 'Staff'}</h3>
            <p>{ro ? 'Personalul a fost instruit în terminale similare din Turcia și Grecia și urmează periodic cursuri, după nevoile clienților.' : 'Our staff were trained in similar terminals in Turkey and Greece and attend regular courses, according to our clients’ needs.'}</p>
          </div>
        </div>
      </section>
      <section className="wrap section split">
        <div>
          <h2>{ro ? 'Acces rutier și feroviar' : 'Road and rail access'}</h2>
          <ul>
            {(ro ? ['Terminalul este la 200 m de Poarta 10 a portului.', 'Intră camioane de transport autoturisme și trenuri.', 'O linie de cale ferată dublă și una simplă deservesc numai dana companiei.', 'Se pot primi în același timp două garnituri de câte 20 de vagoane.'] : ['The terminal is 200 m from Gate 10 of the port.', 'It is open to car-transporter trucks and trains.', 'One double and one single railway line serve our berth only.', 'Two trains of 20 wagons each can be received at the same time.']).map((x) => <li key={x}>{x}</li>)}
          </ul>
        </div>
        <div id={ro ? 'plan-de-dezvoltare' : 'future-development'}>
          <h2>{ro ? 'Plan de dezvoltare' : 'Future development'}</h2>
          <Gap l={l}>{ro ? 'Lucrările și investițiile planificate în terminal.' : 'Works and investments planned in the terminal.'}</Gap>
        </div>
      </section>
      <Quote l={l} />
    </>
  )
}
