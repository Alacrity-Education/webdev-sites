import { albums, allAlbums, moreAlbums } from '@content/images'
import { announcements, contact, documents, people, prices, videos, videosAll } from '@content/info'
import { Duo, Ext, PageHead } from '@/components/Parts'
import { Photo } from '@/components/Photo'
import { href, OFFICIAL, TICKETS, type Lang } from '@/site/routes'

import { LinkRows } from './News'

const Tel = ({ n }: { n: { label: string; tel: string } }) => <a href={`tel:${n.tel}`}>{n.label}</a>

export const Price = ({ v, lang }: { v: string; lang: Lang }) => <>{v}{' '}{lang === 'ro' ? 'lei' : 'lej'}</>

export function Tickets({ lang }: { lang: Lang }) {
  const ro = lang === 'ro'
  return (
    <>
      <PageHead
        lang={lang}
        title={ro ? 'Bilete' : 'Jegyek'}
        lead={ro ? 'Biletele se cumpără online sau se rezervă la telefon și se ridică de la casă, înainte de spectacol.' : 'Jegyet online vásárolhat, vagy telefonon foglalhat, és a pénztárnál, előadás előtt veheti át.'}
      />
      <div className="wrap section halves">
        <section>
          <h2>{ro ? 'Online' : 'Online'}</h2>
          <p>{ro ? 'Pe bilete.visitmures.com, cu cardul. La intrare arătați biletul tipărit sau pe telefon.' : 'A bilete.visitmures.com oldalon, bankkártyával. Belépéskor nyomtatva vagy telefonon kell bemutatni.'}</p>
          <p className="actions"><Ext className="btn" to={TICKETS} lang={lang}>{ro ? 'Cumpără bilete' : 'Jegyvásárlás'}</Ext></p>
        </section>
        <section>
          <h2>{ro ? 'La telefon' : 'Telefonon'}</h2>
          <p className="big"><Tel n={contact.booking} /></p>
          <p>{ro ? 'De luni până vineri, 8:00⁠–⁠16:00. Biletele rezervate se plătesc la casă, în numerar sau cu cardul.' : 'Hétköznap 8 és 16 óra között. A lefoglalt jegyek a jegypénztárnál válthatók ki, készpénzzel vagy bankkártyával.'}</p>
          <p>{contact.desk[lang]}</p>
        </section>
      </div>
      <section className="wrap section">
        <h2>{ro ? 'Prețuri în stagiunea 2026–2027' : 'Jegyárak a 2026–2027-es évadban'}</h2>
        <table className="prices">
          <thead>
            <tr>
              <th scope="col">{ro ? 'Spectacolul' : 'Előadás'}</th>
              <th scope="col">{ro ? 'Adulți' : 'Felnőtt'}</th>
              <th scope="col">{ro ? 'Pensionari' : 'Nyugdíjas'}</th>
              <th scope="col">{ro ? 'Elevi, studenți' : 'Diák'}</th>
            </tr>
          </thead>
          <tbody>
            {prices.rows.map((r) => (
              <tr key={r.name.ro}>
                <th scope="row">{r.name[lang]}{r.note[lang] && <small>{r.note[lang]}</small>}</th>
                <td><Price v={r.adult} lang={lang} /></td><td><Price v={r.senior} lang={lang} /></td><td><Price v={r.pupil} lang={lang} /></td>
              </tr>
            ))}
          </tbody>
        </table>
        <ul className="plain after">
          <li>{ro ? 'Intrarea este gratuită pentru persoanele cu dizabilități.' : 'Fogyatékkal élők számára a belépés ingyenes.'}</li>
          <li>{ro ? 'Biletele cumpărate nu se returnează.' : 'A megvásárolt jegyek árát nem térítik vissza.'}</li>
        </ul>
        <p className="after">
          {ro ? 'Prețuri aprobate prin ' : 'Az árakat jóváhagyta: '}
          <Ext to={prices.decision} lang={lang}>{ro ? 'Hotărârea Consiliului Județean Mureș nr. 94 din 30 iulie 2026' : 'Maros Megyei Tanács, 94/2026. július 30. számú határozat'}</Ext>
          {ro ? ', ' : ', '}
          <Ext to={prices.source} lang={lang}>{ro ? 'anexa cu tarife' : 'melléklet'}</Ext>.
        </p>
      </section>
      <section className="tint">
        <div className="wrap">
          <Duo image="marbleBand" lang={lang}>
            <h2>{ro ? 'Sala' : 'Az előadóterem'}</h2>
            <p>{ro ? 'Ansamblul are sediu și sală proprie, cu 332 de locuri, pe bulevardul 1848 nr. 47. Fotografia: orchestra secției maghiare.' : 'Az együttesnek saját székháza és 332 férőhelyes előadóterme van a Kövesdombon, a Bulevardul 1848 47. szám alatt. A képen a magyar tagozat zenekara.'}</p>
            <h3>{ro ? 'Închirierea sălii' : 'Terembérlés'}</h3>
            <ul className="plain">
              <li>{ro ? 'Pentru spectacole: 15% din încasări, cel puțin 900 lei pe oră.' : 'Előadásokra: a bevétel 15%-a, de legalább 900 lej óránként.'}</li>
              <li>{ro ? 'Pentru alte evenimente: 600 lei pe oră.' : 'Más rendezvényekre: 600 lej óránként.'}</li>
            </ul>
            <p className="actions"><a className="btn btn-second" href={contact.map}>{ro ? 'Caută adresa pe hartă' : 'A cím keresése a térképen'}</a></p>
          </Duo>
        </div>
      </section>
    </>
  )
}

