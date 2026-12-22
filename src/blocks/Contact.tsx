import React from 'react'
import { getCompany } from '@/data/site'
import { offerMail, tel } from '@/utilities/siteMetadata'

/** The way to order, at the end of every page but the contact page. */
export const Ask = async ({ title = 'Cereți o ofertă', text }: { title?: string; text: string }) => {
  const c = await getCompany()
  return (
    <section className="ask">
      <div className="wrap">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <p className="actions">
          <a className="button" href={tel(c.phone)}>
            <span className="sr">Sunați la </span>
            {c.phone}
          </a>
          <a className="button button-line" href={offerMail(c.email)}>
            Scrieți un e-mail
          </a>
        </p>
      </div>
    </section>
  )
}

/** Redrawn after the sketch on the company's contact page. Not to scale. */
const Sketch = () => (
  <svg
    aria-label="Schemă de drum: de la Brașov spre Hoghiz, apoi, lângă cabana Torzun, drumul spre Racoș se desparte de cel spre Rupea și Sighișoara."
    className="sketch"
    role="img"
    viewBox="0 0 400 290"
  >
    <g className="roads">
      <path d="M262 192V254" />
      <path d="M262 192L166 92L46 62" />
      <path className="route" d="M262 192L166 92L128 82L256 34" />
    </g>
    <circle cx="262" cy="192" r="11" />
    <circle cx="166" cy="92" r="7" />
    <circle cx="46" cy="62" r="7" />
    <circle className="end" cx="256" cy="34" r="11" />
    <text x="282" y="198">Brașov</text>
    <text x="180" y="99">Hoghiz</text>
    <text x="96" y="110">cabana</text>
    <text x="96" y="128">Torzun</text>
    <text x="26" y="24">Rupea,</text>
    <text x="26" y="44">spre Sighișoara</text>
    <text className="end" x="276" y="41">Racoș</text>
    <text x="222" y="276">spre București</text>
  </svg>
)

export const Contact = async () => {
  const c = await getCompany()
  return (
    <section className="band">
      <div className="wrap contact">
        <div>
          <h2>Date de contact</h2>
          <dl className="card">
            <div>
              <dt>Telefon</dt>
              <dd>
                <a className="big" href={tel(c.phone)}>
                  {c.phone}
                </a>
                <br />
                {c.person}
              </dd>
            </div>
            <div>
              <dt>E-mail</dt>
              <dd>
                <a href={offerMail(c.email)}>{c.email}</a>
              </dd>
            </div>
            <div>
              <dt>Sediul</dt>
              <dd>
                {c.street}
                <br />
                {c.locality}
              </dd>
            </div>
          </dl>
          <h2>Pentru o ofertă</h2>
          <p>Scrieți produsul și dimensiunea din lista de produse, cantitatea și localitatea în care aveți lucrarea.</p>
          <p>
            <a className="more" href="/productie">
              Lista de produse
            </a>
          </p>
          <p>
            <a className="more" href={c.contactPage}>
              Formularul de contact de pe site-ul oficial ↗
            </a>
          </p>
        </div>
        <div>
          <h2>Cum ajungeți</h2>
          <Sketch />
          <p>
            De la Brașov mergeți spre Hoghiz. Lângă cabana Torzun, drumul spre Racoș se desparte de cel spre Rupea și
            Sighișoara.
          </p>
          <p className="note">Schemă orientativă, fără scară, redesenată după cea publicată de firmă.</p>
          <p>
            <a className="more" href="https://www.openstreetmap.org/search?query=Raco%C8%99%2C%20Bra%C8%99ov">
              Localitatea Racoș pe OpenStreetMap ↗
            </a>
          </p>
          <h2>Date de înregistrare</h2>
          <p>
            {c.name}, Registrul Comerțului {c.registry}, CUI {c.taxId}.
          </p>
          <p className="note">Din autorizația de furnizor feroviar eliberată la 23 august 2010.</p>
        </div>
      </div>
    </section>
  )
}
