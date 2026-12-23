import type { ComponentType } from 'react'
import { CATEGORIES, CUPS, href, PERSON_ID, premiumTub, PRODUCT_COUNT, site, TABLE_ID, type Category, type Lang } from '@/site/routes'
import { T } from '@/site/strings'
import { ContactBand, Phones, Shelf, Source, Specs, TitleBand, Todo, Wave, type PageProps } from './parts'

const Home = ({ lang }: PageProps) => {
  const ro = lang === 'ro'
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <h1>{ro ? 'Înghețată din Târnovița, Harghita' : 'Ice cream from Târnovița, Harghita'}</h1>
          <p className="lead">
            {ro
              ? 'Fabrica ATI-CREAM face înghețată din iulie 1994. Alegeți felul:'
              : 'The ATI-CREAM factory has made ice cream since July 1994. Choose a kind:'}
          </p>
          <Shelf lang={lang} />
        </div>
        <Wave />
      </section>

      <section className="wrap section duo">
        <article>
          <img
            alt={ro ? 'Lăzi frigorifice și vitrină Aticream' : 'Aticream chest freezers and display freezer'}
            height="174"
            loading="lazy"
            src="/images/lazi-frigorifice.webp"
            width="534"
          />
          <h2>{ro ? 'Pentru magazine' : 'For shops'}</h2>
          <p>
            {ro
              ? `Greutatea, volumul și ambalajul pentru toate cele ${PRODUCT_COUNT} de produse, într-un singur tabel: câte bucăți intră în cutia colectivă, în cutiuță și în multipack.`
              : `Weight, volume and packaging for all ${PRODUCT_COUNT} products in one table: how many pieces go into the collective box, the small box and the multipack.`}
          </p>
          <a className="btn" href={`${href('products', lang)}#${TABLE_ID[lang]}`}>
            {ro ? 'Tabelul produselor' : 'Product table'}
          </a>
        </article>
        <article>
          <img
            alt={ro ? 'Vitrină cu înghețată la caserolă, cu etichete de arome' : 'Display with ice cream in tubs and flavour labels'}
            height="174"
            loading="lazy"
            src="/images/vitrina.webp"
            width="534"
          />
          <h2>{ro ? 'Pentru Horeca' : 'For Horeca'}</h2>
          <p>
            {ro
              ? `${CUPS.length} idei de cupe pentru restaurante, cafenele și hoteluri, fiecare cu sortimentele de înghețată, numărul de globuri și topping.`
              : `${CUPS.length} sundae ideas for restaurants, cafés and hotels, each with its ice creams, number of scoops and topping.`}
          </p>
          <a className="btn" href={href('horeca', lang)}>
            {ro ? 'Cupele Horeca' : 'Horeca sundaes'}
          </a>
        </article>
      </section>

      <section className="pale">
        <div className="wrap section">
          <h2>{ro ? `Caserola premium de 4750 ml, în ${premiumTub.flavours.length} arome` : `The 4750 ml premium tub, in ${premiumTub.flavours.length} flavours`}</h2>
          <ul className="flavours wide">
            {premiumTub.flavours.map((f) => (
              <li key={f.img}>
                <img alt="" height="120" loading="lazy" src={`/images/arome/${f.img}.webp`} width="250" />
                <span>{f[lang]}</span>
              </li>
            ))}
          </ul>
          <p className="featured">
            {ro ? 'Marcate „nou” pe prima pagină a firmei, fără dată: ' : 'Marked “new” on the company’s home page, undated: '}
            <a href={`${href('premium', lang)}#${premiumTub.slug}`}>
              {ro ? 'whisky cu topping de whisky-cream, la 4750 ml' : 'whisky with whisky-cream topping, 4750 ml'}
            </a>{' '}
            {ro ? 'și' : 'and'}{' '}
            <a href={`${href('bat', lang)}#bricco`}>{ro ? 'Bricco cu caise și iaurt' : 'Bricco with apricot and yoghurt'}</a>.
          </p>
          <a className="btn line" href={href('premium', lang)}>
            {ro ? 'Toată gama premium' : 'The whole premium range'}
          </a>
        </div>
      </section>

      <section className="wrap section split">
        <img
          alt={ro ? 'Clădirea fabricii de înghețată Aticream' : 'The Aticream ice cream factory building'}
          height="281"
          loading="lazy"
          src="/images/fabrica.webp"
          width="540"
        />
        <div>
          <h2>{ro ? 'Fabrica' : 'The factory'}</h2>
          <Facts lang={lang} />
          <Source lang={lang} />
          <a className="btn line" href={href('about', lang)}>
            {T[lang].nav.about}
          </a>
        </div>
      </section>
      <ContactBand lang={lang} />
    </>
  )
}

