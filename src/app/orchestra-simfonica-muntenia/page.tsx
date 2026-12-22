import { Fig, PageHead, Todo } from '@/site/components/ui'
import { photo } from '@/site/content'
import { EMAIL, PHONE } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/orchestra-simfonica-muntenia',
  'Orchestra Simfonică „Muntenia”',
  'Orchestra simfonică a Centrului Județean de Cultură Dâmbovița: concerte la Târgoviște și spectacole la cerere.',
)

const SEASON = [
  ['Ianuarie', 'Ziua Culturii Naționale'],
  ['Februarie', 'Ziua Îndrăgostiților'],
  ['Martie', 'Mărțișor'],
  ['Aprilie', 'Paști'],
  ['Mai', 'Primăvara Clasică Europeană'],
  ['Iunie', 'Zilele Județului Dâmbovița'],
  ['Septembrie', '„Belcanto”'],
  ['Octombrie', '„Armonii de toamnă”'],
  ['Noiembrie', 'Ziua Națională a României'],
  ['Decembrie', 'Crăciun'],
]

export default async function Muntenia() {
  const main = await photo(3)
  return (
    <>
      <PageHead
        lead="Concerte simfonice, recitaluri camerale și spectacole festive, la Târgoviște și în județ."
        title="Orchestra Simfonică „Muntenia”"
      />
      <div className="wrap band split top">
        <div className="prose">
          <h2>Ultimul concert anunțat</h2>
          <p>
            <a href="/evenimente/concert-de-craciun-2026">Concertul de Crăciun din 8 decembrie 2026</a>, la Cinematograful
            Independența, cu dirijorul Daniel Jinga.
          </p>
          <h2>Concertele unui an</h2>
          <p>Concertele și recitalurile din programul pe 2025:</p>
          <dl className="pairs">
            {SEASON.map(([m, c]) => (
              <div key={m}>
                <dt>{m}</dt>
                <dd>{c}</dd>
              </div>
            ))}
          </dl>
          <p>
            <Todo>stagiunea 2027 și componența orchestrei</Todo>
          </p>
          <h2>Spectacole la cerere</h2>
          <p>
            Orchestra poate fi invitată la evenimente, contra cost. Scrie la <a href={`mailto:${EMAIL}`}>{EMAIL}</a> sau sună
            la <a href={PHONE.href}>{PHONE.label}</a>.
          </p>
          <p>
            <Todo>tarifele</Todo>
          </p>
        </div>
        <Fig photo={main} eager>
          Instrumentiști ai orchestrei la recitalul „La vie en rose”, Muzeul de Istorie din Târgoviște, februarie 2022.
          Foto: revista Armonia nr. 11
        </Fig>
      </div>
    </>
  )
}
