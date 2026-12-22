import { Ext, Fig, PageHead, Pic, Todo } from '@/site/components/ui'
import { photo } from '@/site/content'
import { ARMONIA_2022, OFFICIAL, PHONE } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/mostenirea-vacarestilor',
  'Concursul Național de Literatură „Moștenirea Văcăreștilor”',
  'Laureații ediției a LVIII-a, 5–6 noiembrie 2026: poezie, proză, teatru și eseu.',
)

/** As on the official poster: prize, name, place. */
const WINNERS: [section: string, rows: [string, string, string][]][] = [
  [
    'Poezie',
    [
      ['Premiul Național', 'Dănilă Emanuela Nicoleta', 'Verești, Suceava'],
      ['Premiul al II-lea', 'Iancu Mălina Rianna', 'Timișoara, Timiș'],
      ['Premiul al III-lea', 'Casian David Mihai', 'Niculițel, Tulcea'],
      ['Mențiune', 'Magher Costin Ionuț', 'București'],
    ],
  ],
  [
    'Poezie, premii speciale',
    [
      ['SST', 'Pătrăucean Constantin Andrei', 'Brodina, Suceava'],
      ['Editura Bibliotheca', 'Iancu Teodora', 'Cluj-Napoca, Cluj'],
      ['UZPR – Db.', 'Stoian Roxana Cristina', 'Pogonești, Vaslui'],
      ['Revista Litere', 'Popa Tudor Andrei', 'Vaslui, Vaslui'],
      ['Revista Impact', 'Licu Roxana', 'București'],
      ['Revista Climate Literare', 'Popescu Smaranda', 'Iași, Iași'],
      ['Revista Eroica', 'Calancia Raluca Cosmina', 'Suceava, Suceava'],
      ['Revista Orizontul Speranței', 'Tacliciu Antonia', 'București'],
    ],
  ],
  [
    'Proză',
    [
      ['Premiul Național', 'Ghilea Maria Iosana', 'Sântana, Arad'],
      ['Premiul al II-lea', 'David-Goicea Andreea-Denisa', 'Ploiești, Prahova'],
      ['Premiul al III-lea', 'Stoica Sara Alexandra', 'Găești, Dâmbovița'],
      ['Mențiune', 'Stoian Roxana Cristina', 'Pogonești, Vaslui'],
    ],
  ],
  [
    'Teatru',
    [
      ['Premiul Național', 'Licu Roxana', 'București'],
      ['Premiul al II-lea', 'Roșu Ilinca Ioana', 'București'],
      ['Premiul al III-lea', 'Mateescu Ștefan Gabriel', 'Titu, Dâmbovița'],
      ['Mențiune', 'Șerban Mara', 'Suceava, Suceava'],
    ],
  ],
  [
    'Eseu',
    [
      ['Premiul Național', 'Iancu Mălina Rianna', 'Timișoara, Timiș'],
      ['Premiul al II-lea', 'Ghilea Maria Iosana', 'Sântana, Arad'],
      ['Premiul al III-lea', 'Stancu Maria Andreea', 'Baciu, Cluj'],
      ['Mențiune', 'Ion Maria Patricia', 'Petrești, Dâmbovița'],
    ],
  ],
]

export default async function Contest() {
  const [poster, jury] = await Promise.all([21, 10].map(photo))
  return (
    <>
      <PageHead
        lead="Ediția a LVIII-a, 5–6 noiembrie 2026. Laureații la poezie, proză, teatru și eseu."
        title="Concursul Național de Literatură „Moștenirea Văcăreștilor”"
      />
      <div className="wrap band with-side">
        <div className="docs">
          <section>
            <h2>Cum participi</h2>
            <p>
              <Todo>regulamentul ediției a LIX-a, cu termenul și adresa la care se trimit lucrările</Todo>
            </p>
            <p style={{ marginTop: '1rem' }}>
              La ediția din 2022, concurenții au ales una dintre cele patru secțiuni: poezie, proză, teatru sau eseu.
              Lucrările s-au primit până la 30 octombrie. Condițiile se pot schimba de la un an la altul: întreabă la{' '}
              <a href={PHONE.href}>{PHONE.label}</a>.
            </p>
          </section>
          <section id="laureati">
            <h2>Laureații din 2026</h2>
            <p className="notice">
              Trofeul concursului: <strong>Tănase Maria</strong>, Tulcea
            </p>
            {WINNERS.map(([section, rows]) => (
              <div key={section}>
                <h3 className="sub">{section}</h3>
                <dl className="pairs" style={{ marginTop: '0.75rem' }}>
                  {rows.map(([prize, name, place]) => (
                    <div key={prize}>
                      <dt>{prize}</dt>
                      <dd>
                        {name}, <span className="place">{place}</span>
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
            <p className="note" style={{ marginTop: '1.25rem' }}>
              Numele sunt scrise ca pe afișul oficial. SST: Societatea Scriitorilor Târgovișteni. UZPR: Uniunea
              Ziariștilor Profesioniști din România.
            </p>
          </section>
          <section>
            <h2>Despre concurs</h2>
            <p>
              Concursul se ține la Târgoviște din 1969. A fost inițiat de George Coandă, Victor Petrescu, Constantin
              Manolescu, Ion Gavrilă și Vasile Chiriuc.
            </p>
            <p className="note">
              Sursa:{' '}
              <Ext href={ARMONIA_2022}>revista Armonia nr. 11/2022, paginile 54–55</Ext>
            </p>
          </section>
        </div>
        <aside className="prose">
          <Pic className="shot" photo={poster!} />
          <p>
            <Ext href={`${OFFICIAL}/`}>Afișul pe site-ul oficial</Ext>
          </p>
          <Fig photo={jury!}>Membri ai juriului, noiembrie 2022. Foto: revista Armonia nr. 11</Fig>
        </aside>
      </div>
    </>
  )
}
