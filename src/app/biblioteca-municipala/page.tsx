import { Ext, Facts, PageHead, Todo, Wheel } from '@/site/components/ui'
import { CALENDAR } from '@/site/calendar'
import { LIBRARY_EMAIL, map, PHONE } from '@/site/facts'
import { formatRange } from '@/site/lib/dates'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/biblioteca-municipala',
  'Biblioteca Municipală „Laurențiu Ulici”',
  'Biblioteca Municipală „Laurențiu Ulici” din Sighetu Marmației, str. Bogdan Vodă nr. 118: împrumut de carte, contact și activități.',
)

export default function Library() {
  return (
    <>
      <PageHead
        lead="Serviciul Centrului Cultural pentru împrumut de carte, informare și documentare."
        title="Biblioteca Municipală „Laurențiu Ulici”"
      />
      <section className="band">
        <div className="wrap split">
          <Facts
            big
            rows={[
              [
                'Adresă',
                <>
                  Str. Bogdan Vodă nr. 118, Sighetu Marmației
                  <br />
                  <Ext href={map('Strada Bogdan Vodă 118')}>Vezi pe hartă</Ext>
                </>,
              ],
              ['Telefon', <a href={PHONE.href}>{PHONE.label}</a>],
              [
                'E-mail',
                <a className="break" href={`mailto:${LIBRARY_EMAIL}`}>
                  {LIBRARY_EMAIL}
                </a>,
              ],
              ['Șef serviciu', 'Diana Iancu'],
              ['Program', <Todo>orele de deschidere ale bibliotecii</Todo>],
              ['Permis', <Todo>condițiile de înscriere și de împrumut</Todo>],
            ]}
          />
          <Wheel className="big-wheel" />
        </div>
      </section>
      <section className="band tint">
        <div className="wrap split top">
          <div>
            <h2>Activități în 2026</h2>
            <ul className="rows">
              {CALENDAR.filter((c) => c.by.includes('Biblioteca')).map((c) => (
                <li key={c.title}>
                  <strong>{c.title}</strong>
                  <span>{formatRange(c.start, c.end)}</span>
                </li>
              ))}
            </ul>
            <p className="more">
              <a href="/calendar-evenimente">Calendarul întregului an</a>
            </p>
          </div>
          <div className="prose">
            <h2>Pentru copii</h2>
            <p>
              Biblioteca are o secție de împrumut de carte pentru copii. Aici se țin Zilele lecturii
              și ale cărții pentru copii, în aprilie, și poveștile de 1 iunie. În decembrie,
              bibliotecarii așteaptă grupurile de colindători.
            </p>
            <h2>Istoric</h2>
            <p>
              <Todo>istoricul bibliotecii și fondul de carte</Todo>
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
