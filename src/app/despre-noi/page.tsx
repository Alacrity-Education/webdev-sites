import type { Metadata } from 'next'

import { CUI, LEGAL, OFFICIAL, REG, SEAT } from '@content/company'
import { Ext, Head, Source } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Despre noi',
  description: 'Transilvania Post, firmă de curierat înființată la început de 2009, cu aria de activitate în Transilvania. Evenimente și date de identificare.',
}

const events = [
  { year: '2016', name: 'Cupa Transilvania Post 2016', href: OFFICIAL + 'pagini/clip2016.html', what: 'Film' },
  { year: '2015', name: 'Cupa Transilvania Post 2015', href: 'https://www.youtube.com/watch?v=_hlnMfOjM38', what: 'Film pe YouTube' },
  { year: '2013', name: 'Cupa Transilvania Post 2013', href: OFFICIAL + 'pagini/clip2013.html', what: 'Film' },
]

export default function Page() {
  return (
    <>
      <Head title="Despre noi" lead="Transilvania Post a fost înființată la început de 2009." />
      <section className="wrap section two">
        <div className="prose">
          <p>Compania a apărut ca urmare a conștientizării nevoii de specializare a serviciilor de curierat pe piața românească.</p>
          <p>
            Din postura de client, împreună cu o echipă formată din profesioniști dedicați și experimentați, am analizat prin
            comparație oferta pieței și nevoile clienților și am ales regiunea Transilvania drept arie de activitate.
          </p>
          <p>
            Transilvania Post garantează seriozitate și rapiditate, livrare în cel mai scurt timp și program prelungit de
            preluare a comenzilor. Oferim clienților noștri un sistem electronic de urmărire a coletelor și servicii
            personalizate în funcție de nevoile fiecăruia.
          </p>
          <p>
            O companie precum Transilvania Post este necesară deoarece se concentrează pe un anumit segment de piață,
            oferindu-i încredere și profesionalism.
          </p>
          <Source page="pagini/despre.html">Textul companiei.</Source>
        </div>
        <div className="prose">
          <h2>Date de identificare</h2>
          <dl className="lines">
            <div><dt>Denumire</dt><dd>{LEGAL}</dd></div>
            <div><dt>CUI</dt><dd>{CUI}</dd></div>
            <div><dt>Nr. registru</dt><dd>{REG}</dd></div>
            <div><dt>Sediu social</dt><dd>{SEAT}</dd></div>
            <div><dt>Punct de lucru</dt><dd>Str. Calea Baciului nr. 1-3, Cluj-Napoca</dd></div>
          </dl>
          <Source page="pagini/gdpr.html" />
        </div>
      </section>
      <section className="tint">
        <div className="wrap section">
          <h2>Evenimente</h2>
          <ul className="grid">
            {events.map((e) => <li key={e.year}><h3><Ext href={e.href}>{e.name}</Ext></h3><p>{e.what}</p></li>)}
          </ul>
          <Source page="pagini/acoperire.html" />
        </div>
      </section>
    </>
  )
}
