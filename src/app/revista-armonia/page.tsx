import { Ext, Fig, PageHead, Pic, Todo } from '@/site/components/ui'
import { photo } from '@/site/content'
import { ARMONIA_2022 } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/revista-armonia',
  'Revista Armonia',
  'Revista de cultură a Centrului Județean de Cultură Dâmbovița: numerele din seria nouă, 2015–2022.',
)

const ISSUES = [
  [2021, 'Anul VII, nr. 10', 36],
  [2020, 'Anul VI, nr. 8 și 9', 35],
  [2018, 'Anul IV, nr. 6 și 7', 34],
  [2017, 'Anul III, nr. 4 și 5', 33],
  [2016, 'Anul II, nr. 2 și 3', 32],
  [2015, 'Anul I, nr. 1', 31],
] as const

export default async function Magazine() {
  const [latest, stack] = await Promise.all([37, 4].map(photo))
  const covers = await Promise.all(ISSUES.map(([, , id]) => photo(id)))
  return (
    <>
      <PageHead lead="Revistă de cultură, informare și tradiții dâmbovițene." title="Revista Armonia" />
      <section className="band">
        <div className="wrap latest">
          <Pic className="cover" eager photo={latest!} />
          <div className="prose">
            <h2>Ultimul număr publicat pe site</h2>
            <p>
              <strong>Anul VIII, nr. 11, 2022.</strong> „Cultură, artă, educație, teme cu relevanță în viața dâmbovițeană”:
              acțiunile centrului din 2022, Enciclopedia etnografică a județului și Festivalul „Moștenirea Văcăreștilor”.
            </p>
            <p className="actions">
              <Ext className="btn" href={ARMONIA_2022}>
                Citește revista (PDF, 12,8 MB)
              </Ext>
            </p>
            <p>
              <Todo>numerele apărute după 2022</Todo>
            </p>
          </div>
        </div>
      </section>
      <section className="band tint">
        <div className="wrap">
          <h2>Numerele anterioare</h2>
          <p>
            <Todo>fișierele PDF ale acestor numere, care nu se pot descărca de pe site-ul oficial</Todo>
          </p>
          <ul className="issues">
            {ISSUES.map(([year, label], i) => (
              <li key={year}>
                <Pic className="cover" photo={covers[i]!} />
                <h3>{year}</h3>
                <p className="note">{label}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="band">
        <div className="wrap split">
          <div className="prose">
            <h2>Din 1881 până azi</h2>
            <p>
              „Armonia” a apărut întâi la Târgoviște, în 1881, ca revistă culturală săptămânală. A inițiat-o scriitorul
              Alexandru Vlahuță, susținut de câteva personalități locale; coperta îl numește fondator și pe C. Alessandrescu.
            </p>
            <p>Primul număr al seriei noi a apărut în 2015, ca revistă a Centrului Județean de Cultură Dâmbovița.</p>
          </div>
          <Fig photo={stack!}>Numărul din 2021. Foto: revista Armonia nr. 11</Fig>
        </div>
      </section>
    </>
  )
}