export function Festivals({ lang }: { lang: Lang }) {
  const ro = lang === 'ro'
  return (
    <>
      <PageHead
        lang={lang}
        title={ro ? 'Festivaluri' : 'Fesztiválok'}
        image="radioField"
        lead={ro ? 'Întâlniri de dans și muzică populară pe care ansamblul le organizează sau le găzduiește la Târgu Mureș.' : 'Néptánc- és népzenei találkozók, amelyeket az együttes szervez vagy fogad Marosvásárhelyen.'}
      />
      <div className="wrap section stack festivals">
        <section id="joc-si-cant">
          <h2 lang="ro">„Joc și cânt de pe la noi”</h2>
          <p>{ro ? 'Festivalul secției române, organizat în decembrie pentru formațiile folclorice. La ediția a X-a, pe 13 decembrie 2025, au venit 17 formații, cu peste 500 de participanți.' : 'A román tagozat decemberi fesztiválja folklórcsoportoknak. A X. kiadáson, 2025. december 13-án 17 csoport és több mint 500 résztvevő lépett színpadra.'}</p>
        </section>
        <section id="gyongykoszoruk">
          <h2 lang="hu">Gyöngykoszorúk Gyöngye</h2>
          <p>{ro ? 'Întâlnirea grupurilor maghiare de dans popular din județ, cu muzica orchestrei secției maghiare. Tot aici se înmânează premiul „Szabó György Pál”. La ediția a XIX-a, pe 14 decembrie 2025, au dansat 450 de dansatori.' : 'Amatőr néptánccsoportok találkozója, a Maros Művészegyüttes zenekarának kíséretével. Itt adják át a Szabó György Pál-díjat is. A XIX. találkozón, 2025. december 14-én 450 táncos vett részt.'}</p>
          <p><a href={href('news', lang, 'gyongykoszoruk-gyongye-2024')}>{ro ? 'Programul ediției din 2024' : 'A 2024-es találkozó programja'}</a></p>
        </section>
        <section id="ansambluri">
          <h2>{ro ? 'Întâlnirea ansamblurilor maghiare profesioniste' : 'Erdélyi Magyar Hivatásos Néptáncegyüttesek Találkozója'}</h2>
          <p>{ro ? 'Festival itinerant al celor șase ansambluri maghiare profesioniste din Transilvania, găzduit pe rând de fiecare. A XIX-a ediție a avut loc la Târgu Mureș, între 21 și 24 mai 2025.' : 'A hat erdélyi hivatásos együttes vándorfesztiválja, amelyet évente más együttes szervez. A XIX. találkozó házigazdája 2025. május 21–24. között a Maros Művészegyüttes volt.'}</p>
          <p><a href={href('news', lang, 'intalnirea-ansamblurilor-2025')}>{ro ? 'Programul ediției din 2025' : 'A 2025-ös találkozó programja'}</a></p>
        </section>
        <section id="ziua-dansului">
          <h2>{ro ? 'Ziua Internațională a Dansului' : 'A tánc világnapja'}</h2>
          <p>{ro ? 'Pe 29 aprilie, dansatorii ies în Piața Teatrului. În 2023 au participat peste o mie.' : 'Április 29-én a táncosok a Színház térre vonulnak. 2023-ban több mint ezren vettek részt.'}</p>
        </section>
        <section id="folkforum">
          <h2>FolkForum</h2>
          <p>{ro ? 'Festival în Cetatea Medievală, organizat împreună cu Fundația Casa Tradițiilor Ardelenești și cu Asociația Pro Folk Dance. La ediția a IV-a, din 12–14 mai 2023, au urcat pe scenă peste 50 de formații.' : 'Fesztivál a várban, az Erdélyi Hagyományok Háza Alapítvánnyal és a Pro Folk Dance Egyesülettel közösen. A IV. kiadáson, 2023. május 12–14-én több mint 50 csoport lépett fel.'}</p>
        </section>
        <section id="sovata">
          <h2>{ro ? 'Vara la Sovata' : 'Szovátai nyár'}</h2>
          <p>{ro ? 'Cele două secții joacă vara pentru turiștii din stațiune. În 2025 au fost zece spectacole.' : 'A két tagozat nyaranta az üdülőváros vendégeinek is játszik. 2025-ben tíz előadást tartottak.'}</p>
        </section>
      </div>
    </>
  )
}

