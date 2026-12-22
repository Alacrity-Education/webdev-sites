import type { ReactNode } from 'react'

import { city, mails, places, type PhoneKey } from '@content/contact'
import { Gap, Head, Mail, Out, Tel } from '@/components/Bits'
import { Status } from '@/components/Status'
import { NAMES } from '@/site/names'
import { href, pick, type Lang, type PageKey } from '@/site/routes'

const IMG = 'https://autosport-service.ro/kepek/'

export const Hours = ({ lang }: { lang: Lang }) => {
  const x = pick(lang)
  return (
    <dl className="hours">
      <div><dt>{x('Luni – vineri', 'Hétfő – péntek')}</dt><dd>8:00–16:00</dd></div>
      <div><dt>{x('Sâmbătă, duminică', 'Szombat, vasárnap')}</dt><dd>{x('închis', 'zárva')}</dd></div>
    </dl>
  )
}

/** The box beside every service page: whom to call, when and where. */
const Call = ({ lang, to = 'service', title }: { lang: Lang; to?: PhoneKey; title: string }) => {
  const x = pick(lang)
  return (
    <aside className="call-box" id={to === 'itp' ? 'programare' : undefined}>
      <h2>{title}</h2>
      <p><Tel to={to} className="big" /></p>
      <p><Mail to={mails.service} /></p>
      <h3>{x('Programul service-⁠ului', 'A szerviz nyitvatartása')}</h3>
      <Hours lang={lang} />
      <p><Status lang={lang} /></p>
      <p>{places.service.street[lang]}, {city[lang]}<br /><Out to={places.service.map} lang={lang}>{x('Vezi pe hartă', 'Térképen')}</Out></p>
    </aside>
  )
}

export const SERVICES: PageKey[] = ['mechanics', 'electrics', 'body', 'itp', 'tyres']
export const SHORT: Partial<Record<PageKey, { ro: string; hu: string }>> = {
  mechanics: { ro: 'Distribuție, frâne, suspensie, transmisie manuală, revizii', hu: 'Vezérlés, fékek, futómű, mechanikus váltó, olajcsere' },
  electrics: { ro: 'Diagnoză, baterie, alternator, faruri, aer condiționat, alarme', hu: 'Hibakód-olvasás, akkumulátor, generátor, fényszóró, klíma, riasztó' },
  body: { ro: 'Reparații de caroserie și vopsire cu sisteme Standox', hu: 'Karosszériajavítás és fényezés Standox anyagokkal' },
  itp: { ro: 'Autoturisme, tractoare, remorci fără sistem de frânare', hu: 'Személyautók, traktorok, fékrendszer nélküli utánfutók' },
  tyres: { ro: 'Roți, anvelope și reglarea direcției', hu: 'Kerekek, gumik és futómű-beállítás' },
}
export const ServiceList = ({ lang }: { lang: Lang }) => (
  <ul className="rows">
    {SERVICES.map((k) => (
      <li key={k}><a href={href(k, lang)}><strong>{NAMES[k][lang]}</strong><span>{SHORT[k]![lang]}</span></a></li>
    ))}
  </ul>
)

export function Service({ lang }: { lang: Lang }) {
  const x = pick(lang)
  return (
    <>
      <Head lang={lang} title={x('Service partener ACC', 'ACC partner szerviz')}>
        <p className="lead">{x('Un service individual înființat în 1991, partener Auto Check Center, pentru toate tipurile de mașini.', '1991-ben alapított független szerviz, Auto Check Center partner, minden járműtípushoz.')}</p>
      </Head>
      <div className="wrap section with-aside">
        <div>
          <h2>{x('Ce lucrări facem', 'Amit vállalunk')}</h2>
          <ServiceList lang={lang} />
          <div className="acc">
            <img src={`${IMG}acc1.jpg`} width={719} height={524} alt="Auto Check Center Partner" loading="lazy" />
            <p>{x('Autosport este service partener Auto Check Center (ACC).', 'Az Autosport az Auto Check Center (ACC) partnerszervize.')}</p>
          </div>
          <h2 id="promotii">{x('Promoții', 'Promóciók')}</h2>
          <Gap lang={lang}>{x('promoțiile actuale. Pagina oficială nu conținea nicio ofertă la 22 decembrie 2026.', 'az aktuális akciók. A hivatalos oldalon 2026. december 22-én nem szerepelt ajánlat.')}</Gap>
        </div>
        <aside className="call-box">
          <h2>{x('Sunați la service', 'Hívja a szervizt')}</h2>
          <p><Tel to="service" className="big" /></p>
          <p>{x('sau', 'vagy')} <Tel to="service2" /></p>
          <p><Mail to={mails.service} /></p>
          <h3>{x('Program', 'Nyitvatartás')}</h3>
          <Hours lang={lang} />
          <p><Status lang={lang} /></p>
          <p>{places.service.street[lang]}, {city[lang]}<br /><Out to={places.service.map} lang={lang}>{x('Vezi pe hartă', 'Térképen')}</Out></p>
        </aside>
      </div>
    </>
  )
}