const Facts = ({ lang }: PageProps) => (
  <dl className="facts">
    {(lang === 'ro'
      ? [
          ['1993', 'înființarea societății, cu capital privat'],
          ['iulie 1994', 'începutul producției, cu umplere manuală'],
          ['peste 1200 t/an', 'producția atinsă în 2007'],
          ['cca. 6000 kg/zi', 'capacitatea de producție declarată'],
          ['65', 'numărul mediu de salariați declarat'],
        ]
      : [
          ['1993', 'the private company is founded'],
          ['July 1994', 'production begins, with filling by hand'],
          ['over 1200 t/year', 'production reached in 2007'],
          ['about 6000 kg/day', 'stated production capacity'],
          ['65', 'stated average number of employees'],
        ]
    ).map(([a, b]) => (
      <div key={a}>
        <dt>{a}</dt>
        <dd>{b}</dd>
      </div>
    ))}
  </dl>
)

const About = ({ lang }: PageProps) => {
  const ro = lang === 'ro'
  return (
    <>
      <TitleBand
        lang={lang}
        lead={
          ro
            ? 'O echipă care și-a propus din 1994 să producă înghețată de calitate și să câștige încrederea clienților.'
            : 'A team that set out in 1994 to make a wide range of ice cream and to earn its clients’ trust.'
        }
        title={T[lang].nav.about}
      />
      <section className="wrap section split">
        <img
          alt={ro ? 'Clădirea fabricii de înghețată Aticream' : 'The Aticream ice cream factory building'}
          height="281"
          src="/images/fabrica.webp"
          width="540"
        />
        <div>
          <h2>{ro ? 'Fabrica din Târnovița' : 'The factory in Târnovița'}</h2>
          {ro ? (
            <>
              <p>
                S.C. ATI-CREAM S.A. este o societate privată, înființată în 1993. Fabrica produce înghețată din arome și
                materii prime naturale și natural identice, într-o gamă variată, la prețuri accesibile.
              </p>
              <p>
                Producția a început în iulie 1994, cu înghețată de diferite arome umplută manual. Firma a investit apoi în
                creșterea și diversificarea producției și în extinderea pieței. Producția s-a triplat și a ajuns în 2007 la
                peste 1200 de tone pe an.
              </p>
            </>
          ) : (
            <>
              <p>
                S.C. ATI-CREAM S.A. is a private company founded in 1993. The factory makes ice cream from natural and
                nature-identical flavours and raw materials, in a wide range, at affordable prices.
              </p>
              <p>
                Production began in July 1994, with ice cream of different flavours filled by hand. The company then invested
                in increasing and diversifying production and in expanding its market. Production tripled, to over 1200
                tonnes a year in 2007.
              </p>
            </>
          )}
        </div>
      </section>
      <section className="pale">
        <div className="wrap section two">
          <div>
            <h2>{ro ? 'În cifre' : 'In figures'}</h2>
            <Facts lang={lang} />
          </div>
          <div>
            <h2>{ro ? 'Calitate' : 'Quality'}</h2>
            <p>{ro ? 'Firma declară că a implementat și menține:' : 'The company states that it has implemented and maintains:'}</p>
            <ul className="list">
              <li>
                <strong>ISO 9001:2000</strong>, {ro ? 'acordat de' : 'awarded by'} DEKRA Certification GmbH, Stuttgart
              </li>
              <li>
                <strong>HACCP</strong>, {ro ? 'acordat de' : 'awarded by'} DEKRA-ITS Certification Services Kft.,{' '}
                {ro ? 'Budapesta' : 'Budapest'}
              </li>
              <li>
                <strong>IFS</strong> (International Food Standard), {ro ? 'pentru identificarea și trasabilitatea produselor, implementat la sfârșitul anului 2006' : 'for product identification and traceability, implemented at the end of 2006'}
              </li>
            </ul>
            <p>
              {ro
                ? 'Tot firma arată că a ocupat locurile I și II în Topul Județean al Firmelor, la firme mici din industria alimentară. Anii nu sunt publicați.'
                : 'The company also reports 1st and 2nd places in the County Top of Companies, among small food-industry firms. The years are not published.'}
            </p>
            <Todo lang={lang}>
              {ro ? 'certificatele, cu număr și perioada de valabilitate.' : 'the certificates, with number and period of validity.'}
            </Todo>
          </div>
        </div>
      </section>
      <section className="wrap section">
        <h2>{ro ? 'Mașina și lăzile firmei' : 'The company’s truck and freezers'}</h2>
        <div className="gear">
          <img alt={ro ? 'Camion frigorific cu inscripția Ice Cream' : 'Refrigerated truck marked Ice Cream'} height="152" loading="lazy" src="/images/masina.webp" width="250" />
          <img alt={ro ? 'Două lăzi frigorifice cu sigla Aticream' : 'Two chest freezers with the Aticream logo'} height="153" loading="lazy" src="/images/lazi.webp" width="250" />
        </div>
        <Source lang={lang} />
      </section>
      <ContactBand lang={lang} />
    </>
  )
}

