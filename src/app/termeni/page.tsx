import type { Metadata } from 'next'

import { official } from '@content/company'
import { PageHead, Phones, Source } from '@/components/Bits'

export const metadata: Metadata = { title: 'Termeni și condiții', description: 'Rezumatul condițiilor de transport publicate de Obadă Trans: bilete, bagaje, copii, animale, întârzieri.' }

export default function Page() {
  return (
    <>
      <PageHead title="Termeni și condiții" lead="Pe scurt, condițiile generale de transport publicate de SC OBADĂ TRANS SRL." />
      <div className="wrap section two">
        <section>
          <h2>Bilete</h2>
          <ul>
            <li>Biletul este personal și nu se transmite altei persoane.</li>
            <li>Fără ștampila agenției sau fără data emiterii, biletul nu este valabil.</li>
            <li>Biletele pierdute, distruse sau furate nu se înlocuiesc.</li>
            <li>Rezervarea este acceptată numai după plata integrală a călătoriei.</li>
            <li>Veniți la îmbarcare cu cel puțin 20 de minute înainte. Cine vine mai târziu își poate pierde rezervarea.</li>
          </ul>
          <p><a href="/rezervari">Schimbarea și returnarea biletelor</a></p>
        </section>
        <section>
          <h2>Bagaje</h2>
          <ul>
            <li>În prețul biletului intră 10 kg de bagaj de mână și 20 kg de bagaj la cală.</li>
            <li>Un bagaj de cală în plus costă 10 lei și este luat numai dacă este loc.</li>
            <li>Bagajele se etichetează cu numele călătorului.</li>
            <li>Reclamațiile pentru bagaje se fac imediat după sosire.</li>
            <li>Pentru bagajele din cală, compania răspunde în limita a 200 de euro, numai dacă paguba vine din neglijența intenționată a echipajului, dovedită de călător. Banii, bijuteriile și aparatele foto, video sau computerele nu sunt acoperite.</li>
          </ul>
        </section>
        <section>
          <h2>Copii și animale</h2>
          <ul>
            <li>Copiii sub 14 ani călătoresc însoțiți de un adult. Condițiile amintesc și acordul notarial al părintelui sau al tutorelui; întrebați înainte dacă un copil călătorește fără părinți.</li>
            <li>Animalele nu sunt acceptate, cu excepția câinilor însoțitori pentru persoanele nevăzătoare. Anunțați la rezervare.</li>
          </ul>
        </section>
        <section>
          <h2>În timpul călătoriei</h2>
          <ul>
            <li>Fumatul și băuturile alcoolice sunt interzise în autocar.</li>
            <li>La opriri, reveniți în autocar la ora anunțată; autocarul pleacă fără călătorii care lipsesc.</li>
            <li>Compania nu răspunde pentru întârzieri și poate anula o cursă din cauza vremii, a unei defecțiuni sau a altor împrejurări enumerate în condiții.</li>
            <li>Tarifele și orarele se pot modifica.</li>
          </ul>
        </section>
      </div>
      <div className="band">
        <div className="wrap section prose">
          <h2>Textul complet</h2>
          <p>Acesta este un rezumat. Condițiile întregi și politica de confidențialitate se află pe <a href={official.terms}>site-ul oficial</a>. Textul nu are dată, așa că verificați la <Phones /> ce este important pentru dumneavoastră.</p>
          <Source url={official.terms} />
        </div>
      </div>
    </>
  )
}