const Page = ({ lang, page, lead, title, children }: { lang: Lang; page: PageKey; lead: string; title?: string; children: ReactNode }) => (
  <>
    <Head lang={lang} trail={['service']} title={title ?? NAMES[page][lang]}><p className="lead">{lead}</p></Head>
    <div className="wrap section with-aside">
      <div className="prose">{children}</div>
      {page === 'itp'
        ? <Call lang={lang} to="itp" title={pick(lang)('Programare la ITP', 'Előjegyzés műszaki vizsgára')} />
        : <Call lang={lang} title={pick(lang)('Sunați la service', 'Hívja a szervizt')} />}
    </div>
  </>
)

const Items = ({ list }: { list: string[] }) => <ul>{list.map((i) => <li key={i}>{i}</li>)}</ul>

export const Mechanics = ({ lang }: { lang: Lang }) => lang === 'ro' ? (
  <Page lang={lang} page="mechanics" lead="Distribuție, frâne, suspensie, transmisie și revizii pentru toate mărcile.">
    <h2>Distribuție, diagnosticare motor, reparații</h2>
    <p>Kitul de distribuție se schimbă preventiv. Dacă cureaua uzată se rupe, motorul poate fi distrus parțial sau total: supape îndoite, pistoane sparte, chiar bloc fisurat. Repararea lor costă mult mai mult decât schimbarea kitului.</p>
    <h2>Frâne, sistem de rulare, suspensie</h2>
    <p>Diagnosticăm și reparăm. Recomandăm verificarea anuală a sistemului de frânare și înlocuirea pieselor uzate.</p>
    <Items list={['Plăcuțele de frână se înlocuiesc când materialul de fricțiune ajunge la circa 2 mm.', 'Lichidul de frână se înlocuiește cam o dată la doi ani sau la circa 60.000 km.', 'Amortizoarele uzate cresc distanța de frânare și riscul de acvaplanare.']} />
    <h2>Reparații transmisie</h2>
    <p>Reparăm transmisii manuale. Recomandăm verificarea și schimbul periodic al uleiului din transmisie.</p>
    <h2>Revizii și întrețineri periodice</h2>
    <p>Uleiul se schimbă împreună cu filtrele de ulei, aer și combustibil la fiecare 10.000 km sau mai mult, în funcție de motor și de producător, și obligatoriu la 12 luni. Facem revizii periodice la toate mărcile.</p>
  </Page>
) : (
  <Page lang={lang} page="mechanics" lead="Vezérlés, fékek, futómű, sebességváltó és időszakos szervizelés minden típusú gépkocsihoz.">
    <h2>Vezérlés, motordiagnosztika, motorjavítás</h2>
    <p>Az elhasználódott vezérműszíj elszakadása súlyos motorkárosodáshoz vezethet: törött dugattyúk, elgörbült szelepek, sérült hengerfej, extrém esetben repedt motorblokk. Ezek javítása többszörösen meghaladja egy teljes vezérléscsere árát.</p>
    <h2>Fékek, futóművek, lengéscsillapítók</h2>
    <p>Teljes körűen átvizsgáljuk a fékrendszert, a segédrendszereket is (ABS, ESP, ASR), és ellenőrizzük a fékfolyadék forráspontját, a féktárcsákat és a fékbetéteket.</p>
    <Items list={['A 2 mm-nél kopottabb fékbetétek azonnali cseréjét javasoljuk.', 'A fékolaj cseréjét kétévente vagy 60 000 km-enként ajánljuk.', 'A rosszul beállított futómű hosszabb fékutat és egyenetlen gumikopást okoz.']} />
    <h2>Sebességváltók javítása</h2>
    <p>Mechanikus sebességváltókat javítunk és újítunk fel. Javasoljuk a váltó olajszintjének időszakos ellenőrzését.</p>
    <h2>Időszakos szervizelés, olajcsere</h2>
    <p>A motorolaj, valamint az olaj-, levegő- és üzemanyagszűrők cseréjét 10–15 000 km-enként vagy évente legalább egyszer ajánljuk. A gyakoriság típustól, modelltől és igénybevételtől függ.</p>
  </Page>
)

