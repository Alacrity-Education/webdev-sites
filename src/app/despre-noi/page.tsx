import type { Metadata } from 'next'

import { Gap, Head, Source } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Despre noi',
  description: 'Trans Expres Prompt: societate cu capital integral românesc, cu sediul în București, specializată din 2009 în transportul rutier intern de mărfuri.',
}

export default function About() {
  return (
    <>
      <Head
        title="Despre noi"
        lead="Suntem o societate cu capital integral românesc, specializată în transportul rutier intern de mărfuri."
      />

      <section className="wrap section split">
        <h2>Compania</h2>
        <div className="prose">
          <p>Avem sediul în București și activăm pe piața din România din 2009, ca răspuns la cerințele pieței de transport rutier de marfă.</p>
          <p>
            Serviciile noastre se caracterizează prin prețuri competitive, calitate ridicată a transporturilor, siguranță, rapiditate
            și informații prompte despre poziția camioanelor.
          </p>
          <p>Soluțiile pe care le oferim țin cont de calitatea transportului, de timp, de nevoile clientului și de costuri.</p>
          <p><a href="/servicii">Serviciile noastre și parcul auto</a></p>
          <Source page="despre-noi.html" />
        </div>
      </section>

      <section className="tint" id="valori">
        <div className="wrap section split">
          <h2>Valorile în care credem</h2>
          <div className="prose">
            <h3 id="promptitudine">Promptitudine</h3>
            <p>
              Din experiență știm cât de important este ca transportul dumneavoastră să ajungă la timp, fără probleme și în cele mai
              sigure condiții. Suntem corecți și punctuali în stabilirea timpului necesar pentru a transporta marfa.
            </p>
            <h3 id="siguranta">Siguranță</h3>
            <p>
              Fiecare autovehicul din flota noastră are sistem de localizare prin satelit. Știm exact unde se află fiecare vehicul,
              24 de ore din 24, astfel încât bunurile să ajungă în siguranță, la locul și la momentul potrivit.
            </p>
            <p>Transportul se execută în baza convențiilor internaționale CMR. Marfa este asigurată.</p>
            <Gap>Numele asiguratorului și limita de despăgubire nu sunt publicate pe site-ul oficial.</Gap>
            <h3 id="suport">Suport profesionist</h3>
            <p>
              Suntem aici pentru a vă oferi soluții de transport în București și în țară. Ne bazăm pe experiența noastră
              în transportul de marfă și pe atenția acordată cerințelor dumneavoastră.
            </p>
            <Source page="valorile-in-care-credem.html" />
          </div>
        </div>
      </section>
    </>
  )
}
