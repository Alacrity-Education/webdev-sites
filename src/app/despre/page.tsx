import React from 'react'
import { getPhoto } from '@/site/content'
import { pageMeta } from '@/site/meta'
import { Docs, PageHead, Section } from '@/site/parts'
import { Pic } from '@/site/Pic'

export const metadata = pageMeta(
  '/despre',
  'Despre teatru',
  'Teatrul „Alexandru Davila” Pitești: instituție publică de cultură a Consiliului Județean Argeș, cu trei secții și două săli.',
)

export default async function Page() {
  const [full, stairs] = await Promise.all([getPhoto(8), getPhoto(5)])
  return (
    <>
      <PageHead title="Despre teatru">
        <p>„Teatrul este locul în care harul actorilor este cuprins în aplauzele spectatorilor.”</p>
      </PageHead>
      <Section>
        <div className="split">
          <div>
            <p>
              Înființat în anul 1948, Teatrul „Alexandru Davila” din Pitești este o instituție publică de cultură aflată în
              subordinea Consiliului Județean Argeș. Se află în centrul orașului.
            </p>
            <p>
              Poartă numele dramaturgului Alexandru Davila, fiul cel mare al doctorului Carol Davila și al Anicăi Racoviță,
              descendentă din familia Goleștilor. Ca director al Teatrului Național din București, Alexandru Davila a
              promovat piesele românești și dramaturgia clasică universală. Tot el a înființat „Compania dramatică Davila”,
              prima trupă de teatru privată din țară.
            </p>
            <p>
              Motto-{'\u2060'}ul teatrului este „Teatru de calitate pentru comunitate”.
            </p>
          </div>
          <div className="portal">
            <Pic photo={stairs} sizes="(min-width: 768px) 50vw, 100vw" />
          </div>
        </div>
      </Section>
      <Section title="Cele trei secții" tint>
        <div className="three">
          <div>
            <h3>
              <a href="/echipa#drama">Dramă „Liviu Ciulei”</a>
            </h3>
            <p>Personaje celebre din dramaturgia națională și universală.</p>
          </div>
          <div>
            <h3>
              <a href="/echipa#revista">Revistă „Constantin Zărnescu”</a>
            </h3>
            <p>Cântec, dans și bucurie, cu soliști, orchestră și balet proprii.</p>
          </div>
          <div>
            <h3>
              <a href="/echipa#aschiuta">Copii și Tineret „Așchiuță”</a>
            </h3>
            <p>Personajele din lumea copilăriei, pentru cei mici și cei mari.</p>
          </div>
        </div>
      </Section>
      <Section title="Anul 2025 în cifre">
        <dl className="numbers">
          <div>
            <dt>183</dt>
            <dd>de reprezentații ale spectacolelor din repertoriu</dd>
          </div>
          <div>
            <dt>15.934</dt>
            <dd>de spectatori plătitori în sală</dd>
          </div>
          <div>
            <dt>22</dt>
            <dd>de deplasări în județ și în țară</dd>
          </div>
        </dl>
        <Docs items={[['Sursa: Raportul de activitate pe anul 2025 (PDF)', '2026/11/Raport-de-activitate-2025.pdf']]} />
        <figure className="wide">
          <Pic photo={full} sizes="(min-width: 1180px) 1180px, 100vw" />
        </figure>
      </Section>
    </>
  )
}
