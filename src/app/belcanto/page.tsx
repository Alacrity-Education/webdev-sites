import { Ended } from '@/site/components/Ended'
import { Ext, Fig, PageHead, Pic, Todo } from '@/site/components/ui'
import { photo } from '@/site/content'
import { LIB } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/belcanto',
  'Festivalul-concurs național de muzică clasică „Belcanto”',
  'Ediția a V-a, Târgoviște, 28–30 august 2026: program, condiții de înscriere, premii și participanți.',
)

const SINGERS = [
  ['Georgescu Anthuza', 'Ploiești'],
  ['Rizescu Andreea Larisa', 'Târgoviște'],
  ['Stoica Ioana Livia', 'Târgoviște'],
  ['Sighicelli Jennifer', 'Agigea'],
  ['Stoica Neti Andreea', 'Sintești, Vidra'],
  ['Petrescu Ioana', '1 Decembrie, Ilfov'],
  ['Petrescu Andreea', '1 Decembrie, Ilfov'],
  ['Farcaș Darius Claudiu', 'Reghin'],
  ['Bucă Nicolae Andrei', 'Săcele'],
  ['Rădulescu Andrei', 'Constanța'],
]

export default async function Belcanto() {
  const [poster, gala] = await Promise.all([22, 8].map(photo))
  return (
    <>
      <PageHead
        lead="Ediția a V-a, Târgoviște, 28–30 august 2026. Pentru tineri interpreți de până la 35 de ani."
        title="Festivalul-concurs național de muzică clasică „Belcanto”"
      />
      <div className="wrap band with-side">
        <div className="docs">
          <section>
            <Ended end="2026-08-30" />
            <h2>Programul anunțat</h2>
            <dl className="pairs">
              <div>
                <dt>28 august, de la 12:00</dt>
                <dd>Repetiții, la Liceul de Arte „Bălașa Doamna” și la sediul centrului</dd>
              </div>
              <div>
                <dt>28 august, de la 14:00</dt>
                <dd>Masterclass-uri ținute de membri ai juriului, la sediul centrului</dd>
              </div>
              <div>
                <dt>29 august, de la 10:00</dt>
                <dd>Concursul, la Liceul de Arte „Bălașa Doamna”</dd>
              </div>
              <div>
                <dt>30 august</dt>
                <dd>Gala Laureaților, la Cinematograful Independența</dd>
              </div>
            </dl>
            <p>
              <Todo>laureații ediției a V-a</Todo>
            </p>
          </section>
          <section>
            <h2>Premii</h2>
            <dl className="pairs">
              <div>
                <dt>Trofeul „Florin Georgescu”</dt>
                <dd>5.000 de lei</dd>
              </div>
              <div>
                <dt>Premiul I</dt>
                <dd>3.000 de lei</dd>
              </div>
              <div>
                <dt>Premiul al II-lea</dt>
                <dd>2.000 de lei</dd>
              </div>
              <div>
                <dt>Premiul al III-lea</dt>
                <dd>1.500 de lei</dd>
              </div>
            </dl>
          </section>
          <section>
            <h2>Înscrierea la ediția din 2026</h2>
            <p className="notice">
              Înscrierile s-⁠au încheiat la 1 august 2026. Regulile de mai jos sunt cele din 2026 și
              se pot schimba. Regulamentul scrie într-⁠un loc „1 august 2025”, o greșeală de an.
            </p>
            <ul className="plain" style={{ marginTop: '1rem' }}>
              <li>
                Documentele s-⁠au trimis prin e-mail la{' '}
                <a href="mailto:strategiiculturale@yahoo.com">strategiiculturale@yahoo.com</a>.
              </li>
              <li>CV sau biografie și copia actului de identitate.</li>
              <li>
                O înregistrare video recentă și needitată: lied, arie din repertoriul internațional
                sau piesă clasică românească.
              </li>
              <li>
                Lista repertoriului de concurs: un lied, o arie și o piesă clasică românească.
              </li>
              <li>Dovada plății taxei de înscriere, 95 de lei.</li>
              <li>Preselecție între 3 și 14 august.</li>
              <li>Masterclass-urile și lucrul cu pianiștii corepetitori au fost gratuite.</li>
              <li>
                Organizatorii au suportat cazarea și masa concurenților admiși; transportul l-⁠au
                plătit concurenții.
              </li>
            </ul>
            <ul className="rows" style={{ marginTop: '1.25rem' }}>
              <li>
                <Ext href={`${LIB}/REGULAMENT-BELCANTO-28-30-AUGUST-2026-mt6w8fv3.jpg`}>
                  Regulamentul complet
                </Ext>
                <span className="note">imagine mare, 10,9 MB</span>
              </li>
              <li>
                <Ext href={`${LIB}/Fisa-Belcanto-mr35p04l.pdf`}>Fișa de participare</Ext>
              </li>
            </ul>
          </section>
          <section>
            <h2>Participanții din 2026</h2>
            <p>Cei zece concurenți aleși la preselecție:</p>
            <dl className="pairs" style={{ marginTop: '0.75rem' }}>
              {SINGERS.map(([name, place]) => (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd>{place}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
        <aside className="prose">
          <Pic className="shot" photo={poster!} />
          <p>
            <Ext href={poster!.url}>Afișul pe site-⁠ul oficial</Ext>
          </p>
          <Fig photo={gala!}>
            Gala din 4 septembrie 2022, lângă Turnul Chindiei. Foto: revista Armonia nr. 11
          </Fig>
        </aside>
      </div>
    </>
  )
}
