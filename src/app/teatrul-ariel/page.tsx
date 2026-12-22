import { EventList } from '@/site/components/Events'
import { Ext, Figure, PageHead, Todo } from '@/site/components/ui'
import { cards, photo } from '@/site/content'
import { CHECKED, PHONE_CINEMA, TICKETS } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/teatrul-ariel',
  'Teatrul Ariel',
  'Teatrul Ariel din Râmnicu Vâlcea: spectacole la Cinema Geo Saizescu și în Sala Studio din Parcul Zăvoi, bilete și contact.',
)

export default async function Ariel() {
  const show = await photo(6)
  const all = (await cards()).filter((e) => e.by.includes('Teatrul Ariel'))
  return (
    <>
      <PageHead
        lead="Spectacole de teatru pentru copii și adulți, pe două scene din oraș."
        logo={{ src: '/teatrul-ariel.svg', width: 206, height: 312 }}
        title="Teatrul Ariel"
      >
        <p className="actions">
          <Ext className="btn" href={TICKETS.ariel}>
            Bilete online
          </Ext>
          <a className="btn btn-line" href="/unde-ne-gasesti">
            Unde ne găsești
          </a>
        </p>
      </PageHead>
      <section className="band">
        <div className="wrap">
          <h2>Spectacolele care urmează</h2>
          <EventList
            checked={CHECKED}
            empty={
              <>
                <Todo>spectacolele din ianuarie 2027</Todo> Întreabă la{' '}
                <a href={PHONE_CINEMA.href}>{PHONE_CINEMA.label}</a> sau vezi{' '}
                <Ext href={TICKETS.ariel}>biletele puse în vânzare</Ext>.
              </>
            }
            events={all}
            show="next"
          />
          <h2 className="again">Din program, decembrie 2026</h2>
          <EventList
            checked={CHECKED}
            empty="Încă niciun spectacol trecut."
            events={all}
            limit={4}
            show="past"
          />
          <p className="more">
            <a href="/program">Tot programul Centrului Cultural</a>
          </p>
        </div>
      </section>
      <section className="band tint">
        <div className="wrap split">
          <Figure photo={show} sizes="(min-width: 900px) 560px, 92vw" />
          <div className="prose">
            <h2>Despre teatru</h2>
            <p>
              Teatrul Ariel este, din 2026, o structură a{' '}
              <a href="/centrul-cultural">Centrului Cultural Municipal</a>. Montează texte românești
              și universale, clasice și contemporane, pentru toate vârstele, și joacă împreună cu
              orchestra și Corul Euphonia. Regizor artistic este Vlad Popescu.
            </p>
            <p>Stagiunea permanentă ține zece luni, urmată de o lună de stagiune estivală.</p>
            <p>
              <Todo>
                istoricul teatrului, trupa de actori, repertoriul și fotografii din spectacole
              </Todo>
            </p>
          </div>
        </div>
      </section>
      <section className="band">
        <div className="wrap split top">
          <div className="prose">
            <h2>Unde se joacă</h2>
            <dl className="facts">
              <dt>La cinema</dt>
              <dd>Cinema Geo Saizescu, Bd. Tineretului nr. 2A, 174 de locuri</dd>
              <dt>Sala Studio</dt>
              <dd>Str. Știrbei Vodă nr. 11, în Parcul Zăvoi, 48 de locuri</dd>
            </dl>
            <p>
              <a href="/unde-ne-gasesti">Hărți și telefoane</a>
            </p>
          </div>
          <div className="prose">
            <h2>Bilete</h2>
            <p>
              Le găsești la casieria Cinema Geo Saizescu,{' '}
              <a href={PHONE_CINEMA.href}>{PHONE_CINEMA.label}</a>, sau pe{' '}
              <Ext href={TICKETS.ariel}>bilete.ro</Ext>.
            </p>
            <p>
              <Todo>prețurile biletelor la teatru</Todo>
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
