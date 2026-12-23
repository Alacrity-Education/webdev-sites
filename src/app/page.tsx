import { ADDRESS } from '@content/company'
import { Call, Hours, Mail, Tel } from '@/components/Bits'
import { Air, Road, Sea, Storage } from '@/components/Drawings'
import { Globe } from '@/components/Globe'

const list = [
  { id: 'depozitare', title: 'Soluții de depozitare', text: 'Vă ajutăm depozitându-⁠vă bunurile și asigurăm transportul lor.', Art: Storage },
  { id: 'maritim', title: 'Transport maritim', text: 'Container complet (FCL) sau doar o parte dintr-un container (LCL).', Art: Sea },
  { id: 'rutier', title: 'Transport rutier', text: 'Livrări definite în timp, numai cu operatori de calitate.', Art: Road },
  { id: 'aerian', title: 'Transport aerian', text: 'De la București la Shanghai și peste tot.', Art: Air },
]

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-row">
          <div className="hero-text">
            <h1>Oferim servicii de logistică și depozitare.</h1>
            <p>Transport rutier, maritim și aerian de marfă. Plasați o singură comandă, iar noi preluăm expedierea de la dvs. și o urmărim până la livrare.</p>
            <p className="buttons"><a className="btn" href="/cotatie">Obține o cotație</a><Call /></p>
          </div>
          <Globe />
        </div>
      </section>

      <section className="wrap section">
        <h2>Servicii</h2>
        <ul className="strip">
          {list.map(({ id, title, text, Art }) => (
            <li key={id}>
              <Art />
              <h3><a href={`/servicii#${id}`}>{title}</a></h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="band">
        <div className="wrap section">
          <h2>O singură comandă</h2>
          <ol className="steps">
            <li><h3>Ne trimiteți datele</h3><p>Ce marfă aveți, cât cântărește, de unde pleacă și unde ajunge. <a href="/cotatie">Vezi lista completă</a>.</p></li>
            <li><h3>Primiți cotația</h3><p>Răspundem în termen de 24 de ore, de luni până vineri.</p></li>
            <li><h3>Preluăm marfa</h3><p>Colectăm expedierea de la locația dvs.</p></li>
            <li><h3>O urmărim până la livrare</h3><p>Indiferent de mărimea transportului, îl ducem acolo unde trebuie.</p></li>
          </ol>
        </div>
      </section>

      <section className="wrap section two">
        <div>
          <h2>Apelați prima dată la noi?</h2>
          <p>Vă ghidăm ca să luați cele mai bune decizii despre transportul sau depozitarea mărfii, chiar dacă firma dvs. este la început de drum.</p>
          <p>Clienții noștri își transportă bunurile prin companiile de livrare pe care le angajăm. Lucrăm cu parteneri logistici ca să oferim condiții bune de livrare.</p>
        </div>
        <div>
          <h2>Contact</h2>
          <dl className="facts">
            <div><dt>Telefon</dt><dd><Tel /></dd></div>
            <div><dt>E-mail</dt><dd><Mail /></dd></div>
            <div><dt>Program</dt><dd><Hours /></dd></div>
            <div><dt>Adresă</dt><dd>{ADDRESS.join(', ')}. Sunați înainte de a veni.</dd></div>
          </dl>
        </div>
      </section>
    </>
  )
}
