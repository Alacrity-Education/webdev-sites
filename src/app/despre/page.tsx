import React from 'react'
import { Head, Missing } from '@/components/Bits'
import { company, img } from '@/site/company'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  'Despre firmă | Infra Plan',
  'Infra Plan S.R.L., București: viziune, sisteme de management pentru calitate, mediu și securitate în muncă, organigramă și documente publicate.',
)

const anre = [
  ['PDI', '9223', '17.12.2008', 'proiectarea instalațiilor de utilizare a gazelor naturale, până la 6 bar inclusiv', 'agr1.gif'],
  ['PDS', '9222', '17.12.2008', 'proiectarea sistemelor de distribuție a gazelor naturale', 'agr3.gif'],
  ['EDI', '10264', '17.07.2009', 'execuția, verificarea și revizia instalațiilor de utilizare a gazelor naturale, până la 6 bar inclusiv', 'agr2.gif'],
  ['PTR', '10263', '17.07.2009', 'proiectarea racordurilor și stațiilor de reglare-măsurare peste 6 bar, aferente sistemelor de transport', 'agr4.gif'],
  ['PTC', '10262', '17.07.2009', 'proiectarea conductelor de transport și a stațiilor de comprimare', 'agr6.gif'],
  ['PP', '10261', '17.07.2009', 'proiectarea instalațiilor tehnologice de suprafață și a stațiilor de comprimare, pentru producție și înmagazinare', 'agr5.gif'],
]
const iso = [
  ['ISO 9001:2008', '2875 C/2009', 'sistem de management al calității', 'iso2.gif'],
  ['ISO 14001:2004', '1077 M/2009', 'sistem de management de mediu', 'iso3.gif'],
  ['OHSAS 18001:2007', '796 SS/2009', 'sistem de management al sănătății și securității ocupaționale', 'iso1.gif'],
]

export default function About() {
  return (
    <>
      <Head title="Despre Infra Plan">
        <p>
          Firmă din București care proiectează și execută rețele, branșamente și instalații de gaze naturale, apă și canal, instalații termice și
          sanitare.
        </p>
      </Head>

      <div className="wrap block two">
        <section>
          <h2>Viziune</h2>
          <p>
            „Deschiderea pentru problemele beneficiarilor, preocuparea continuă pentru îmbunătățirea calității confortului acestora.” De aici a pornit,
            scrie firma, și serviciul de <a href="/interventii">intervenții non-stop</a>.
          </p>
          <p>
            La baza relațiilor cu beneficiarii și cu instituțiile partenere stă „comunicarea empatică”. Vedeți <a href="/clienti">o parte din clienți</a>.
          </p>
        </section>
        <section>
          <h2>Date de identificare</h2>
          <dl className="facts">
            <dt>Denumire</dt>
            <dd>{company.legal}</dd>
            <dt>Registrul Comerțului</dt>
            <dd>{company.reg}</dd>
            <dt>Cod de înregistrare</dt>
            <dd>{company.vat}</dd>
          </dl>
        </section>
      </div>

      <div className="tint">
        <div className="wrap block">
          <h2>Sisteme de management</h2>
          <p>Serviciile sunt realizate pentru a satisface necesitățile și așteptările clienților și cerințele legale și de reglementare din domeniu.</p>
          <div className="three">
            <div>
              <h3>Calitate, 9001</h3>
              <p>Firma se prezintă printre organizațiile „certificate pentru calitatea serviciilor acordate”.</p>
            </div>
            <div>
              <h3>Mediu, 14001</h3>
              <p>
                Examinarea și supravegherea activității și analiza punctelor critice pentru mediu; evaluarea, prevenirea și diminuarea riscurilor de
                emitere a substanțelor poluante.
              </p>
            </div>
            <div>
              <h3>Sănătate și securitate, 18001</h3>
              <p>Sistemul de management al sănătății și securității ocupaționale, după standardul internațional OHSAS 18001.</p>
            </div>
          </div>
        </div>
      </div>

      <section className="wrap block" id="documente">
        <h2>Autorizații și certificate publicate</h2>
        <p>
          Documentele de mai jos sunt din 2008 și 2009, iar perioadele de valabilitate scrise pe ele s-{'⁠'}au încheiat. Cereți firmei documentele
          în vigoare.
        </p>
        <Missing>autorizațiile ANRE și certificatele ISO în vigoare, cu număr și dată.</Missing>
        <h3 id="anre">Autorizații ANRE, valabile 3 ani de la data emiterii</h3>
        <ul className="docs">
          {anre.map(([type, no, date, what, file]) => (
            <li key={no}>
              <a href={img(file)}>
                Tip {type}, nr. {no}
              </a>
              <span>{date}</span>
              <span>{what}</span>
            </li>
          ))}
        </ul>
        <h3>Certificate CERTIND, valabile 07.12.2009 - 07.12.2012, cu viză anuală</h3>
        <ul className="docs">
          {iso.map(([type, no, what, file]) => (
            <li key={no}>
              <a href={img(file)}>{type}</a>
              <span>nr. {no}</span>
              <span>{what}</span>
            </li>
          ))}
        </ul>
        <p className="small">Fiecare legătură deschide imaginea documentului de pe infraplan.ro.</p>
      </section>

      <section className="wrap block after">
        <h2>Organigramă</h2>
        <div className="org">
          <b>Director</b>
          <ul>
            <li>
              <b>Director tehnic</b>
              <span>Compartiment tehnic</span>
              <span>Compartiment calitate</span>
            </li>
            <li>
              <b>Director marketing</b>
              <span>Compartiment licitații-ofertare</span>
            </li>
            <li>
              <b>Director economic</b>
              <span>Compartiment financiar-contabil</span>
            </li>
          </ul>
        </div>
      </section>
    </>
  )
}
