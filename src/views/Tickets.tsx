import prices from '@content/prices.json'

import { Ext, PageHead } from '@/components/Parts'
import { Photo } from '@/components/Photo'
import { AUDIENCE_RULES, EVENTBOOK, href, MAP, SEAT_PLAN, type Lang } from '@/site/routes'

type PriceRow = { ro: string; hu: string; a?: number[]; b?: number[]; one?: number[] }

export function Tickets({ lang }: { lang: Lang }) {
  const ro = lang === 'ro'
  const n = (v: number) => v.toLocaleString('ro-RO', { minimumFractionDigits: v % 1 ? 2 : 0 })
  const cols = ro ? ['Întreg', 'Elevi, studenți*', 'Pensionari**'] : ['Teljes ár', 'Diákok*', 'Nyugdíjasok**']
  const seat = ro ? { a: 'Lojă și balcon, rândul I', b: 'Celelalte locuri', one: 'Toate locurile' } : { a: 'Páholy és erkély, I. sor', b: 'A többi hely', one: 'Minden hely' }
  return (
    <>
      <PageHead lang={lang} image="sala-mare-culoar" title={ro ? 'Bilete și vizită' : 'Jegyek és látogatás'}
        lead={ro ? 'Biletele se cumpără de la casa Filarmonicii, din Palatul Culturii, sau online, pe Eventbook.' : 'Jegyek a Filharmónia jegypénztárában és online, az Eventbook oldalán kaphatók.'} />

      <div className="wrap block ways">
        <section>
          <h2>{ro ? 'De la casa de bilete' : 'A jegyirodában'}</h2>
          <p>{ro ? 'Piața Victoriei nr. 1, Târgu Mureș' : 'Győzelem tér 1., Marosvásárhely'}</p>
          <table className="hours">
            <tbody>
              <tr><th scope="row">{ro ? 'Luni–vineri' : 'Hétfő–péntek'}</th><td>10–13</td></tr>
              <tr><th scope="row">{ro ? 'În zilele de concert' : 'Hangversenynapokon'}</th><td>18–19</td></tr>
            </tbody>
          </table>
          <p>{ro ? 'Plata: numerar sau card. Telefon: ' : 'Fizetés: készpénz vagy kártya. Telefon: '}<a href="tel:+40265261420">0265 261 420</a></p>
          <p>{ro ? 'Rezervări prin telefon, la ' : 'Telefonos foglalás: '}<a href="tel:+40265262548">0265 262 548</a>{ro ? ', în programul casei. Rezervarea se păstrează până cu 24 de ore înainte de concert.' : ', nyitvatartási időben. A foglalást a hangverseny előtt 24 órával törlik.'}</p>
        </section>
        <section>
          <h2>Online</h2>
          <p>{ro ? 'Pe Eventbook se vând doar bilete cu preț întreg. Le primiți prin e-mail sau SMS, cu cod QR.' : 'Az Eventbookon csak teljes árú jegy kapható. A jegyet e-mailben vagy SMS-ben, QR-kóddal küldik.'}</p>
          <p><a className="btn btn-red" href={EVENTBOOK} rel="noopener">{ro ? 'Program și bilete pe Eventbook' : 'Műsor és jegyek az Eventbookon'}<span className="sr"> {ro ? '(site extern)' : '(külső oldal)'}</span></a></p>
          <p><Ext to={SEAT_PLAN} lang={lang}>{ro ? 'Planul locurilor din Sala mare (PDF)' : 'A Nagyterem jegytérképe (PDF)'}</Ext></p>
        </section>
        <section>
          <h2>{ro ? 'Reduceri' : 'Kedvezmények'}</h2>
          <ul>
            <li>{ro ? '75%: elevi, studenți, adulți cu handicap mediu sau ușor' : '75%: diákok, egyetemi hallgatók, közepes vagy enyhe fokban fogyatékos felnőttek'}</li>
            <li>{ro ? '50%: pensionari, veterani și văduve de război' : '50%: nyugdíjasok, háborús veteránok és özvegyek'}</li>
            <li>{ro ? 'Gratuit: copii cu handicap, adulți cu handicap grav sau accentuat și însoțitorii lor; pensionari care au lucrat cel puțin 10 ani în domeniul cultural-artistic' : 'Ingyenes: fogyatékos gyermekek, súlyos vagy kifejezett fokban fogyatékos felnőttek és kísérőik; legalább 10 évet kulturális-művészeti területen dolgozott nyugdíjasok'}</li>
          </ul>
          <p>{ro ? 'Doar la casa de bilete, cu document justificativ, până la ora 13:00 în ziua concertului.' : 'Csak a jegyirodában, igazolással, a hangverseny napján 13 óráig.'}</p>
        </section>
      </div>

      <section className="wrap block" id="preturi">
        <h2>{ro ? 'Prețuri, stagiunea 2026–2027' : 'Jegyárak, 2026–2027-es évad'}</h2>
        <p className="measure">{ro ? 'Prețurile sunt în lei. Categoria fiecărui concert o stabilește Filarmonica; prețul exact apare la casă și pe Eventbook.' : 'Az árak lejben értendők. Az egyes hangversenyek kategóriáját a Filharmónia állapítja meg; a pontos ár a jegyirodában és az Eventbookon látható.'}</p>
        {prices.groups.map((g) => (
          <div key={g.hall.ro} className="table-wrap">
            <table className="prices" role="table">
              <caption>{g.hall[lang]}</caption>
              <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">{ro ? 'Concert' : 'Hangverseny'}</th><th role="columnheader" scope="col">{ro ? 'Locuri' : 'Helyek'}</th>{cols.map((c) => <th key={c} role="columnheader" scope="col" className="num">{c}</th>)}</tr></thead>
              {(g.rows as PriceRow[]).map((r) => {
                const lines = (['a', 'b', 'one'] as const).filter((k) => r[k])
                return (
                  <tbody key={r.ro} role="rowgroup">
                    {lines.map((k, i) => (
                      <tr key={k} role="row">
                        {i === 0 && <th role="rowheader" scope="rowgroup" rowSpan={lines.length}>{r[lang]}</th>}
                        <td role="cell">{seat[k]}</td>
                        {r[k]!.map((v, j) => <td key={j} role="cell" className="num">{n(v)}</td>)}
                      </tr>
                    ))}
                  </tbody>
                )
              })}
            </table>
          </div>
        ))}
        <p className="aside-note">
          {ro ? '* și adulți cu handicap mediu sau ușor. ** și veterani și văduve de război. Sursa: ' : '* és közepes vagy enyhe fokban fogyatékos felnőttek. ** és háborús veteránok, özvegyek. Forrás: '}
          <Ext to={prices.pdf} lang={lang}>{ro ? prices.source : 'Maros Megye Tanácsának 94. számú határozata, 2026. július 30.'}</Ext>.
        </p>
      </section>

      <section className="visit">
        <div className="wrap visit-grid">
          <div>
            <h2>{ro ? 'În ziua concertului' : 'A hangverseny napján'}</h2>
            <dl className="facts">
              <div><dt>{ro ? 'Veniți la timp' : 'Érkezzen időben'}</dt><dd>{ro ? 'După ora de începere nu se mai intră în sală. Cine întârzie își ocupă locul la pauză.' : 'A kezdés után a terembe nem lehet belépni. A később érkezők a szünetben foglalhatják el helyüket.'}</dd></div>
              <div><dt>{ro ? 'Copii' : 'Gyermekek'}</dt><dd>{ro ? 'Copiii sub 6 ani intră doar la concertele pentru copii. Peste 6 ani, fiecare copil are nevoie de bilet.' : '6 év alatti gyermekek csak a gyermekhangversenyeken vehetnek részt. 6 év felett minden gyermeknek jegy szükséges.'}</dd></div>
              <div><dt>{ro ? 'Telefon și fotografii' : 'Telefon, fényképezés'}</dt><dd>{ro ? 'Telefonul rămâne închis pe durata concertului. Fotografierea și filmarea sunt interzise fără acordul conducerii.' : 'A hangverseny alatt a telefon használata tilos, fényképezni és filmezni csak a vezetőség engedélyével szabad.'}</dd></div>
              <div><dt>{ro ? 'Mâncare, băuturi' : 'Étel, ital'}</dt><dd>{ro ? 'Nu sunt permise în sălile de concert.' : 'A hangversenytermekbe nem vihető be.'}</dd></div>
              <div><dt>{ro ? 'Concert anulat' : 'Elmaradt hangverseny'}</dt><dd>{ro ? 'Biletele se rambursează pentru concertele anulate sau reprogramate. Cele cumpărate cu numerar, la casă, pe baza biletului original; cele plătite cu cardul sau online, după regulile operatorului de vânzare.' : 'A törölt vagy elhalasztott hangversenyek jegyeit visszatérítik; a készpénzzel vásároltakat a jegyirodában, az eredeti jeggyel, a kártyával vagy online fizetetteket a jegyértékesítő szabályai szerint.'}</dd></div>
            </dl>
            <p><Ext to={AUDIENCE_RULES} lang={lang}>{ro ? 'Regulamentul complet privind accesul publicului (PDF)' : 'A teljes szabályzat (PDF, román nyelven)'}</Ext></p>
          </div>
          <Photo name="palat-vitraliu" lang={lang} className="visit-photo" sizes="(min-width: 900px) 40vw, 100vw" />
        </div>
      </section>

      <section className="wrap block block-last getting" id="acces">
        <Photo name="palat-fatada" lang={lang} sizes="(min-width: 900px) 50vw, 100vw" />
        <div>
          <h2>{ro ? 'Unde ne găsiți' : 'Hol talál minket'}</h2>
          <p>{ro ? 'Filarmonica și ambele săli de concert sunt în Palatul Culturii, Piața Victoriei nr. 1, Târgu Mureș.' : 'A Filharmónia és mindkét hangversenyterem a Kultúrpalotában található, Marosvásárhely, Győzelem tér 1.'}</p>
          <p><Ext to={MAP} lang={lang}>{ro ? 'Palatul Culturii pe hartă' : 'A Kultúrpalota a térképen'}</Ext></p>
          <h3>{ro ? 'Acces pentru persoane cu dizabilități' : 'Akadálymentes megközelítés'}</h3>
          <p>{ro ? 'Persoanele cu dizabilități locomotorii au acces la locurile de la parterul Sălii mari. Intrarea se face pe rampa din clădirea Bibliotecii Județene Mureș, strada George Enescu nr. 2. Anunțați din timp personalul de pază al Palatului Culturii.' : 'A Nagyterem földszinti helyei mozgáskorlátozottak számára is megközelíthetők a Maros Megyei Könyvtár épületének rámpáján, George Enescu utca 2. Kérjük, előre értesítse a Kultúrpalota biztonsági személyzetét.'}</p>
          <p className="placeholder">{ro ? 'De completat: parcare și transport public. Site-ul actual nu le menționează.' : 'Kiegészítendő: parkolás és tömegközlekedés. A jelenlegi oldal nem említi.'}</p>
          <p><a className="more" href={href('contact', lang)}>{ro ? 'Contact' : 'Kapcsolat'}</a></p>
        </div>
      </section>
    </>
  )
}
