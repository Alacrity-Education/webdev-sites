import type { Metadata } from 'next'

import { aquagym, entry, fitness, gear, hotel, lessons, massage, passes, reduced, sport } from '@content/prices'
import { CallButton, Ext, Gap, Head, Prices, PriceSource, Source } from '@/components/Bits'
import { Week, WeekNotes } from '@/components/Program'

export const metadata: Metadata = {
  title: 'Program și tarife',
  description: 'Programul bazinului și al saunelor Delmadi și toate tarifele publicate: intrări, abonamente, cursuri de înot, aquagym, masaj, hotel și terenuri.',
}

const jump = [
  ['#intrari', 'Intrări și abonamente'], ['#cursuri', 'Cursuri'], ['#masaj', 'Masaj'], ['#hotel', 'Hotel'], ['#sport', 'Terenuri și sală'], ['#regulament', 'Regulament'],
] as const

export default function Page() {
  return (
    <>
      <Head title="Program și tarife" lead="Așa cum apar pe prima pagină a site-ului oficial, modificată la 5 noiembrie 2026. Rezervările și detaliile se cer la recepție.">
        <p className="buttons"><CallButton /></p>
        <nav className="jump" aria-label="Pe această pagină"><ul>{jump.map(([h, l]) => <li key={h}><a href={h}>{l}</a></li>)}</ul></nav>
      </Head>

      <section className="wrap section two" id="program">
        <div className="wide"><PriceSource /></div>
        <div>
          <h2>Program de agrement și saune</h2>
          <Week />
          <WeekNotes />
        </div>
        <div className="prose">
          <h2>Aquagym</h2>
          <p>Luni, joi și vineri, 19:00–20:00. Ședința durează 50 de minute.</p>
          <p><a href="/aquagym">Despre cursul de aquagym</a></p>
          <h2>Cursuri de înot</h2>
          <p>Zilele și orele cursurilor nu sunt publicate. <a href="/cursuri">Vedeți cum sunt organizate</a>.</p>
        </div>
      </section>

      <section className="band" id="intrari">
        <div className="wrap section two">
          <div>
            <h2>Intrări</h2>
            <Prices items={entry} />
            <p className="note">
              Intrarea pentru adulți include bazinul mic, bazinul mare de 25 m, sauna uscată, sauna umedă, sauna cu sare de Himalaya și cascada cu
              hidromasaj.
            </p>
            <Gap>Tariful pentru copiii mai înalți de 1,20 m. Site-ul oficial nu îl menționează.</Gap>
            <h3 id="pensionari">Pensionari, elevi, studenți</h3>
            <Prices items={reduced} />
            <p className="note">
              Oferta pentru pensionari este valabilă de marți până sâmbătă, până la ora 14:00, pe baza legitimației de club. Sumele sunt cele
              publicate. Întrebați la recepție cum se aplică.
            </p>
          </div>
          <div>
            <h2>Abonamente</h2>
            <p className="note">O ședință are 2 ore.</p>
            <Prices items={passes} />
          </div>
        </div>
      </section>

      <section className="wrap section two" id="cursuri">
        <div>
          <h2>Cursuri de înot</h2>
          <p className="note">O ședință are 50 de minute.</p>
          <Prices items={lessons} />
        </div>
        <div>
          <h2>Aquagym, fitness, Tabata</h2>
          <p className="note">O ședință are 50 de minute.</p>
          <Prices items={[...aquagym, ...fitness, ...gear]} />
        </div>
      </section>

      <section className="band">
        <div className="wrap section two">
          <div id="masaj">
            <h2>Masaj, o ședință</h2>
            <Prices items={massage} />
          </div>
          <div className="stack">
            <div id="hotel">
              <h2>Hotel</h2>
              <Prices items={hotel} />
              <p className="note"><a href="/spa-si-hotel#hotel">Ce include cazarea</a></p>
            </div>
            <div id="sport">
              <h2>Terenuri și sală</h2>
              <Prices items={sport} />
            </div>
          </div>
        </div>
      </section>

      <section className="wrap section prose" id="regulament">
        <h2>Regulament pe scurt</h2>
        <ul>
          <li>Dușul, casca de înot, costumul de baie, șlapii și prosopul sunt obligatorii.</li>
          <li>Copiii trebuie supravegheați de părinți sau de însoțitori de cel puțin 18 ani.</li>
          <li>Regulamentul interzice folosirea bazinelor de către persoanele care nu știu să înoate și de către copiii sub 14 ani nesupravegheați în permanență.</li>
          <li>Este interzis să alergați, să săriți în apă de pe margine, să vă jucați cu mingea în bazine și să mâncați sau să beți în sala bazinelor.</li>
          <li>Persoanele cu boli de piele sau plăgi deschise nu pot folosi bazinele și saunele.</li>
          <li>Bazinele și saunele se folosesc pe propria răspundere. În bazin pot fi cel mult 200 de persoane odată.</li>
        </ul>
        <p><Ext to="regulament-complex.pdf">Regulamentul întreg (PDF)</Ext><br /><Ext to="reguli-de-folosire-saune.pdf">Regulile saunelor (PDF)</Ext></p>
        <Source page="regulament-complex.pdf">Limita de 200 de persoane este de pe prima pagină a site-ului oficial.</Source>
      </section>
    </>
  )
}