const Products = ({ lang }: PageProps) => {
  const ro = lang === 'ro'
  const t = T[lang]
  return (
    <>
      <section className="hero low">
        <div className="wrap">
          <h1>{t.nav.products}</h1>
          <p className="lead">
            {ro ? `${PRODUCT_COUNT} de produse, în șase feluri. Alegeți felul pentru poze și arome.` : `${PRODUCT_COUNT} products of six kinds. Choose a kind for pictures and flavours.`}
          </p>
          <Shelf lang={lang} />
        </div>
        <Wave />
      </section>
      <section className="wrap section" id={TABLE_ID[lang]}>
        <h2>{ro ? 'Greutate, volum și ambalaj' : 'Weight, volume and packaging'}</h2>
        <table className="table">
          <thead>
            <tr>
              <th scope="col">{t.product}</th>
              <th scope="col">{t.weight}</th>
              <th scope="col">{t.volume}</th>
              <th scope="col">{t.pack}</th>
            </tr>
          </thead>
          {CATEGORIES.map((c) => (
            <tbody key={c.key}>
              <tr className="group">
                <th colSpan={4} scope="rowgroup">
                  {c.title[lang]}
                </th>
              </tr>
              {c.items.map((p) => (
                <tr key={p.slug}>
                  <th scope="row">
                    <a href={`${href(c.key, lang)}#${p.slug}`}>{p.name[lang]}</a>
                  </th>
                  <td>
                    <span className="cell-label">{t.weight}</span>
                    {p.grams} g
                  </td>
                  <td>
                    <span className="cell-label">{t.volume}</span>
                    {p.ml} ml
                  </td>
                  <td>
                    <span className="cell-label">{t.pack}</span>
                    <span>{p.pack[lang].join('; ')}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          ))}
        </table>
        <Todo lang={lang}>
          {ro ? 'prețurile, ingredientele, alergenii și termenul de valabilitate. Site-ul firmei nu le publică.' : 'prices, ingredients, allergens and shelf life. The company’s website does not publish them.'}
        </Todo>
        <Source lang={lang} />
      </section>
      <ContactBand lang={lang} />
    </>
  )
}

const kind = (c: Category): ComponentType<PageProps> =>
  function Kind({ lang }) {
    const t = T[lang]
    return (
      <>
        <TitleBand crumb lang={lang} lead={c.lead[lang]} title={c.title[lang]}>
          {c.items.length > 1 && (
            <nav aria-label={t.inPage}>
              <ul className="chips">
                {c.items.map((p) => (
                  <li key={p.slug}>
                    <a href={`#${p.slug}`}>{p.name[lang]}</a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </TitleBand>
        <div className="wrap products">
          {c.items.map((p, i) => (
            <section className="product" id={p.slug} key={p.slug}>
              <img
                alt={lang === 'ro' ? `${p.name.ro}: ambalajul și înghețata` : `${p.name.en}: the packaging and the ice cream`}
                className="product-photo"
                height="500"
                loading={i ? 'lazy' : undefined}
                src={`/images/produse/${p.img}.webp`}
                width="848"
              />
              <div>
                <h2>{p.name[lang]}</h2>
                <Specs lang={lang} p={p} />
                <h3>{p.flavours.length > 1 ? t.flavours : t.flavour}</h3>
                <ul className="flavours" data-few={p.flavours.length < 3 || undefined}>
                  {p.flavours.map((f) => (
                    <li key={f.img}>
                      <img alt="" height="120" loading="lazy" src={`/images/arome/${f.img}.webp`} width="250" />
                      <span>{f[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          ))}
          <Source lang={lang} />
        </div>
        <section className="blue">
          <div className="wrap section">
            <h2>{t.others}</h2>
            <Shelf lang={lang} skip={c.key} />
          </div>
        </section>
        <Wave to="pale" />
        <ContactBand lang={lang} />
      </>
    )
  }

const Horeca = ({ lang }: PageProps) => {
  const ro = lang === 'ro'
  const tub = premiumTub
  return (
    <>
      <TitleBand
        lang={lang}
        lead={ro ? `Înghețate premium pentru restaurante, cafenele și hoteluri: ${CUPS.length} idei de cupe.` : `Premium ice creams for restaurants, cafés and hotels: ${CUPS.length} sundae ideas.`}
        title="Horeca"
      />
      <section className="wrap section">
        <h2>{ro ? 'Idei de cupe' : 'Sundae ideas'}</h2>
        <ul className="cups">
          {CUPS.map((c) => (
            <li key={c.img}>
              <img alt={ro ? `Cupa ${c.name}` : `${c.name} sundae`} height="242" loading="lazy" src={`/images/horeca/${c.img}.webp`} width="246" />
              <h3>{c.name}</h3>
              <p>{c[lang]}</p>
              {c.check && <p className="todo">{c.check[lang]}</p>}
            </li>
          ))}
        </ul>
      </section>
      <section className="pale">
        <div className="wrap section split">
          <img
            alt={ro ? 'Vitrină cu înghețată la caserolă, cu etichete de arome' : 'Display with ice cream in tubs and flavour labels'}
            height="174"
            loading="lazy"
            src="/images/vitrina.webp"
            width="534"
          />
          <div>
            <h2>{ro ? 'Caserole mari pentru vitrină' : 'Large tubs for the display'}</h2>
            <p>
              {ro
                ? `Caserola premium are ${tub.ml} ml (${tub.grams} g) și ${tub.flavours.length} arome. Caserola Bigger are același volum, în șase arome, fără topping.`
                : `The premium tub holds ${tub.ml} ml (${tub.grams} g) and comes in ${tub.flavours.length} flavours. The Bigger tub has the same volume, in six flavours, without topping.`}
            </p>
            <p className="buttons">
              <a className="btn" href={`${href('premium', lang)}#${tub.slug}`}>
                {tub.name[lang]}
              </a>
              <a className="btn line" href={`${href('caserola', lang)}#bigger`}>
                Bigger
              </a>
            </p>
          </div>
        </div>
      </section>
      <section className="wrap section split">
        <img
          alt={ro ? 'Lăzi frigorifice și vitrină Aticream' : 'Aticream chest freezers and display freezer'}
          height="174"
          loading="lazy"
          src="/images/lazi-frigorifice.webp"
          width="534"
        />
        <div>
          <h2>{ro ? 'Lăzi frigorifice și vitrine' : 'Freezers and displays'}</h2>
          <Todo lang={lang}>
            {ro ? 'condițiile în care firma oferă lăzi și vitrine, zona de livrare și comanda minimă.' : 'the terms on which the company provides freezers and displays, the delivery area and the minimum order.'}
          </Todo>
          <p>{ro ? 'Întrebați la vânzări:' : 'Ask the sales contact:'} {site.people[0].name}, <a className="nw" href={`tel:${site.people[0].tel}`}>{site.people[0].text}</a>.</p>
          <Source lang={lang} />
        </div>
      </section>
      <ContactBand lang={lang} />
    </>
  )
}

const Contact = ({ lang }: PageProps) => {
  const ro = lang === 'ro'
  const t = T[lang]
  return (
    <>
      <TitleBand lang={lang} lead={ro ? 'Fabrica de înghețată ATI-CREAM, județul Harghita.' : 'ATI-CREAM ice cream factory, Harghita county.'} title={t.nav.contact} />
      <section className="wrap section split">
        <div>
          <dl className="contact">
            <div>
              <dt>{t.phoneFax}</dt>
              <dd>
                <Phones />
              </dd>
            </div>
            <div>
              <dt>{t.email}</dt>
              <dd>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </dd>
            </div>
            <div>
              <dt>{t.address}</dt>
              <dd>
                <span>{site.company}</span>
                {site.address[lang].map((l) => (
                  <span key={l}>{l}</span>
                ))}
                <a href={site.map}>
                  {t.map} <span className="sr">({t.menu.external})</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </dd>
            </div>
          </dl>
        </div>
        <img
          alt={ro ? 'Clădirea fabricii de înghețată Aticream' : 'The Aticream ice cream factory building'}
          height="281"
          src="/images/fabrica.webp"
          width="540"
        />
      </section>
      <section className="pale" id={PERSON_ID[lang]}>
        <div className="wrap section">
          <h2>{t.nav.person}</h2>
          <ul className="people">
            {site.people.map((p) => (
              <li key={p.tel}>
                <span>{p.role[lang]}</span>
                <strong>{p.name}</strong>
                <a className="nw" href={`tel:${p.tel}`}>
                  {p.text}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="wrap section">
        <Todo lang={lang}>
          {ro ? 'programul de lucru, prețurile, comanda minimă, zona de livrare, codul fiscal și numărul de la Registrul Comerțului.' : 'working hours, prices, minimum order, delivery area, tax number and trade register number.'}
        </Todo>
        <Source lang={lang} />
      </section>
    </>
  )
}

type Meta = Record<Lang, { title: string; description: string }>
export const PAGES: Record<string, { Body: ComponentType<PageProps>; meta: Meta }> = {
  home: {
    Body: Home,
    meta: {
      ro: { title: 'Aticream: înghețată din Târnovița, județul Harghita', description: 'Fabrica de înghețată ATI-CREAM: pe băț, la cornet, la caserolă, vafă, sandwich și premium, cu greutăți, ambalaj, arome și contact.' },
      en: { title: 'Aticream: ice cream from Târnovița, Harghita county, Romania', description: 'ATI-CREAM ice cream factory: sticks, cornets, tubs, waffles, sandwiches and a premium range, with weights, packaging, flavours and contact.' },
    },
  },
  about: {
    Body: About,
    meta: {
      ro: { title: 'Despre noi', description: 'S.C. ATI-CREAM S.A., societate privată înființată în 1993: fabrica din Târnovița, producția și sistemele de calitate declarate.' },
      en: { title: 'About us', description: 'S.C. ATI-CREAM S.A., a private company founded in 1993: the factory in Târnovița, its production and stated quality systems.' },
    },
  },
  products: {
    Body: Products,
    meta: {
      ro: { title: 'Produse', description: `Cele ${PRODUCT_COUNT} de produse Aticream, cu greutate, volum și ambalaj: pe băț, cornet, caserolă, vafă, sandwich și premium.` },
      en: { title: 'Products', description: `The ${PRODUCT_COUNT} Aticream products with weight, volume and packaging: stick, cornet, casserole, waffle, sandwich and premium.` },
    },
  },
  ...Object.fromEntries(
    CATEGORIES.map((c) => {
      const list = c.items.map((p) => p.name)
      return [
        c.key,
        {
          Body: kind(c),
          meta: {
            ro: { title: c.title.ro, description: `${c.title.ro} Aticream: ${list.map((n) => n.ro).join(', ')}. Greutate, volum, ambalaj și arome.` },
            en: { title: c.title.en, description: `Aticream ${c.name.en.toLowerCase()}: ${list.map((n) => n.en).join(', ')}. Weight, volume, packaging and flavours.` },
          },
        },
      ]
    }),
  ),
  horeca: {
    Body: Horeca,
    meta: {
      ro: { title: 'Horeca', description: `${CUPS.length} idei de cupe cu înghețată Aticream pentru restaurante, cafenele și hoteluri, cu ingrediente și număr de globuri.` },
      en: { title: 'Horeca', description: `${CUPS.length} sundae ideas with Aticream ice cream for restaurants, cafés and hotels, with ingredients and number of scoops.` },
    },
  },
  contact: {
    Body: Contact,
    meta: {
      ro: { title: 'Contact', description: 'Telefon, e-mail, adresă și persoane de contact la fabrica de înghețată ATI-CREAM din Târnovița, comuna Brădești, Harghita.' },
      en: { title: 'Contact', description: 'Phone, e-mail, address and contact persons at the ATI-CREAM ice cream factory in Târnovița, Brădești, Harghita county.' },
    },
  },
}
