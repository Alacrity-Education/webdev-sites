import { Ext, Facts, PageHead, Pic } from '@/site/components/ui'
import { products } from '@/site/content'
import { CATALOGUES, EMAIL_ORDERS, FAPTE_VERZI, PHONE } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/produse-si-servicii',
  'Produse și servicii',
  'Producție publicitară, serigrafie, tipar, legătorie, gravură laser, confecții textile și decorațiuni realizate la Fundația „Speranța” din Târgu Neamț.',
)

export default async function Page() {
  const items = await products()
  return (
    <>
      <PageHead
        lead="Lucrăm la comandă pentru persoane, firme și instituții, fără un număr minim de produse. Toate veniturile merg în activitățile și proiectele fundației."
        title="Produse și servicii"
      >
        <p className="actions">
          <a className="btn" href={PHONE.href}>
            Comandă la {PHONE.label}
          </a>
          <a className="btn btn-line" href={`mailto:${EMAIL_ORDERS}`}>
            Scrie-⁠ne un e-mail
          </a>
        </p>
      </PageHead>

      <section className="wrap band">
        <h2>Ce realizăm</h2>
        <ul className="cards three">
          {items.map((p) => (
            <li className="card" id={p.slug} key={p.slug}>
              <Pic photo={p.photo} sizes="(min-width: 900px) 24rem, 100vw" />
              <h3>{p.title}</h3>
              {p.text.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </li>
          ))}
          <li className="card note">
            <h3>Cum comanzi</h3>
            <p>
              Spune-ne ce ai nevoie, câte bucăți și până când: <a href={PHONE.href}>{PHONE.label}</a> sau{' '}
              <a href={`mailto:${EMAIL_ORDERS}`}>{EMAIL_ORDERS}</a>.
            </p>
            <p>Prețul depinde de comandă. Prețurile din cataloagele de mai jos sunt din 2017.</p>
          </li>
        </ul>
      </section>

      <section className="tint">
        <div className="wrap band split top">
          <div className="prose" id="accept">
            <h2>Secția Accept</h2>
            <p>Este unitatea protejată autorizată a fundației. Aici lucrează persoane cu dizabilități, la tipar și copiere, serigrafie, personalizări prin transfer termic, articole textile și echipamente de lucru.</p>
            <Facts
              rows={[
                ['Autorizație', 'nr. 504 din 7 aprilie 2025'],
                ['Echipa în 2025', '5 angajați, dintre care 3 cu handicap sau invaliditate de gradul III'],
                ['Contracte în 2025', '20, în valoare de 143.798 lei fără TVA, în baza art.\u00a078 alin.\u00a0(3) lit.\u00a0b) din Legea nr. 448/2006'],
              ]}
            />
            <p>
              <a href="/rapoarte">Raportul secției pe 2025</a>
            </p>
          </div>
          <div className="prose" id="impact-plus">
            <h2>Secția Impact Plus</h2>
            <p>A fost înființată în martie 2011, în continuarea Secției Impact din 2007, prima unitate protejată din județul Neamț. S-⁠a născut din nevoia de a oferi un loc de muncă oamenilor pregătiți în atelierele centrului de zi.</p>
            <p>Din septembrie 2017, după schimbarea legii, nu mai are statut de unitate protejată. Lucrează mai departe ca activitate economică a fundației.</p>
            <p>În aprilie 2016, activitatea secției și a centrului de zi a fost certificată ISO 9001, ISO 14001 și OHSAS 18001.</p>
          </div>
        </div>
      </section>

      <section className="wrap band split top">
        <div id="cataloage">
          <h2>Cataloage de produse</h2>
          <ul className="files">
            {CATALOGUES.map(([title, note, size, href]) => (
              <li key={href}>
                <Ext href={href}>{title}</Ext>
                <span>
                  {note}, PDF, {size}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="prose" id="fapte-verzi">
          <h2>Fapte Verzi</h2>
          <p>Este marca produselor noastre prietenoase cu mediul: textile, decorațiuni, hârtie și carton. Le realizăm din materiale reciclate sau ecologice.</p>
          <p>
            <Ext href={FAPTE_VERZI}>Site-ul Fapte Verzi</Ext>
          </p>
        </div>
      </section>
    </>
  )
}
