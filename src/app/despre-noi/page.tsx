import type { Metadata } from 'next'

import { LEGAL, PHONE, REGISTER } from '@content/company'
import { photos } from '@content/photos'
import { Gap, Head, Offer, Picture, Tel } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Despre noi',
  description: 'Nordik Group Slatina: societate cu capital 100% privat românesc, înființată în 2001, cu servicii de casă de expediții.',
}

export default function About() {
  return (
    <>
      <Head title="Despre noi" lead="Nordik Group Slatina este o societate cu capital 100% privat românesc, înființată în anul 2001 de personal cu experiență în domeniu." />

      <section className="section wrap split" aria-labelledby="facem">
        <Picture photo={photos.oval} />
        <div>
          <h2 id="facem">Ce facem</h2>
          <p>Oferim serviciile unei case de expediții: comisionar în vamă, transport intern și internațional de mărfuri, curierat rapid și depunerea on-⁠line a declarațiilor Intrastat la Institutul Național de Statistică.</p>
          <p>Comisionarul în vamă Nordik Group este autorizat și dispune de personalul și logistica necesare pentru toate tipurile de operațiuni vamale.</p>
          <p>Transportul și curieratul se fac rutier, feroviar și multimodal, cu mijloace proprii sau cu terți. Colaborăm cu firme specializate din domeniu.</p>
          <p><a href="/servicii">Vedeți serviciile pe larg</a></p>
        </div>
      </section>

      <section className="section band" aria-labelledby="lucram">
        <div className="wrap split">
          <div>
            <h2 id="lucram">Cum lucrăm</h2>
            <p>Avem un compartiment cu personal cu experiență pentru fiecare activitate. El vă oferă consultanță vamală și de specialitate.</p>
            <p>Obiectivul nostru este să prestăm toate serviciile la un nivel înalt de calitate, operativ și cu seriozitate.</p>
          </div>
          <Picture photo={photos.desk} />
        </div>
      </section>

      <section className="section wrap split" aria-labelledby="firma">
        <div>
          <h2 id="firma">Date despre firmă</h2>
          <dl className="facts">
            <div><dt>Denumire</dt><dd>{LEGAL}</dd></div>
            <div><dt>Registrul Comerțului</dt><dd>{REGISTER}</dd></div>
            <div><dt>Înființată</dt><dd>2001</dd></div>
          </dl>
        </div>
        <div>
          <h2>Certificări</h2>
          <img className="cert" src="https://nordikgroup.ro/images/certificat.png" width={160} height={40} alt="Siglele AEO, IQNet și SRAC ISO 9001" loading="lazy" />
          <p>Cereți certificatele în vigoare la <Tel n={PHONE} />.</p>
          <Gap>numărul și valabilitatea autorizației de comisionar în vamă, numerele și valabilitatea certificatelor, codul fiscal (CUI).</Gap>
        </div>
      </section>

      <div className="band"><Offer /></div>
    </>
  )
}
