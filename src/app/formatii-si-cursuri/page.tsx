import { PageHead, Ext, Todo } from '@/site/components/ui'
import { OFFICIAL, PHONE } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/formatii-si-cursuri',
  'Formații și cursuri',
  'Dans popular, dans modern gratuit, teatru și muzică și dansuri romani la Centrul Cultural „Drăgan Muntean” Deva: vârste, program, înscriere.',
)

const E = `${OFFICIAL}/evenimente`
type Group = { name: string; text: string; facts: [string, React.ReactNode][]; source?: string }
const GROUPS: Group[] = [
  {
    name: 'Ansamblul Folcloric „Silvana”',
    text: 'Înveți dansuri populare românești, cunoști portul tradițional și urci pe scenă în spectacole, festivaluri și turnee. Ansamblul a participat la festivaluri din Italia, Egipt, Grecia, Franța, Belgia, Republica Moldova, Albania, Polonia și Cehia.',
    facts: [
      ['Program', 'Marți, miercuri și joi, 16:00–18:00'],
      ['Înscrieri', 'Începând cu 15 septembrie 2026'],
      ['Coordonator', 'Andrei Gabor, instructor coregraf'],
    ],
    source: `${E}/ansamblul-folcloric-silvana-isi-deschide-portile-pentru-o-noua-generatie-de-dansatori/`,
  },
  {
    name: 'Cercul de Dans Modern',
    text: 'Cursuri gratuite, pe tot parcursul anului școlar, cu excepția vacanțelor.',
    facts: [
      ['Pentru cine', 'Elevi din clasele I–VIII'],
      ['Program', 'Luni și miercuri, 15:00–16:00'],
      ['Loc', 'Sala de balet, etajul II'],
      ['Înscrieri', 'Preselecția pentru acest an școlar a avut loc pe 19 octombrie 2026'],
      ['Acte', 'Cererea părintelui, copia certificatului de naștere și adeverință medicală cu mențiunea „Apt pentru efort fizic”'],
      ['Coordonator', 'Viorica Iacob, instructor'],
    ],
    source: `${E}/primaria-municipiului-deva-si-centrul-cultural-dragan-muntean-ofera-gratuit-cursuri-de-dans-modern-pentru-copii/`,
  },
  {
    name: 'Trupa de teatru „ProScenium”',
    text: 'Tinerii de la cursul „Teatru, ca disciplină de viață” pregătesc în fiecare an o premieră de Ziua Mondială a Teatrului. În 2026 au jucat „Văzătorul”, după volumul „Țara lui Gufi” de Matei Vișniec.',
    facts: [
      ['Program', <Todo key="t">zilele, orele și vârstele</Todo>],
      ['Coordonator', 'Mihai Lungeanu, regizor'],
    ],
    source: `${E}/ziua-mondiala-a-teatrului-celebrata-de-trupa-proscenium-a-centrului-cultural-dragan-muntean-deva/`,
  },
  {
    name: 'Trupa de muzică și dansuri romani',
    text: 'Trupă nouă, pentru copiii care vor să cunoască și să ducă mai departe tradițiile romani. Nu cere experiență, iar cursurile sunt gratuite.',
    facts: [
      ['Pentru cine', 'Copii de 7–12 ani'],
      ['Înscrieri', 'Preselecția a avut loc pe 18 noiembrie 2026'],
      ['Program', <Todo key="t">zilele și orele cursurilor</Todo>],
    ],
    source: `${E}/preselectie-de-dansuri-si-muzica-romani/`,
  },
  {
    name: 'Grupul folcloric „Florile dorului” și cercul de dans popular',
    text: 'Fac parte dintre formațiile cu tradiție ale Centrului Cultural.',
    facts: [['Program', <Todo key="t">prezentare, program și înscriere</Todo>]],
  },
]

export default function Groups() {
  return (
    <>
      <PageHead
        lead="Dans, teatru și muzică pentru copii și tineri, la Centrul Cultural."
        title="Formații și cursuri"
      >
        <p>
          Întrebări despre locuri libere și înscriere: <a href={PHONE.href}>{PHONE.label}</a>
        </p>
      </PageHead>
      <div className="wrap band groups">
        {GROUPS.map((g) => (
          <section key={g.name}>
            <div>
              <h2>{g.name}</h2>
              <p>{g.text}</p>
              {g.source && (
                <p>
                  <Ext href={g.source}>Anunțul oficial</Ext>
                </p>
              )}
            </div>
            <dl className="facts">
              {g.facts.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
    </>
  )
}
