import { bits, CallButtons, Mail, type PageDef, Pic, Tel } from '@/components/Bits'

import { startingWith } from './photos'
import type { PageId } from './routes'
import { PHONES, PRIVACY } from './site'

const { L, Dated, Gap, Photos, Beside, Address, Card, Row } = bits('ro')

const Places = () => (
  <ul className="cards">
    <Card to="casaSagului" photo="casaSagului" title="Casa funerară Calea Șagului">
      <p>Două săli de priveghi și recepție.</p>
      <p>Blvd. 16 Decembrie 1989 nr.&nbsp;75, vizavi de cimitir</p>
    </Card>
    <Card to="casaEroilor" photo="casaEroilor" title="Casa funerară din Cimitirul Eroilor">
      <p>O sală la parter și una la etaj.</p>
      <p>Calea Sever Bocu nr.&nbsp;25 (Calea Lipovei)</p>
    </Card>
    <Card to="sali" photo="salaStuparilor" title="Sala de priveghi din Cimitirul Stuparilor">
      <p>O sală, chiar în cimitir.</p>
      <p>Strada Stuparilor</p>
    </Card>
  </ul>
)

export const ro: Record<PageId, PageDef> = {
  home: {
    title: 'Servicii funerare în Timișoara', nav: 'Acasă', src: '', mod: '2015-05-11',
    desc: 'Servicii funerare DenisAlex, Timișoara: 0722 607 548 și 0740 244 469. Acte, transport, săli de priveghi, capele și înmormântare.',
    lead: <>„În cazul unui deces, este suficient să ne dați un telefon, iar de restul ne vom ocupa noi.”</>,
    body: (
      <>
        <section className="wrap section">
          <h2>De ce ne ocupăm după ce sunați</h2>
          <p className="intro">Totul, de la actele necesare până la înmormântare. Dumneavoastră puteți rămâne lângă familie.</p>
          <ul className="rows">
            <Row to="acte" title="Actele">Obținem noi actele, inclusiv prin medic constatator, sau vă îndrumăm dacă vreți să mergeți singuri.</Row>
            <Row to="transport" title="Transportul">De la spital sau de acasă, la cimitir, la capelă ori la casa funerară. Și în străinătate.</Row>
            <Row to="sali" title="Priveghiul">Săli de priveghi și capele în Timișoara, cu capac frigorific și aer condiționat în săli.</Row>
            <Row to="alte" title="Înmormântarea">Îmbălsămare, cosmetică, înhumare, colivă și organizarea parastaselor.</Row>
          </ul>
          <p className="small">După paginile firmei despre servicii, din 2011 și 2014. Actele cerute se pot schimba: întrebați la telefon.</p>
        </section>
        <section className="band">
          <div className="wrap section">
            <h2>Unde puteți sta la priveghi</h2>
            <Places />
            <p className="after">Persoana decedată poate fi depusă și la una dintre <L to="capele">capelele din Cimitirul Eroilor sau Cimitirul Stuparilor</L>.</p>
          </div>
        </section>
        <section className="wrap section">
          <h2>Ce puteți alege</h2>
          <ul className="cards">
            <Card to="sicrie" photo="sagului15" title="Sicrie și accesorii"><p>Sicrie din brad, fag, stejar și alte esențe, cu accesorii din bronz sau plastic.</p></Card>
            <Card to="flori" photo="flori_funeral_flowers" title="Aranjamente florale"><p>Jerbe, coroane și buchete, pentru buget redus sau din gama de lux.</p></Card>
            <Card to="monumente" photo="m2_p1010014" title="Monumente funerare"><p>Granit, marmură sau mozaic. Telefon pentru monumente: <Tel n={PHONES.monuments[0]} /></p></Card>
          </ul>
        </section>
        <section className="band">
          <div className="wrap section pair">
            <div>
              <h2>Cum lucrăm</h2>
              <p className="quote">„Vom fi cât mai discreți și ne vom implica atât cât va fi nevoie.”</p>
              <p>Echipa respectă deciziile familiei, tradiția și obiceiurile ei.</p>
            </div>
            <div>
              <h2>Prețuri</h2>
              <Gap>Site-ul firmei nu publică prețuri. Întrebați la telefon ce cuprinde oferta și cât costă, înainte de a decide.</Gap>
              <CallButtons numbers={PHONES.funeral} lang="ro" />
            </div>
          </div>
        </section>
      </>
    ),
  },

  casa: {
    title: 'Casa funerară', nav: 'Casa funerară', src: 'casa-funerara/', mod: '2014-07-12',
    desc: 'Casele funerare și sălile de priveghi DenisAlex din Timișoara: Calea Șagului, Cimitirul Eroilor și Cimitirul Stuparilor.',
    lead: 'Trei locuri în Timișoara unde familia poate sta la priveghi.',
    body: <div className="wrap section"><Places /><p className="after">Vedeți și <L to="sali">cum sunt dotate sălile</L> și <L to="capele">ce acte sunt necesare pentru capelă</L>.</p></div>,
  },
  casaSagului: {
    title: 'Casa funerară Calea Șagului', nav: 'Calea Șagului', src: 'casa-funerara/casa-funerara-calea-sagului/', mod: '2022-04-29',
    desc: 'Casa funerară Calea Șagului, Timișoara: două săli de priveghi, recepție, capac frigorific. Blvd. 16 Decembrie 1989 nr. 75.',
    lead: 'Două săli de priveghi, vizavi de cimitirul din Calea Șagului.',
    body: (
      <>
        <div className="wrap section">
          <Beside photo="casaSagului">
            <h2>Ce găsiți aici</h2>
            <ul>
              <li>două săli de priveghi, cu climatizare, canapele din piele și măsuțe</li>
              <li>două spații pentru persoana decedată, despărțite de săli printr-o vitrină, cu catafalc din granit și vaze din bronz pentru flori</li>
              <li>recepție cu canapele și cafea</li>
              <li>capac frigorific pentru cei care închiriază una dintre săli</li>
            </ul>
            <p>Tot aici puteți vedea <L to="sicrie">sicrie</L>, <L to="accesorii">accesorii</L>, <L to="monumente">monumente din granit și marmură</L> și <L to="flori">aranjamente florale</L>.</p>
            <h2>Adresa</h2>
            <Address at="sagului" />
          </Beside>
        </div>
        <section className="band"><div className="wrap section"><h2>Fotografii</h2><Photos ids={['sagului01', 'sagului02', 'sagului04', 'sagului10', 'sagului13', 'sagului14', 'sagului15', 'casaSaguluiNoapte']} /></div></section>
      </>
    ),
  },
  casaEroilor: {
    title: 'Casa funerară din Cimitirul Eroilor', nav: 'Cimitirul Eroilor', src: 'casa-funerara/cimitirul-eroilor/', mod: '2014-08-05',
    desc: 'Casa funerară din Cimitirul Eroilor, Timișoara: sală de priveghi la parter și la etaj, climatizare, capace frigorifice.',
    lead: 'O sală de priveghi la parter și una la etaj, chiar în cimitir.',
    body: (
      <>
        <div className="wrap section">
          <Beside photo="casaEroilor">
            <h2>Ce găsiți aici</h2>
            <ul>
              <li>o sală de priveghi la parter, cu separare pentru persoana decedată</li>
              <li>încă o sală la etaj</li>
              <li>aparat automat de cafea</li>
              <li>climatizare</li>
              <li>capace frigorifice, care mențin temperatura constantă</li>
            </ul>
            <p>Casa este disponibilă tuturor celor care vor să stea la priveghi alături de familie și de cei apropiați.</p>
            <h2>Adresa</h2>
            <Address at="eroilor" />
            <p>Pe clădire scrie „Casa Funerară Calea Lipovei”.</p>
          </Beside>
        </div>
        <section className="band"><div className="wrap section"><h2>Fotografii</h2><Photos ids={['eroilorParter1', 'eroilorParter2', 'eroilorEtaj1', 'eroilorEtaj2']} /></div></section>
      </>
    ),
  },
  sali: {
    title: 'Săli de priveghi', nav: 'Săli priveghi', src: 'casa-funerara/sali-de-priveghi/', mod: '2014-07-12',
    desc: 'Săli de priveghi DenisAlex în Timișoara: Cimitirul Stuparilor, Calea Șagului și Cimitirul Eroilor. Dotări și adrese.',
    lead: 'Săli simple și decente, în mai multe locuri din Timișoara.',
    body: (
      <>
        <div className="wrap section">
          <Beside photo="salaStuparilor">
            <h2>Fiecare sală are</h2>
            <ul><li>catafalc cu lumini</li><li>aer condiționat</li><li>capac frigorific</li><li>încălzire</li></ul>
            <h2>Unde sunt sălile</h2>
            <ul>
              <li>Cimitirul Stuparilor: o sală (în fotografii)</li>
              <li><L to="casaSagului">Casa funerară Calea Șagului</L>: două săli, vizavi de cimitir</li>
              <li><L to="casaEroilor">Casa funerară din Cimitirul Eroilor</L>: o sală la parter și una la etaj</li>
            </ul>
            <p>Vă putem îndruma și spre una dintre <L to="capele">capelele noastre</L>.</p>
          </Beside>
        </div>
        <section className="band"><div className="wrap section"><h2>Sala din Cimitirul Stuparilor</h2><Photos ids={['priveghiStuparilor1', 'priveghiStuparilor2']} /><div className="after"><Address at="stuparilor" /></div></div></section>
      </>
    ),
  },

  cimitire: {
    title: 'Cimitire', nav: 'Cimitire', src: 'cimitire/', mod: '2011-05-07',
    desc: 'Servicii DenisAlex în cimitirele Eroilor, Stuparilor și Calea Șagului din Timișoara: ce oferim în fiecare.',
    lead: 'Servicii și lucrări funerare în trei cimitire din Timișoara.',
    body: (
      <div className="wrap section">
        <ul className="rows rows-3">
          <Row to="cimEroilor" title="Cimitirul Eroilor">Locuri de veci, trei capele, monumente, înhumări și îngrijirea mormintelor.</Row>
          <Row to="cimStuparilor" title="Cimitirul Stuparilor">Un cimitir liniștit, cu locuri de veci, capelă și sală de priveghi.</Row>
          <Row to="cimSagului" title="Cimitirul Calea Șagului">Lucrări, cavouri și monumente. Nu mai avem cimitirul în concesiune, dar lucrăm aici.</Row>
        </ul>
        <p className="after">Pentru locuri de veci, sunați sau veniți la noi. Pe site nu este publicat ce locuri sunt disponibile.</p>
      </div>
    ),
  },
  cimEroilor: {
    title: 'Cimitirul Eroilor', nav: 'Cimitirul Eroilor', src: 'cimitire/cimitirul-eroilor/', mod: '2012-02-23',
    desc: 'Cimitirul Eroilor din Timișoara: locuri de veci, trei capele, monumente, înhumări, deshumări și îngrijirea mormintelor.',
    lead: '„Poate cel mai reprezentativ cimitir al orașului Timișoara.”',
    body: (
      <div className="wrap section">
        <Beside photo="birou">
          <h2>Ce vă putem oferi aici</h2>
          <ul>
            <li>locuri de veci</li>
            <li>construcții și <L to="monumente">monumente funerare</L></li>
            <li>trei <L to="capele">capele</L></li>
            <li>înhumări și deshumări</li>
            <li>îngrijirea mormintelor</li>
            <li><L to="casaEroilor">casă funerară cu două săli de priveghi</L></li>
          </ul>
          <h2>Despre cimitir</h2>
          <p>Aici sunt înmormântați eroi, pictori, actori de teatru și film, poeți și scriitori.</p>
          <p>Tot aici se află monumentul ridicat în memoria celor căzuți în Revoluția din 1989, de asociația „Memorialul Revoluției 16-22 Decembrie 1989”. Complexul a fost construit între 1990 și 1999. În fața lui arde o flacără.</p>
          <h2>Adresa</h2>
          <Address at="eroilor" />
        </Beside>
      </div>
    ),
  },
  cimStuparilor: {
    title: 'Cimitirul Stuparilor', nav: 'Cimitirul Stuparilor', src: 'cimitire/cimitirul-stuparilor/', mod: '2012-02-24',
    desc: 'Cimitirul Stuparilor din Timișoara: locuri de veci, monumente, capelă, sală de priveghi și îngrijirea mormintelor.',
    lead: 'Un cimitir liniștit, fără niciun drum circulat intens în apropiere.',
    body: (
      <div className="wrap section">
        <Beside photo="capelaStuparilor">
          <h2>Ce vă putem oferi aici</h2>
          <ul>
            <li>locuri de veci</li>
            <li><L to="monumente">monumente funerare</L> din granit, marmură sau mozaic</li>
            <li><L to="capele">capelă</L></li>
            <li><L to="sali">sală de priveghi</L></li>
            <li>înhumări, deshumări, cavouri</li>
            <li>îngrijirea mormintelor</li>
          </ul>
          <p>Pe pagina din 2012, firma scrie că a preluat cimitirul în concesiune. Pentru situația de azi, întrebați la telefon.</p>
          <h2>Adresa</h2>
          <Address at="stuparilor" />
        </Beside>
      </div>
    ),
  },
  cimSagului: {
    title: 'Cimitirul Calea Șagului', nav: 'Cimitirul Calea Șagului', src: 'cimitire/cimitirul-calea-sagului/', mod: '2024-10-28',
    desc: 'Lucrări funerare în Cimitirul Calea Șagului, Timișoara: cavouri, monumente, cripte și cruci din granit, marmură sau mozaic.',
    lead: 'Am avut cimitirul în concesiune. Acum nu îl mai avem, dar oferim în continuare servicii aici.',
    body: (
      <div className="wrap section prose">
        <h2>Lucrări pe care le putem face</h2>
        <ul>
          <li>lucrări funerare de suprafață și în subteran</li>
          <li>cavouri și gropi zidite</li>
          <li><L to="monumente">monumente funerare</L> și cripte din mozaic, marmură sau granit</li>
          <li>cruci din mozaic, marmură sau granit</li>
        </ul>
        <p>Lucrările pot fi pentru una, două sau mai multe persoane. La cele din granit puteți alege culoarea.</p>
        <h2>Locuri de veci</h2>
        <p>Este probabil cel mai mare cimitir din Timișoara și cel mai aglomerat, iar locurile de veci se găsesc tot mai greu.</p>
        <p>Casa funerară de vizavi are două săli de priveghi: <L to="casaSagului">Casa funerară Calea Șagului</L>.</p>
      </div>
    ),
  },

  articole: {
    title: 'Articole funerare', nav: 'Articole', src: 'articole-funerare/despre-articolele/', mod: '2011-05-10',
    desc: 'Articole funerare DenisAlex, Timișoara: sicrie, accesorii, aranjamente florale, lumânări, prosoape, colaci și colivă.',
    lead: 'Sicrie, accesorii, flori și cele necesare după tradiție.',
    body: (
      <>
        <div className="wrap section">
          <ul className="cards">
            <Card to="sicrie" photo="sagului15" title="Sicrie"><p>Modele cu patru, șase sau opt colțuri, din mai multe esențe de lemn.</p></Card>
            <Card to="accesorii" photo="felinar1" contain title="Accesorii funerare"><p>Crucifixe, vaze, candele, felinare, mânere, rame și litere.</p></Card>
            <Card to="flori" photo="flori_funeral_flowers" title="Aranjamente florale"><p>Jerbe, coroane și buchete.</p></Card>
          </ul>
        </div>
        <section className="band"><div className="wrap section prose">
          <h2>Tot de la noi puteți lua</h2>
          <ul>
            <li>baticuri și eșarfe de doliu</li>
            <li>lumânări mici și mari, candele</li>
            <li>prosoape și batiste</li>
            <li>colaci și colivă</li>
          </ul>
          <h2>Catafalc de închiriat</h2>
          <p>Pentru cei care doresc, închiriem catafalc.</p>
        </div></section>
      </>
    ),
  },
  accesorii: {
    title: 'Accesorii funerare', nav: 'Accesorii funerare', src: 'articole-funerare/accesorii-funerare/', mod: '2011-05-10',
    desc: 'Accesorii funerare din bronz, marmură, granit și plastic, la DenisAlex Timișoara: crucifixe, vaze, candele, felinare, litere.',
    lead: 'Din import și din producție autohtonă: bronz, marmură, granit și material plastic.',
    body: (
      <div className="wrap section">
        <p className="intro">Mai jos sunt câteva dintre produse. Mai multe găsiți la Cimitirul Eroilor, la Cimitirul Stuparilor și la casa funerară. Pentru preț și disponibilitate, sunați.</p>
        <div className="goods">
          {([['Crucifixe', 'crucifix'], ['Vaze din bronz', 'vazaBronz'], ['Icoane din bronz', 'icoana'], ['Candele din bronz', 'candela'], ['Mânere din bronz', 'maner'], ['Rame din bronz pentru fotografii', 'rama'], ['Felinare din bronz', 'felinar'], ['Vaze din marmură', 'vazaMarmura'], ['Litere și cifre, din bronz sau ceramică', 'litere']] as const).map(([name, key]) => (
            <section key={key}><h2>{name}</h2><Photos small contain ids={startingWith(key)} /></section>
          ))}
          <section><h2>Fotoceramică</h2><p>Fotografii imprimate pe ceramică, de diferite dimensiuni și modele, color sau alb-negru.</p></section>
        </div>
      </div>
    ),
  },
  flori: {
    title: 'Aranjamente florale', nav: 'Aranjamente florale', src: 'articole-funerare/aranjamente-florale/', mod: '2011-05-10',
    desc: 'Jerbe, coroane și buchete funerare la DenisAlex, Timișoara. Modele în fotografii; prețul se află la telefon.',
    lead: 'Jerbe, coroane și buchete, în funcție de bugetul dumneavoastră.',
    body: (
      <>
        <div className="wrap section">
          <ul className="rows rows-3">
            <li><h3>Jerbe</h3><p>Cele mai mari aranjamente, așezate de obicei pe sicriu. Culorile le alegeți dumneavoastră.</p></li>
            <li><h3>Coroane</h3><p>În general din flori naturale, pentru mormânt. Pot fi și în formă de inimă.</p></li>
            <li><h3>Flori</h3><p>Cele mai folosite sunt crizantemele, mai ales albe, și trandafirii.</p></li>
          </ul>
        </div>
        <section className="band"><div className="wrap section"><h2>Modele</h2><Photos ids={['flori_coroana', 'flori_coroana5', 'flori_coronita6', 'flori_buchete', 'flori_funeral_flowers']} /><div className="tall"><Photos contain ids={['flori_coroane2', 'flori_coroane3', 'flori_coroane4', 'flori_cruce1']} /></div></div></section>
      </>
    ),
  },
  sicrie: {
    title: 'Sicrie', nav: 'Sicrie', src: 'articole-funerare/sicrie/', mod: '2011-05-10',
    desc: 'Sicrie din brad, stejar, fag, mahon și tei la DenisAlex, Timișoara. Showroom la Cimitirul Eroilor și în Calea Șagului.',
    lead: 'Din brad, stejar, fag, mahon, tei și alte esențe. La cerere, și o gamă de lux din import.',
    body: (
      <>
        <div className="wrap section pair">
          <div className="prose">
            <h2>Modele</h2>
            <p>În România se folosesc mai ales trei modele: cu opt colțuri (octogonal), cu șase colțuri și simplu, cu patru colțuri. Capacul este dintr-o bucată sau din două.</p>
            <p>Sicriului i se pot adăuga <L to="accesorii">mânere, crucifixe, șuruburi și colțuri</L>.</p>
          </div>
          <div className="prose">
            <h2>Unde le puteți vedea</h2>
            <p>La showroomul din Cimitirul Eroilor (Calea Sever Bocu nr.&nbsp;25) sau la casa funerară din Calea Șagului, vizavi de cimitir.</p>
            <Gap>Prețurile nu sunt publicate. Întrebați la <Tel n={PHONES.funeral[0]} />.</Gap>
          </div>
        </div>
        <section className="band"><div className="wrap section"><h2>Fotografii</h2><Photos contain ids={startingWith('sicriu')} /></div></section>
      </>
    ),
  },

  monumente: {
    title: 'Monumente funerare', nav: 'Monumente funerare', src: 'monumente-funerare/', mod: '2012-02-08', monuments: true,
    desc: 'Monumente funerare din granit, marmură și mozaic la DenisAlex, Timișoara. Telefon pentru monumente: 0722 983 927.',
    lead: 'Din marmură, mozaic sau granit de diferite culori, ori din materiale combinate.',
    body: (
      <>
        <div className="wrap section prose">
          <p>Putem îmbina materialele, de exemplu mozaic placat cu granit sau cu marmură. Facem și postamente și cruci din marmură și granit.</p>
          <p>În fotografii este doar o parte din lucrări. Pentru o alegere mai bogată, veniți în Cimitirul Eroilor, Calea Sever Bocu nr.&nbsp;25.</p>
          <p className="jump"><a href="#doua-locuri">Granit, două locuri</a> <a href="#un-loc">Granit, un loc</a> <a href="#pietre">Pietre din granit</a> <a href="#marmura">Marmură</a></p>
        </div>
        <section className="band" id="doua-locuri"><div className="wrap section many"><h2>Granit, pentru două locuri</h2><Photos ids={startingWith('m2_')} /></div></section>
        <section id="un-loc"><div className="wrap section tall"><h2>Granit, pentru un loc</h2><Photos ids={startingWith('m1_')} /></div></section>
        <section className="band" id="pietre"><div className="wrap section tall"><h2>Monumente din granit</h2><Photos ids={startingWith('mp_')} /></div></section>
        <section id="marmura"><div className="wrap section"><h2>Monumente din marmură</h2><Photos ids={startingWith('mm_')} /></div></section>
      </>
    ),
  },

  servicii: {
    title: 'Servicii funerare', nav: 'Servicii funerare', src: 'servicii-funerare/', mod: '2011-11-18',
    desc: 'Servicii funerare complete în Timișoara: acte, medic constatator, transport, capele, săli de priveghi, îmbălsămare, înmormântare.',
    lead: <>„În cazul unui deces, este suficient să ne dați un telefon, iar de restul ne vom ocupa noi.”</>,
    body: (
      <div className="wrap section">
        <p className="intro">Serviciile includ totul, de la eliberarea actelor necesare (inclusiv medic constatator) la colivă, săli de priveghi și îmbălsămare, până la înmormântare. Nu doar în Timișoara.</p>
        <ul className="rows rows-3">
          <Row to="acte" title="Eliberarea actelor">Actele pentru certificatul de deces, obținute de noi sau cu îndrumarea noastră.</Row>
          <Row to="transport" title="Transport funerar">Intern și internațional, pentru persoana decedată și pentru familie.</Row>
          <Row to="capele" title="Capele">În Cimitirul Eroilor și Cimitirul Stuparilor. Ce acte sunt necesare.</Row>
          <Row to="sali" title="Săli de priveghi">În Cimitirul Stuparilor, Cimitirul Eroilor și Calea Șagului.</Row>
          <Row to="capac" title="Capac frigorific">De închiriat, pentru perioada priveghiului.</Row>
          <Row to="camera" title="Cameră frigorifică">Patru locuri, la o temperatură de -5&nbsp;°C.</Row>
          <Row to="ajutor" title="Ajutorul de înmormântare">Cine îl plătește, cine îl primește și ce acte se cer.</Row>
          <Row to="cimitire" title="Locuri de veci">Sunați sau veniți la noi pentru locuri de veci.</Row>
          <Row to="alte" title="Alte servicii">Repatriere, îmbălsămare, parastase, înhumări și deshumări.</Row>
        </ul>
        <Gap>Prețurile serviciilor nu sunt publicate pe site-ul firmei. Le aflați la telefon.</Gap>
      </div>
    ),
  },
  camera: {
    title: 'Cameră frigorifică', nav: 'Camera frigorifică', src: 'servicii-funerare/camera-frigorifica/', mod: '2014-11-26',
    desc: 'Camera frigorifică DenisAlex, Timișoara: patru locuri, temperatură constantă de -5 °C.',
    lead: 'Pentru păstrarea persoanei decedate un timp mai îndelungat.',
    body: (
      <div className="wrap section">
        <Beside photo="camera">
          <dl className="facts">
            <div><dt>Capacitate</dt><dd>patru persoane</dd></div>
            <div><dt>Temperatură</dt><dd>-5&nbsp;°C, menținută constant</dd></div>
            <div><dt>Pereți</dt><dd>poliuretan, cu densitatea de 43&nbsp;kg/m³, tratați împotriva incendiilor</dd></div>
            <div><dt>Control</dt><dd>termostat digital</dd></div>
          </dl>
        </Beside>
      </div>
    ),
  },
  capac: {
    title: 'Capac frigorific', nav: 'Capac frigorific', src: 'servicii-funerare/capac-frigorific/', mod: '2011-05-12',
    desc: 'Capac frigorific pentru sicriu, de închiriat de la DenisAlex, Timișoara, pentru perioada priveghiului.',
    lead: 'Se așază peste sicriu pe durata priveghiului și păstrează temperatura scăzută.',
    body: (
      <div className="wrap section">
        <Beside photo="eroilorEtaj2">
          <ul>
            <li>este transparent, așa că persoana decedată poate fi văzută în orice moment</li>
            <li>este util mai ales pe timp călduros sau când priveghiul durează mai mult</li>
            <li>este ușor și de mici dimensiuni, potrivit și pentru locuri cu acces dificil</li>
          </ul>
          <p>Capacul se închiriază: sunați pentru detalii. La <L to="casaSagului">casa funerară Calea Șagului</L> este pus la dispoziția celor care închiriază o sală.</p>
        </Beside>
      </div>
    ),
  },
  transport: {
    title: 'Transport funerar', nav: 'Transport funerar', src: 'servicii-funerare/transport-funerar/', mod: '2011-05-12',
    desc: 'Transport funerar intern și internațional din Timișoara, pentru persoana decedată și pentru familie.',
    lead: 'În țară și în străinătate, pentru persoana decedată și pentru familie.',
    body: (
      <>
        <div className="wrap section">
          <Beside photo="mercedes">
            <h2>De unde și până unde</h2>
            <p>De la și până la spital, acasă, cimitir, <L to="capele">capelele</L> din Cimitirul Eroilor și Cimitirul Stuparilor sau <L to="casa">casa funerară</L>.</p>
            <h2>Mașinile</h2>
            <ul>
              <li>mașini care pot merge la pas, în cadrul ceremoniei</li>
              <li>mașini climatizate, pentru drumuri lungi</li>
            </ul>
            <p>Respectăm tradiția și obiceiul fiecărei familii. Pentru disponibilitate și cost, sunați.</p>
          </Beside>
        </div>
        <section className="band"><div className="wrap section"><h2>Fotografii</h2><Photos contain ids={['mercedesSpate', 'viano']} /></div></section>
      </>
    ),
  },
  capele: {
    title: 'Capele', nav: 'Capele', src: 'servicii-funerare/depunere-la-capela/', mod: '2011-05-12',
    desc: 'Capele în Cimitirul Eroilor și Cimitirul Stuparilor, Timișoara. Actele necesare pentru depunerea la capelă.',
    lead: 'Trei capele în Cimitirul Eroilor și una în Cimitirul Stuparilor.',
    body: (
      <>
        <div className="wrap section">
          <Beside photo="capelaStuparilor">
            <h2>Acte pentru depunerea la capelă</h2>
            <p><strong>De obținerea lor ne ocupăm noi.</strong></p>
            <ul>
              <li>actul de concesiune (original)</li>
              <li>ultima factură care dovedește plata la zi a taxei de întreținere</li>
              <li>adeverința de înhumare (original)</li>
              <li>certificatul de deces (original și copie)</li>
              <li>actul de îmbălsămare (original)</li>
              <li>autorizația de depunere la capelă (original), eliberată de Direcția de Sănătate Publică, Inspecția Sanitară de Stat</li>
            </ul>
            <Dated on="12 mai 2011" />
            <p>Dacă familia este mare sau vin mulți prieteni, puteți alege <L to="casaSagului">casa funerară Calea Șagului</L>.</p>
          </Beside>
        </div>
        <section className="band" id="interior"><div className="wrap section pair">
          <div><h2>Interior capelă</h2><p>În fotografie: interiorul uneia dintre capele, așa cum apare pe site-ul firmei. Pentru a vedea o capelă la fața locului, sunați.</p></div>
          <div className="natural"><Pic id="capelaInterior" lang="ro" /></div>
        </div></section>
        <div className="wrap section"><h2>Capele, în fotografii</h2><Photos ids={['capela1', 'capela2', 'capela3']} /></div>
      </>
    ),
  },
  acte: {
    title: 'Eliberarea actelor', nav: 'Eliberare acte', src: 'servicii-funerare/eliberare-acte/', mod: '2011-05-12',
    desc: 'Actele necesare pentru certificatul de deces, după lista publicată de DenisAlex. Firma le poate obține în locul familiei.',
    lead: 'Obținem noi actele sau vă îndrumăm, dacă preferați să le obțineți singuri.',
    body: (
      <div className="wrap section pair wide-left">
        <div className="prose">
          <p>Fără aceste acte nu sunt posibile nici depunerea la capelă, nici înmormântarea.</p>
          <h2>Dacă ridicați singuri certificatul de deces</h2>
          <p>Se obține de la primăria din raza locului unde a avut loc decesul. Lista publicată de firmă:</p>
          <ul>
            <li>certificatul medical constatator al decesului</li>
            <li>dovada de la poliție (în caz de sinucidere, accident sau când persoana a fost găsită decedată)</li>
            <li>actul de identitate al persoanei decedate (original și copie)</li>
            <li>certificatele de naștere și de căsătorie ale persoanei decedate (original și copie)</li>
            <li>actul de identitate al persoanei care declară decesul</li>
            <li>adeverința de la parchetul militar, în cazul înregistrării târzii</li>
            <li>un timbru fiscal de 1 leu (așa apare în lista din 2011; întrebați dacă se mai cere)</li>
          </ul>
          <Dated on="12 mai 2011" />
        </div>
        <div className="prose">
          <h2>De știut</h2>
          <p>Certificatul se eliberează doar după 24 de ore de la constatarea decesului.</p>
          <p>Dacă decesul a fost cauzat de violență, constatarea o face o echipă a Institutului de Medicină Legală (<a href="https://www.legmed.ro/">legmed.ro</a>).</p>
          <h2>Vedeți și</h2>
          <p><L to="capele">Actele pentru capelă</L></p>
          <p><L to="ajutor">Actele pentru ajutorul de înmormântare</L></p>
        </div>
      </div>
    ),
  },
  ajutor: {
    title: 'Ajutorul de înmormântare', nav: 'Ajutorul de înmormântare', src: 'servicii-funerare/ajutorul-de-inmormantare/', mod: '2011-05-18',
    desc: 'Ajutorul de înmormântare, după pagina DenisAlex: cine îl plătește, cine îl primește și ce acte sunt necesare.',
    lead: 'Vă explicăm fără cost cum se obține sau ne ocupăm noi de obținerea lui.',
    body: (
      <div className="wrap section pair">
        <div className="prose">
          <h2>Cine îl plătește</h2>
          <ul>
            <li>angajatorul, dacă persoana decedată era salariată</li>
            <li>instituția care gestionează bugetul asigurărilor pentru șomaj, dacă era în șomaj</li>
            <li>casa de pensii, dacă era pensionară</li>
          </ul>
          <h2>Cine îl primește</h2>
          <p>O singură persoană: un membru al familiei, moștenitorul sau cine a suportat cheltuielile de deces, dacă decedatul era în întreținerea solicitantului. Cheltuielile se dovedesc cu factură fiscală.</p>
          <Gap>Suma nu este publicată pe site-ul firmei. Întrebați la telefon sau la instituția care plătește.</Gap>
        </div>
        <div className="prose">
          <h2>Acte necesare</h2>
          <ul>
            <li>certificatul de deces, în original</li>
            <li>o copie a certificatului de deces (o puteți face la noi)</li>
            <li>actul de identitate al solicitantului, original și copie</li>
            <li>formularul tipizat (îl primiți de la noi)</li>
            <li>carnetul de pensie al persoanei decedate</li>
            <li>dovada cheltuielilor (factură fiscală)</li>
          </ul>
          <Dated on="18 mai 2011" />
        </div>
      </div>
    ),
  },
  alte: {
    title: 'Alte servicii funerare', nav: 'Alte servicii funerare', src: 'servicii-funerare/alte-servicii-funerare/', mod: '2011-05-12',
    desc: 'Alte servicii DenisAlex, Timișoara: medic constatator, repatriere, îmbălsămare, parastase, înhumări, deshumări, construcții funerare.',
    lead: 'Ne implicăm cu respect, în cel mai discret mod posibil.',
    body: (
      <div className="wrap section pair">
        <div className="prose">
          <h2>Până la înmormântare</h2>
          <ul>
            <li>medic pentru constatarea decesului</li>
            <li>cosmetică și îmbălsămare</li>
            <li>repatrierea persoanelor decedate</li>
            <li>transferul persoanelor decedate</li>
            <li>manipularea sicriului</li>
          </ul>
        </div>
        <div className="prose">
          <h2>La cimitir și după aceea</h2>
          <ul>
            <li>înhumări</li>
            <li>deshumări</li>
            <li>construcții funerare: cavouri, <L to="monumente">monumente</L> și altele</li>
            <li>organizarea parastaselor</li>
          </ul>
        </div>
      </div>
    ),
  },

  contact: {
    title: 'Contact', nav: 'Contact', src: 'contact/', mod: '2011-05-17',
    desc: 'Contact DenisAlex, Timișoara: servicii funerare 0722 607 548 și 0740 244 469, monumente 0722 983 927. Adrese și e-mail.',
    lead: 'Ne puteți suna la orice oră din zi și din noapte.',
    body: (
      <>
        <div className="wrap section pair">
          <div>
            <h2>Telefon și e-mail</h2>
            <dl className="facts">
              <div><dt>Servicii funerare</dt><dd>{PHONES.funeral.map((n) => <Tel key={n} n={n} />)}</dd></div>
              <div><dt>Monumente funerare</dt><dd><Tel n={PHONES.monuments[0]} /></dd></div>
              <div><dt>Telefon fix</dt><dd>{PHONES.landline.map((n) => <Tel key={n} n={n} />)}</dd></div>
              <div><dt>E-mail</dt><dd><Mail /></dd></div>
            </dl>
            <Gap>Programul birourilor nu este publicat, și nici ce birou răspunde la fiecare număr fix. Sunați înainte de a veni.</Gap>
          </div>
          <Pic id="birou" lang="ro" eager />
        </div>
        <section className="band"><div className="wrap section">
          <h2>Unde ne găsiți</h2>
          <ul className="rows rows-3">
            <li><h3>Cimitirul Eroilor</h3><Address at="eroilor" /></li>
            <li><h3>Casa funerară Calea Șagului</h3><Address at="sagului" /></li>
            <li><h3>Cimitirul Stuparilor</h3><Address at="stuparilor" /></li>
          </ul>
        </div></section>
        <div className="wrap section prose">
          <h2>Despre firmă</h2>
          <p>DENISALEX SRL. Pe site-ul firmei apare mențiunea „Sistem de management certificat”, ID C108-F109-12264138.</p>
          <Gap>Codul fiscal, sediul social, standardul și valabilitatea certificatului nu sunt publicate pe site.</Gap>
          <p>Protecția datelor: <a href={PRIVACY}>politica de confidențialitate de pe site-ul oficial</a>.</p>
        </div>
      </>
    ),
  },
}