export const Electrics = ({ lang }: { lang: Lang }) => {
  const x = pick(lang)
  return (
    <Page lang={lang} page="electrics" lead={x('Reparații electrice, diagnoză computerizată și aer condiționat.', 'Villamossági javítások, hibakód-olvasás és klímakarbantartás.')}>
      <h2>{x('Executăm', 'Vállaljuk')}</h2>
      <Items list={x(
        ['reparații la electromotoare și alternatoare', 'reparații la bord și la instalația electrică', 'diagnoză computerizată și ștergerea erorilor', 'testarea și înlocuirea bateriei', 'reparația și reglajul farurilor, înlocuirea becurilor', 'reparații la închiderea centralizată și geamurile electrice', 'reparația și dezinfectarea aerului condiționat, încărcarea cu freon', 'alarme și sisteme de securitate auto'],
        ['önindítók, generátorok javítása', 'világítás, visszajelzők, műszerfalak javítása', 'fedélzeti komputerek hibakódjainak olvasása és törlése', 'akkumulátorok tesztelése, cseréje', 'fényszórók beállítása, javítása', 'központi zárak, elektromos ablakemelők javítása', 'klímaberendezések karbantartása, fertőtlenítése, javítása', 'riasztók beszerelése, javítása'],
      )} />
      <figure className="tool">
        <img src={`${IMG}freon.png`} width={400} height={455} alt={x('Aparat Bosch pentru aerul condiționat', 'Bosch klímaszerviz-készülék')} loading="lazy" />
        <img src={`${IMG}injection%20cleaner.jpg`} width={197} height={330} alt={x('Aparat Liqui Moly pentru curățarea injecției', 'Liqui Moly injektortisztító készülék')} loading="lazy" />
        <figcaption>{x('Aparate prezentate de service: aer condiționat (Bosch) și curățarea injecției (Liqui Moly).', 'A szerviz által bemutatott készülékek: klíma (Bosch) és injektortisztítás (Liqui Moly).')}</figcaption>
      </figure>
    </Page>
  )
}

export const Body = ({ lang }: { lang: Lang }) => {
  const x = pick(lang)
  return (
    <Page lang={lang} page="body" lead={x('De la zgârieturi mici până la mașini accidentate.', 'A legkisebb horzsolásoktól a nagyobb balesetekig.')}>
      <p>{x('Reparăm caroserii și vopsim cu sisteme de vopsele profesionale Standox. Reparate la timp, părțile ruginite nu mai trebuie înlocuite.', 'Karosszériát javítunk, és minőségi Standox anyagokkal fényezünk. Az időben elvégzett rozsdamentesítés megelőzi az elemek cseréjét.')}</p>
      <figure><img src={`${IMG}standoxxx.jpg`} width={1600} height={600} alt={x('Rafturi cu vopsele Standox și mostre de culoare', 'Polcok Standox festékekkel és színmintákkal')} /></figure>
      <h2>{x('Cum se vopsește o mașină', 'A festés folyamata')}</h2>
      <ol className="steps">
        {x(
          [['Evaluare', 'Stabilim împreună ce doriți și ce reparații cere starea mașinii.'], ['Pregătire', 'Cea mai importantă etapă: de ea depind aspectul și durata vopselei. Părțile foarte corodate se schimbă.'], ['Chit și șlefuire', 'Mașina primește un strat subțire de chit primer, apoi este șlefuită din nou.'], ['Vopsire', 'Se face în cuptorul de vopsit.'], ['Lac și uscare', 'La final se aplică lacul și mașina se usucă.']],
          [['Állapotfelmérés', 'Az Ön igényei és az autó állapota alapján eldöntjük, milyen munkára van szükség.'], ['Előkészítés', 'A minőségi festés egyik legfontosabb lépése. Az erősen korrodált részeket érdemes kicserélni.'], ['Alapozás és csiszolás', 'A karosszéria alapozó kittréteget kap, majd újra csiszoljuk.'], ['Fényezés', 'Festőkamrában, megfelelő hőmérsékleten.'], ['Lakkozás és szárítás', 'Ez az utolsó fázis.']],
        ).map(([a, b]) => <li key={a}><strong>{a}</strong> {b}</li>)}
      </ol>
    </Page>
  )
}

