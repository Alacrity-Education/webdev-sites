import { Ext, PageHead, Todo } from '@/site/components/ui'
import { LIB } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/programul-anual',
  'Programul anual',
  'Festivaluri, concursuri, târguri și concerte organizate de Centrul Județean de Cultură Dâmbovița, lună de lună.',
)

/** Programul minimal de acțiuni culturale 2025. M: concerts of the Muntenia orchestra. */
const YEAR: [string, string[]][] = [
  ['Ianuarie', ['Concert de Ziua Culturii Naționale (Orchestra „Muntenia”)']],
  ['Februarie', ['Concert de Ziua Îndrăgostiților (Orchestra „Muntenia”)']],
  [
    'Martie',
    [
      'Concursul Național de Interpretare „W. A. Mozart”',
      'De Mărțișor',
      'Concert extraordinar de Mărțișor (Orchestra „Muntenia”)',
    ],
  ],
  [
    'Aprilie',
    [
      'Festivalul „Art 4 You”',
      'Vinerea Floriilor',
      'Școala Altfel / Școala Verde',
      'Concert de Paști (Orchestra „Muntenia”)',
    ],
  ],
  [
    'Mai',
    [
      '„Dâmbovița în Europa”, de Ziua Europei',
      'Concursul Național de Poezie „Constantin Virgil Bănescu”',
      'Festivalul-concurs „Primăvara Albastră”, la Pucioasa',
      'Simpozionul „100 de ani de la înființarea Patriarhiei Române”, cu Facultatea de Teologie Ortodoxă și Științele Educației',
      'Primăvara Clasică Europeană (Orchestra „Muntenia”)',
    ],
  ],
  ['Mai–iunie', ['Zilele Județului Dâmbovița, cu Târgul Meșterilor Populari']],
  ['Iunie', ['Recital de Zilele Județului (Orchestra „Muntenia”)']],
  ['Iulie', ['Festivalul de teatru „Mimesis Fest”', 'Tabăra de creație „O vară de poveste”']],
  ['August', ['Sărbătorirea Sfântului Ierarh Nifon', 'Festivalul-concurs „Belcanto”']],
  [
    'Septembrie',
    [
      'Colocviul „Latinitate – Romanitate – Românitate”',
      'Festivalul-concurs național „Ion Dolănescu”',
      'Târgul Meșterilor Populari',
      'Concert „Belcanto” (Orchestra „Muntenia”)',
    ],
  ],
  [
    'Octombrie',
    [
      'Spectacolul „In Memoriam Laura Stoica”',
      'Festivalul Național de Romanțe „Crizantema de Aur”',
      'Festivalul de cântec popular „Rodica Bujor”',
      'Tabăra de creație „Toamna la Chindie”',
      'Recital „Armonii de toamnă” (Orchestra „Muntenia”)',
    ],
  ],
  [
    'Noiembrie',
    [
      'Concursul Național de Literatură „Moștenirea Văcăreștilor”',
      'Festivalul-concurs național „Ileana Sărăroiu”',
      'Concert de Ziua Națională a României (Orchestra „Muntenia”)',
    ],
  ],
  [
    'Decembrie',
    [
      'Spectacolul „Noi suntem români”',
      'Alaiul Colindelor',
      'Concert extraordinar de Colinde',
      'Festivalul colindelor, la Moroeni',
      'Serbarea de Crăciun a Școlii Populare de Arte',
      'Concert extraordinar de Crăciun (Orchestra „Muntenia”)',
      'Apariția revistei Armonia',
    ],
  ],
]

export default function Year() {
  return (
    <>
      <PageHead
        lead="Ce a prevăzut centrul pentru 2025, lună de lună. Este ultimul program publicat integral."
        title="Programul anual"
      />
      <div className="wrap band docs">
        <section>
          <p className="notice">
            Programul arată lunile planificate, nu date sigure. Programul pe 2026 a fost aprobat
            prin Hotărârea Consiliului Județean nr. 120 din 30 aprilie 2026.{' '}
            <Todo>programul minimal pe 2026 și cel pe 2027</Todo>
          </p>
          <dl className="pairs" style={{ marginTop: '2rem' }}>
            {YEAR.map(([month, items]) => (
              <div key={month}>
                <dt>{month}</dt>
                <dd>
                  <ul>
                    {items.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
          <p style={{ marginTop: '1.5rem' }}>
            Pe tot parcursul anului: concertele Orchestrei Populare „Chindia”, proiectul educațional
            „Satul dâmbovițean. Tradiții și obiceiuri populare”, cercetarea „Cântecul popular din
            Țara Dâmboviței” și seminariile pentru directorii și referenții culturali din județ.
          </p>
          <p>
            <Ext href={`${LIB}/HOTARARE-PROGRAM-MINIMAL-mazbfjod.pdf`}>
              Programul minimal 2025, documentul oficial
            </Ext>
          </p>
        </section>
      </div>
    </>
  )
}
