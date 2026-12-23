import type { Metadata } from 'next'

import { PHONE } from '@content/company'
import { photos } from '@content/photos'
import { Gap, Head, Offer, Picture, Tel } from '@/components/Bits'
import { services } from '@/site/menu'

export const metadata: Metadata = {
  title: 'Servicii',
  description: 'Expediții interne și internaționale de marfă, comisionar în vamă, depozitare, declarații Intrastat și curierat rapid în Slatina și județul Olt.',
}

export default function Services() {
  return (
    <>
      <Head title="Servicii" lead="Organizăm transportul mărfii, facem formalitățile vamale, depunem declarațiile Intrastat și livrăm prin curierat rapid.">
        <ul className="jump">
          {services.map((s) => <li key={s.href}><a href={s.href.replace('/servicii', '')}>{s.label}</a></li>)}
        </ul>
      </Head>

      <section id="expeditii" className="section wrap split">
        <div>
          <h2>Casă de expediții</h2>
          <Picture photo={photos.glass} />
        </div>
        <div>
          <p className="lead">Intermediem și organizăm expediții de marfă în trafic intern și internațional, cu camioane, vagoane și containere.</p>
          <p>Transportăm toate tipurile de mărfuri, inclusiv ADR (periculoase) și agabaritice, în țări din Uniunea Europeană și din afara ei. Lucrăm cu mijloace proprii sau cu terți și colaborăm cu alte case de expediții din România și din străinătate.</p>
          <ul>
            <li>organizăm transporturi în România și pe relații externe, la tarife competitive</li>
            <li>urmărim transportul pe parcurs, în timp real</li>
            <li>punem la dispoziție cu promptitudine mijlocul de transport potrivit</li>
            <li>vă ajutăm să organizați logistica, pentru costuri de transport cât mai reduse</li>
          </ul>
          <p>Transporturile se fac în baza convențiilor CMR și TIR, cu asigurare de marfă, după normele Uniunii Europene pentru transportul rutier.</p>
        </div>
      </section>

      <section id="vama" className="section band">
        <div className="wrap split">
          <div>
            <h2>Comisionar în vamă</h2>
            <Picture photo={photos.papers} />
          </div>
          <div>
            <p className="lead">Ne ocupăm de vămuire de la preluarea documentelor până la liberul de vamă.</p>
            <ul>
              <li>formalități pentru import, export și tranzit</li>
              <li>introducerea mărfurilor în antrepozit vamal</li>
              <li>garantarea și/sau plata drepturilor vamale</li>
              <li>consultanță și asistență în domeniul vamal</li>
              <li>reprezentare în vamă</li>
            </ul>
          </div>
        </div>
        <div className="wrap steps">
          <h3>Cei șapte pași</h3>
          <ol>
            <li>Preluăm documentele de la sediul dumneavoastră.</li>
            <li>Verificăm dacă există toate documentele necesare și dacă sunt corecte.</li>
            <li>Calculăm drepturile vamale și vă informăm.</li>
            <li>Procesăm declarația vamală în detaliu în sistemul informatic ECS, NCTS-⁠TIR.</li>
            <li>Depunem declarația la biroul vamal.</li>
            <li>Urmărim controlul documentelor și controlul fizic.</li>
            <li>Obținem liberul de vamă și vă predăm documentele.</li>
          </ol>
        </div>
        <div className="wrap halves">
          <div>
            <h3>Depozit necesar cu caracter temporar</h3>
            <ul>
              <li>primim și verificăm documentele și întocmim declarația sumară</li>
              <li>depunem declarația sumară la biroul vamal</li>
              <li>garantăm drepturile vamale pentru marfa aflată în depozit</li>
              <li>asigurăm mijloacele pentru introducerea, manipularea și scoaterea mărfii</li>
            </ul>
          </div>
          <div>
            <h3>Depozitarea mărfurilor</h3>
            <ul>
              <li>depozitare și antrepozitare în spații proprii</li>
              <li>manipulare și stocare cu mijloace mecanizate</li>
              <li>predarea mărfii din depozit</li>
              <li>organizarea și evidența stocurilor</li>
              <li>asistență de specialitate</li>
            </ul>
          </div>
          <div className="wide"><Gap>adresa și suprafața depozitelor.</Gap></div>
        </div>
      </section>

      <section id="intrastat" className="section wrap split">
        <div>
          <h2>Agent P.D.T. Intrastat</h2>
          <p>P.D.T. înseamnă „parte terță declarantă”: depunem declarația în locul firmei dumneavoastră.</p>
        </div>
        <div>
          <p className="lead">Depunem on-⁠line declarația Intrastat la Institutul Național de Statistică.</p>
          <ul>
            <li>colectăm documentele de la sediul dumneavoastră</li>
            <li>întocmim declarația și o depunem on-⁠line, în termen</li>
            <li>preluăm obligațiile legate de sistemul Intrastat, ca parte terță declarantă</li>
          </ul>
          <h3>Cine depune declarația</h3>
          <p>Intrastat colectează date statistice despre comerțul cu bunuri între țările Uniunii Europene. Declarația o completează operatorii economici ale căror schimburi cu alte state membre depășesc pragurile valorice stabilite pentru anul de referință. Achizițiile și vânzările se socotesc separat.</p>
          <p>Aflați pragurile pe <a href="http://www.intrastat.ro">intrastat.ro</a> sau întrebați-⁠ne la <Tel n={PHONE} />.</p>
        </div>
      </section>

      <section id="curierat" className="section band">
        <div className="wrap split">
          <div>
            <h2>Agent curierat rapid</h2>
            <Picture photo={photos.vest} />
          </div>
          <div>
            <p className="lead">Preluăm și distribuim documente și marfă în Slatina și în județul Olt, cu mijloace și personal propriu.</p>
            <p>Pentru restul țării și pentru străinătate colaborăm cu firme specializate.</p>
            <ul>
              <li>urmărirea pe internet a coletului sau a corespondenței</li>
              <li>informații despre modalități de expediere cu costuri reduse</li>
            </ul>
            <h3>Termene</h3>
            <p>Sunați la <Tel n={PHONE} /> ca să confirmați termenul pentru expediția dumneavoastră.</p>
            <ul>
              <li>preluarea comenzii în 15–30 de minute de la apel</li>
              <li>livrare la destinație în 24 de ore sau până la ora 10 dimineața</li>
            </ul>
            <Gap>tarifele și adresa paginii unde se urmăresc coletele.</Gap>
          </div>
        </div>
      </section>

      <Offer />
    </>
  )
}