export const Itp = ({ lang }: { lang: Lang }) => {
  const x = pick(lang)
  return (
    <Page lang={lang} page="itp" title={x('ITP: inspecția tehnică periodică', 'Műszaki vizsga (ITP)')} lead={x('Cu programare la telefon, fără timp de așteptare.', 'Előjegyzéssel, várakozási idő nélkül.')}>
      <h2>{x('Ce vehicule verificăm', 'Milyen járműveket vizsgáztatunk')}</h2>
      <Items list={x(['autoturisme', 'tractoare', 'remorci fără sistem de frânare'], ['személyautók', 'traktorok', 'fékrendszer nélküli utánfutók'])} />
      <h2>{x('Ce se verifică', 'A vizsga menete')}</h2>
      <Items list={x(
        ['identificarea vehiculului: seriile de caroserie și motor', 'aspectul general: urme de accident, echiparea conform CIV', 'frânele', 'noxele', 'farurile, instalațiile electrice și sonore', 'jocurile', 'fotografierea', 'introducerea datelor în sistem', 'eliberarea documentelor'],
        ['a jármű azonosítása: karosszéria- és motorszám', 'általános külalak: horpadások, sérülések, korrózió', 'fékek', 'kipufogógázok', 'világító, fény- és hangjelző berendezések', 'futómű, lengéscsillapítók', 'a jármű fotózása', 'az adatok rendszerbe vezetése', 'az autó dokumentumainak frissítése'],
      )} />
      <h2>{x('Pregătirea mașinii', 'Felkészítés a vizsgára')}</h2>
      <p>{x('Puteți cere pregătirea mașinii pentru ITP chiar la Autosport.', 'Szervizünkben helyben átvizsgáljuk a járművet, elvégezzük a szükséges javításokat, majd a hatósági vizsgáztatást is.')}</p>
      <h2>{x('Vă reamintim când expiră', 'Értesítjük a lejáratról')}</h2>
      <p>{x('Înregistrăm perioada de valabilitate a ITP-⁠ului și vă anunțăm înainte să expire.', 'Rögzítjük a következő lejárati időpontot, és közeledtével értesítjük Önt.')}</p>
      <Gap lang={lang}>{x('tariful ITP și programul stației, dacă diferă de cel al service-⁠ului. Nu sunt publicate pe site-⁠ul oficial.', 'a vizsga díja és a vizsgaállomás nyitvatartása, ha eltér a szervizétől. A hivatalos oldalon nem szerepelnek.')}</Gap>
    </Page>
  )
}

export const Tyres = ({ lang }: { lang: Lang }) => {
  const x = pick(lang)
  return (
    <Page lang={lang} page="tyres" lead={x('Anvelopele țin mașina pe drum. Verificați-⁠le adâncimea și direcția.', 'A gumi tartja az úton az autót. Ellenőriztesse a profilmélységet és a futóművet.')}>
      <h2>{x('Adâncimea minimă a profilului', 'Minimális profilmélység')}</h2>
      <dl className="depths">
        <div><dt>1,6 mm</dt><dd>{x('minimul legal', 'a törvényi minimum')}</dd></div>
        <div><dt>3 mm</dt><dd>{x('recomandat vara', 'nyári gumira ajánlott')}</dd></div>
        <div><dt>4 mm</dt><dd>{x('recomandat iarna', 'téli gumira ajánlott')}</dd></div>
      </dl>
      <p>{x('Sub 2 mm anvelopele devin din ce în ce mai nesigure. Uzura crește riscul de acvaplanare și slăbește frânarea.', '2 mm alatt a gumik egyre megbízhatatlanabbak. A kopott gumi megnöveli a fékutat, különösen vizes, csúszós felületen.')}</p>
      <h2>{x('Reglarea direcției', 'Futómű-beállítás')}</h2>
      <p>{x('Previne uzura prematură a anvelopelor. O recomandăm de fiecare dată când cumpărați un set nou sau treceți de la anvelope de iarnă la anvelope de vară și invers.', 'Megelőzi az abroncsok rendellenes kopását. Új abroncsok vásárlása és a téli-nyári csere után mindig ajánljuk.')}</p>
      <figure className="tool">
        <img src="/images/echilibrare-roti.webp" width={450} height={600} alt={x('Mașină de echilibrat roți', 'Kerékkiegyensúlyozó gép')} loading="lazy" />
        <img src="/images/dejantare-anvelope.webp" width={312} height={600} alt={x('Mașină de montat și demontat anvelope', 'Gumiszerelő gép')} loading="lazy" />
        <figcaption>{x('Mașina de echilibrat roți și cea de montat anvelope, prezentate de service.', 'A szerviz által bemutatott kerékkiegyensúlyozó és gumiszerelő gép.')}</figcaption>
      </figure>
    </Page>
  )
}