export function Gallery({ lang }: { lang: Lang }) {
  const ro = lang === 'ro'
  return (
    <>
      <PageHead lang={lang} title={ro ? 'Galerie foto' : 'Fotók'} lead={ro ? 'Fotografii din spectacolele secției maghiare.' : 'Képek az együttes előadásairól.'} />
      <div className="wrap section stack">
        {albums.map((a) => (
          <section key={a.id} id={a.id}>
            <h2><span lang="hu">{a.title}</span>{a.year && `, ${a.year}`}</h2>
            <ul className="shots shots-3">{a.photos.map((n) => <li key={n}><Photo name={n} lang={lang} sizes="(min-width: 1000px) 26rem, (min-width: 640px) 48vw, 94vw" /></li>)}</ul>
            <p className="after"><Ext to={a.page} lang={lang}>{ro ? 'Tot albumul' : 'A teljes album'}</Ext></p>
          </section>
        ))}
        <section>
          <h2>{ro ? 'Alte albume' : 'További albumok'}</h2>
          <ul className="inline">{moreAlbums.map((m) => <li key={m}><Ext hl="hu" to={`https://www.marosme.ro/galerie.php?dir=${encodeURIComponent(m)}`} lang={lang}>{m.replace(/ - (?=\d{4}$)/, ', ')}</Ext></li>)}</ul>
          <p className="after"><Ext className="btn btn-second" to={allAlbums} lang={lang}>{ro ? 'Toate albumele' : 'Minden album'}</Ext></p>
        </section>
      </div>
    </>
  )
}

export function Videos({ lang }: { lang: Lang }) {
  const ro = lang === 'ro'
  return (
    <>
      <PageHead lang={lang} title={ro ? 'Video' : 'Videók'} lead={ro ? 'Fragmente din spectacole și reportaje TV, în maghiară. Se deschid pe YouTube sau Facebook.' : 'Előzetesek és tévériportok. A videók a YouTube-on vagy a Facebookon nyílnak meg.'} />
      <div className="wrap section">
        <LinkRows lang={lang} rows={videos.map((v) => ({ ...v, note: v.url.includes('facebook') ? 'Facebook' : 'YouTube' }))} />
        <p className="actions">
          <Ext className="btn" to={contact.youtube} lang={lang}>{ro ? 'Canalul YouTube' : 'YouTube-csatorna'}</Ext>
          <Ext className="btn btn-second" to={videosAll} lang={lang}>{ro ? 'Toate filmele' : 'Minden videó'}</Ext>
        </p>
      </div>
    </>
  )
}

export function Contact({ lang }: { lang: Lang }) {
  const ro = lang === 'ro'
  const docs = (list: typeof documents) => <ul className="docs">{list.map((d) => <li key={d.url}><Ext to={d.url} lang={lang}>{d.label[lang]}</Ext></li>)}</ul>
  return (
    <>
      <PageHead lang={lang} title={ro ? 'Contact' : 'Kapcsolat'} />
      <section className="wrap section">
        <dl className="facts">
          <div><dt>{ro ? 'Sediul și sala' : 'Székház és terem'}</dt><dd>{contact.street[lang]}<br />{contact.city[lang]}<br /><a href={contact.map}>{ro ? 'Caută adresa pe hartă' : 'A cím keresése a térképen'}</a></dd></div>
          <div><dt>{ro ? 'Sediul administrativ' : 'Iroda'}</dt><dd>{contact.office[lang]}</dd></div>
          <div><dt>{ro ? 'Secretariat' : 'Titkárság'}</dt><dd><Tel n={contact.phone} /> ({ro ? 'telefon și fax' : 'telefon és fax'})<br /><a href={`mailto:${contact.email}`}>{contact.email}</a></dd></div>
          <div><dt>{ro ? 'Rezervări de bilete' : 'Jegyfoglalás'}</dt><dd><Tel n={contact.booking} />, {ro ? 'de luni până vineri, 8:00⁠–⁠16:00' : 'hétköznap 8–16 óra között'}<br />{contact.desk[lang]}<br /><a href={href('tickets', lang)}>{ro ? 'Prețuri și bilete online' : 'Jegyárak és online jegyek'}</a></dd></div>
        </dl>
        <h2 className="after-l">{ro ? 'Persoane de contact' : 'Munkatársak'}</h2>
        <ul className="people">
          {people.map((p) => <li key={p.name.ro}><strong>{p.name[lang]}</strong><span>{p.role[lang]}</span>{p.email && <a href={`mailto:${p.email}`}>{p.email}</a>}</li>)}
        </ul>
      </section>
      <section className="wrap section" id="anunturi">
        <h2>{ro ? 'Anunțuri' : 'Hirdetmények'}</h2>
        {!ro && <p className="intro">A dokumentumok román nyelvűek.</p>}
        {docs(announcements)}
      </section>
      <section className="wrap section" id="informatii-publice">
        <h2>{ro ? 'Informații de interes public' : 'Közérdekű információk'}</h2>
        {docs(documents)}
        <p className="after"><Ext to={ro ? `${OFFICIAL.ro}/kapcs.htm` : `${OFFICIAL.hu}/kapcs.php`} lang={lang}>{ro ? 'Contact, pe site-ul oficial' : 'A hivatalos kapcsolati oldal'}</Ext></p>
      </section>
    </>
  )
}
