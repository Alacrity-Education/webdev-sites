import type { Metadata } from 'next'
import type { ReactNode } from 'react'

import { DISPATCH, docs } from '@content/company'
import { Ext, Head, Mail, Source, Tel } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Condiții de expediere',
  description: 'Pe scurt din condițiile generale Transilvania Post: ambalare, dimensiuni și greutate, ramburs, valoare declarată, livrare, retur și reclamații.',
}

const Row = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="rule"><h2>{title}</h2><div className="prose">{children}</div></section>
)

export default function Page() {
  return (
    <>
      <Head title="Condiții de expediere" lead="Pe scurt, din condițiile generale aplicabile din 30 octombrie 2024. Textul complet este cel care contează.">
        <p className="buttons"><Ext className="btn" href={docs.terms}>Condițiile generale (PDF)</Ext></p>
      </Head>
      <div className="wrap section">
        <Row title="Ambalare">
          <ul>
            <li>Ambalajul exterior trebuie să fie opac și potrivit cu greutatea, forma și natura conținutului. Ambalarea este responsabilitatea expeditorului.</li>
            <li>Scrieți numele complet al destinatarului, telefonul și adresa completă de livrare. La ramburs, scrieți și datele expeditorului.</li>
            <li>Pentru obiecte fragile puneți material care atenuează șocul și scrieți „Fragil” pe exterior.</li>
          </ul>
        </Row>
        <Row title="Dimensiuni și greutate">
          <dl className="lines">
            <div><dt>Plicuri</dt><dd>cel mult 210 × 297 mm (A4)</dd></div>
            <div><dt>Colete</dt><dd>cel mult 50 × 70 × 120 cm</dd></div>
            <div><dt>Greutate</dt><dd>cel mult 31,5 kg</dd></div>
          </dl>
          <p>Pagina de tarife are un preț și pentru colete mai lungi de 2 m. Dacă depășiți limitele de mai sus, sunați înainte la <Tel />.</p>
        </Row>
        <Row title="Ce nu se poate trimite">
          <p>Bunuri al căror transport este interzis de lege, de exemplu substanțe explozive, toxice, inflamabile sau psihotrope, droguri, arme ori părți ale lor, muniții.</p>
        </Row>
        <Row title="Plată">
          <p>Prin mijloace electronice sau în numerar, la comandă ori la depunerea trimiterii. Alte termene se stabilesc prin contract scris.</p>
        </Row>
        <Row title="Termene de livrare">
          <dl className="lines">
            <div><dt>Express</dt><dd>12 ore în aceeași localitate; 24 de ore între reședințele de județ și în interiorul județului; 36 de ore între oricare alte două localități</dd></div>
            <div><dt>Contra ramburs, Confirmare de primire</dt><dd>1 zi lucrătoare</dd></div>
            <div><dt>Celelalte servicii</dt><dd>2 zile lucrătoare de la preluare</dd></div>
          </dl>
          <p>Dacă termenul Express este depășit, firma restituie tariful serviciului. La celelalte servicii, restituie 5% din tarif.</p>
          <p>Paginile firmei folosesc și denumirile <a href="/acoperire">Prima Oră, 24 și 48</a>. Întrebați la comandă ce termen se aplică expediției.</p>
        </Row>
        <Row title="Ramburs și valoare declarată">
          <ul>
            <li>Rambursul se încasează numai în RON, până la 5000 RON. Banii ajung la expeditor în 7 zile lucrătoare de la livrare.</li>
            <li>Valoarea declarată poate fi de cel mult 5000 RON.</li>
            <li>La ambele, expeditorul arată actul de identitate și completează o declarație despre conținut.</li>
          </ul>
        </Row>
        <Row title="Dacă destinatarul lipsește">
          <p>Primește un aviz, iar trimiterea este păstrată 5 zile la punctul de contact. Nu se aplică la Express și la Livrare specială.</p>
          <p>Trimiterea nelivrată se întoarce la expeditor în 5 zile lucrătoare, pe cheltuiala lui.</p>
        </Row>
        <Row title="Reclamații">
          <p>
            În scris, în 6 luni de la depunerea trimiterii: personal, prin poștă la Str. Calea Baciului nr. 1-3, Cluj-Napoca, sau
            la <Mail to={DISPATCH} />. Firma o soluționează în cel mult 3 luni.
          </p>
          <p>
            Pentru pierdere, furt sau distrugere totală, despăgubirea este valoarea declarată, valoarea rambursului sau, dacă
            nu există niciuna, de 5 ori tariful. Se restituie și tarifele încasate.
          </p>
        </Row>
        <Source page="Conditii_generale_TRP-1.pdf" name="Termeni și condiții generale Transilvania Post" />
      </div>
    </>
  )
}
