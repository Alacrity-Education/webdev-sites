import React from 'react'
import { Bullets, Ext, PageHead, Todo } from '@/site/components/ui'
import { CENTRE_OFFICIAL, HELP, PHONE } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(HELP, 'Animal în dificultate', 'Ce faci dacă găsești un animal sălbatic rănit sau bolnav: pe cine suni și cum te porți până vine ajutorul.')

export default function Page() {
  return (
    <>
      <PageHead title="Ai găsit un animal sălbatic în dificultate?">
        <p className="lead">
          Nu te apropia de el înainte să vorbești cu un specialist. Chiar și animalele mici te pot răni.
        </p>
        <p className="actions">
          <a className="btn btn-big" href="tel:112">
            Sună la 112
          </a>
          <a className="btn btn-line btn-big" href={PHONE.href}>
            ACDB, {PHONE.label}
          </a>
        </p>
        <p>
          La 112 ești îndrumat către cea mai apropiată unitate specializată. Poți cere ajutorul și direct Centrului ACDB;
          persoana de contact este pe <Ext href={CENTRE_OFFICIAL}>pagina oficială a Centrului</Ext>.
        </p>
        <p>
          <Todo>un număr de urgență al Centrului. În 2017, ACDB anunța linia gratuită 0800 800 778; de confirmat dacă mai funcționează</Todo>
        </p>
      </PageHead>
      <section className="band">
        <div className="wrap split">
          <div>
            <h2>Semne că animalul este bolnav sau rănit</h2>
            <Bullets
              items={[
                'Are răni sau sângerează',
                'Respiră greu',
                'Își ține greu capul ridicat',
                'Stă greu în picioare sau nu poate sta deloc',
                'Dacă este pasăre, nu poate zbura bine',
                'Are convulsii sau merge în cerc',
              ]}
            />
            <h2 className="after">Ai fost mușcat?</h2>
            <p>Cere imediat asistență medicală.</p>
          </div>
          <div>
            <h2>Până vine ajutorul</h2>
            <p>Urmează acești pași doar dacă specialistul nu îți spune altceva.</p>
            <ol className="steps">
              <li>Pune-⁠ți mănuși. Animalele sălbatice pot transmite boli.</li>
              <li>
                Pregătește o cușcă de transport sau o cutie de carton. Fă găuri mici în cutie înainte să pui animalul
                înăuntru și căptușește fundul cu un prosop sau un ziar.
              </li>
              <li>Ține animalul în liniște și întuneric. Stresul îi poate înrăutăți starea.</li>
              <li>Du-⁠l la un medic veterinar sau la cel mai apropiat centru de reabilitare a faunei sălbatice.</li>
            </ol>
          </div>
        </div>
      </section>
    </>
  )
}
