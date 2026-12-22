import React from 'react'
import { Bank } from '@/site/components/Bank'
import { Bullets, Ext, PageHead, Pic } from '@/site/components/ui'
import { photo } from '@/site/content'
import { ADDRESS, CARD, CARD_OTHER, CENTRE, CONTRACT, EMAIL, FORM230, PAGO, TEAMING } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/sustine',
  'Susține ACDB!',
  'Donează cu cardul, prin transfer sau lunar, redirecționează impozitul, donează hrană sau vino voluntar.',
  'ro',
  '/images/34-caprioara-960.webp',
)

const JUMP = [
  ['Card bancar', '#card'],
  ['Transfer bancar', '#transfer'],
  ['Donație lunară', '#lunar'],
  ['3,5% din impozitul pe venit', '#impozit-venit'],
  ['20% din impozitul pe profit', '#impozit-profit'],
  ['Donații materiale', '#materiale'],
  ['PAGO', '#pago'],
  ['Inițiative corporative', '#companii'],
  ['Voluntariat', '#voluntariat'],
]

export default async function Page() {
  return (
    <>
      <PageHead
        lead="Banii ajung la hrană, medicamente și tratamente pentru animalele din Centru și la munca de conservare a faunei sălbatice."
        title="Susține ACDB!"
      >
        <nav aria-label="Moduri de a ajuta">
          <ul className="jump">
            {JUMP.map(([l, h]) => (
              <li key={h}>
                <a href={h}>{l}</a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHead>

      <section className="band">
        <div className="wrap split">
          <div id="card">
            <h2>Card bancar</h2>
            <p>Alege suma. Plata se face pe pagina procesatorului NETOPIA.</p>
            <p className="actions">
              {CARD.map(([l, h]) => (
                <Ext className="btn" href={h} key={h}>
                  {l}
                </Ext>
              ))}
              <Ext className="btn btn-line" href={CARD_OTHER}>
                Altă sumă
              </Ext>
            </p>
          </div>
          <div id="transfer">
            <h2>Transfer bancar</h2>
            <Bank lang="ro" />
          </div>
        </div>
      </section>

      <section className="band tint" id="lunar">
        <div className="wrap split">
          <div>
            <h2>Donație lunară: 1 euro</h2>
            <p>
              Te înscrii o singură dată pe Teaming, cu o adresă de e-mail și un card. Donația de 1 euro se repetă în
              fiecare lună, fără comisioane, și primești un e-mail la fiecare retragere.
            </p>
            <p>Potrivit ACDB, 10 donatori asigură hrana animalelor pentru o zi, iar 100, medicamente și consumabile pentru o săptămână.</p>
            <p className="actions">
              <Ext className="btn" href={TEAMING}>
                Donează 1 euro pe lună
              </Ext>
            </p>
          </div>
          <Pic className="shot" photo={await photo(41)} />
        </div>
      </section>

      <section className="band">
        <div className="wrap split">
          <div id="impozit-venit">
            <h2>3,5% din impozitul pe venit</h2>
            <p>Nu te costă nimic: alegi ca o parte din impozitul tău să ajungă la ACDB.</p>
            <ol className="steps">
              <li>Deschide formularul online de mai jos.</li>
              <li>Completează toate câmpurile, cu majuscule.</li>
              <li>Apasă „Trimite”. De restul se ocupă ACDB.</li>
            </ol>
            <p>
              Termenul indicat de ACDB este 25 martie a fiecărui an. Datele completate nu sunt transmise altor entități.
            </p>
            <p className="actions">
              <Ext className="btn" href={FORM230}>
                Completează formularul 230
              </Ext>
            </p>
          </div>
          <div id="impozit-profit">
            <h2>20% din impozitul pe profit</h2>
            <p>
              Pentru firmele plătitoare de impozit pe profit. Procedura nu implică niciun cost: până la 20% din impozitul
              datorat poate merge către o organizație neguvernamentală.
            </p>
            <ol className="steps">
              <li>Descarcă contractul de sponsorizare.</li>
              <li>Semnează-⁠l până la 31 decembrie, ca suma să fie înregistrată pe anul care se încheie.</li>
              <li>Trimite-⁠l la ACDB, {ADDRESS}.</li>
            </ol>
            <p className="actions">
              <Ext className="btn" href={CONTRACT}>
                Contract de sponsorizare (docx)
              </Ext>
            </p>
          </div>
        </div>
      </section>

      <section className="band tint">
        <div className="wrap split">
          <div id="materiale">
            <h2>Donații materiale</h2>
            <p>Centrul are nevoie mereu de hrană pentru pacienții săi:</p>
            <Bullets items={['Cereale', 'Granule concentrate', 'Fructe', 'Lucernă sau fân']} />
            <p>
              Scrie-⁠ne la <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. O echipă ACDB asigură transportul.
            </p>
            <p className="more">
              <a href={`${CENTRE}#doneaza-hrana`}>Unde sunt cutiile pentru cereale</a>
            </p>
          </div>
          <Pic className="shot" photo={await photo(42)} />
        </div>
      </section>

      <section className="band">
        <div className="wrap split">
          <div id="pago">
            <h2>Donează cu PAGO</h2>
            <p>
              Campania strânge bani pentru hrană, medicamente, servicii veterinare și de imagistică, analize,
              consumabile, cuști de transport și un concentrator de oxigen.
            </p>
            <p className="actions">
              <Ext className="btn" href={PAGO}>
                Donează cu PAGO
              </Ext>
            </p>
          </div>
          <div id="companii">
            <h2>Inițiative corporative</h2>
            <p>
              Faceți team building la <a href={CENTRE}>Centrul pentru Reabilitarea Faunei Sălbatice</a>: veniți cu o idee
              nouă sau vă implicați în activitățile noastre de zi cu zi.
            </p>
            <p className="more">
              <a href={`mailto:${EMAIL}`}>Scrieți-⁠ne la {EMAIL}</a>
            </p>
          </div>
        </div>
      </section>

      <section className="band tint" id="voluntariat">
        <div className="wrap split">
          <div>
            <h2>Voluntariat</h2>
            <p>
              Lucrăm cu voluntari din țară și din străinătate interesați de conservarea naturii, de studiul
              biodiversității, de munca în teren sau de comunicare.
            </p>
            <ol className="steps">
              <li>
                Trimite o scrisoare de intenție și CV-⁠ul la <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
              </li>
              <li>Analizăm aplicația. Dacă ți se potrivește, te chemăm la un interviu.</li>
            </ol>
          </div>
          <Pic className="shot" photo={await photo(26)} sizes="(min-width: 900px) 36rem, 100vw" />
        </div>
      </section>
    </>
  )
}
