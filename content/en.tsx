import { bits, CallButtons, Mail, type PageDef, Pic, Tel } from '@/components/Bits'

import { startingWith } from './photos'
import type { PageId } from './routes'
import { PHONES, PRIVACY } from './site'

const { L, Dated, Gap, Photos, Beside, Address, Card, Row } = bits('en')

const Places = () => (
  <ul className="cards">
    <Card to="casaSagului" photo="casaSagului" title="Calea Șagului funeral home">
      <p>Two wake rooms and a reception.</p>
      <p>Blvd. 16 Decembrie 1989 nr.&nbsp;75, opposite the cemetery</p>
    </Card>
    <Card to="casaEroilor" photo="casaEroilor" title="Funeral home in the Cemetery of Heroes">
      <p>One room on the ground floor and one upstairs.</p>
      <p>Calea Sever Bocu nr.&nbsp;25 (Calea Lipovei)</p>
    </Card>
    <Card to="sali" photo="salaStuparilor" title="Wake room in Stuparilor Cemetery">
      <p>One room, inside the cemetery.</p>
      <p>Strada Stuparilor</p>
    </Card>
  </ul>
)

export const en: Record<PageId, PageDef> = {
  home: {
    title: 'Funeral services in Timișoara', nav: 'Home', src: 'en/', mod: '2015-05-11',
    desc: 'DenisAlex funeral services, Timișoara, Romania: 0722 607 548 and 0740 244 469. Documents, transport, wake rooms, chapels and burial.',
    lead: <>When someone has died, one phone call to us is enough. We take care of the rest.</>,
    body: (
      <>
        <section className="wrap section">
          <h2>What we take care of after you call</h2>
          <p className="intro">Everything, from the necessary documents to the burial. You can stay close to your family.</p>
          <ul className="rows">
            <Row to="acte" title="Documents">We obtain them for you, including through a doctor who certifies the death, or guide you if you prefer to go yourself.</Row>
            <Row to="transport" title="Transport">From hospital or home to the cemetery, a chapel or the funeral home. Abroad as well.</Row>
            <Row to="sali" title="The wake">Wake rooms and chapels in Timișoara. The rooms have a refrigerated coffin lid and air conditioning.</Row>
            <Row to="alte" title="The burial">Embalming, cosmetics, burial, memorial wheat (colivă) and commemorations.</Row>
          </ul>
          <p className="small">Based on the company’s service pages from 2011 and 2014. The documents required may change: please ask by phone.</p>
        </section>
        <section className="band">
          <div className="wrap section">
            <h2>Where the wake can be held</h2>
            <Places />
            <p className="after">The deceased can also rest in one of the <L to="capele">chapels in the Cemetery of Heroes or Stuparilor Cemetery</L>.</p>
          </div>
        </section>
        <section className="wrap section">
          <h2>What you can choose</h2>
          <ul className="cards">
            <Card to="sicrie" photo="sagului15" title="Coffins and accessories"><p>Coffins of fir, beech, oak and other woods, with bronze or plastic accessories.</p></Card>
            <Card to="flori" photo="flori_funeral_flowers" title="Floral arrangements"><p>Sheaves, wreaths and bouquets, for a small budget or from the luxury range.</p></Card>
            <Card to="monumente" photo="m2_p1010014" title="Tombstones"><p>Granite, marble or mosaic. Phone for monuments: <Tel n={PHONES.monuments[0]} /></p></Card>
          </ul>
        </section>
        <section className="band">
          <div className="wrap section pair">
            <div>
              <h2>How we work</h2>
              <p className="quote">We will be as discreet as possible and involved only as much as needed.</p>
              <p>Our team respects the family’s decisions, tradition and customs.</p>
            </div>
            <div>
              <h2>Prices</h2>
              <Gap>The company’s website does not publish prices. Ask by phone what is included and what it costs before you decide.</Gap>
              <CallButtons numbers={PHONES.funeral} lang="en" />
            </div>
          </div>
        </section>
      </>
    ),
  },

  casa: {
    title: 'Funeral home', nav: 'Funeral home', src: 'en/casa-funerara/', mod: '2014-07-12',
    desc: 'DenisAlex funeral homes and wake rooms in Timișoara: Calea Șagului, the Cemetery of Heroes and Stuparilor Cemetery.',
    lead: 'Three places in Timișoara where the family can hold a wake.',
    body: <div className="wrap section"><Places /><p className="after">See also <L to="sali">what the rooms offer</L> and <L to="capele">which documents a chapel requires</L>.</p></div>,
  },
  casaSagului: {
    title: 'Calea Șagului funeral home', nav: 'Calea Șagului', src: 'en/casa-funerara/casa-funerara-calea-sagului/', mod: '2022-04-29',
    desc: 'Calea Șagului funeral home, Timișoara: two wake rooms, reception, refrigerated coffin lid. Blvd. 16 Decembrie 1989 nr. 75.',
    lead: 'Two wake rooms, opposite the Calea Șagului cemetery.',
    body: (
      <>
        <div className="wrap section">
          <Beside photo="casaSagului">
            <h2>What you find here</h2>
            <ul>
              <li>two wake rooms with air conditioning, leather sofas and low tables</li>
              <li>two spaces for the deceased, separated from the rooms by a glazed wall, with a granite bier and bronze vases for flowers</li>
              <li>a reception with sofas and coffee</li>
              <li>a refrigerated coffin lid for those who rent one of the rooms</li>
            </ul>
            <p>You can also see <L to="sicrie">coffins</L>, <L to="accesorii">accessories</L>, <L to="monumente">granite and marble tombstones</L> and <L to="flori">floral arrangements</L> here.</p>
            <h2>Address</h2>
            <Address at="sagului" />
          </Beside>
        </div>
        <section className="band"><div className="wrap section"><h2>Photos</h2><Photos ids={['sagului01', 'sagului02', 'sagului04', 'sagului10', 'sagului13', 'sagului14', 'sagului15', 'casaSaguluiNoapte']} /></div></section>
      </>
    ),
  },
  casaEroilor: {
    title: 'Funeral home in the Cemetery of Heroes', nav: 'Cemetery of Heroes', src: 'en/casa-funerara/cimitirul-eroilor/', mod: '2014-08-05',
    desc: 'Funeral home in the Cemetery of Heroes (Cimitirul Eroilor), Timișoara: wake rooms on two floors, air conditioning, refrigerated lids.',
    lead: 'One wake room on the ground floor and one upstairs, inside the cemetery (Cimitirul Eroilor).',
    body: (
      <>
        <div className="wrap section">
          <Beside photo="casaEroilor">
            <h2>What you find here</h2>
            <ul>
              <li>a wake room on the ground floor, with a separate space for the deceased</li>
              <li>another room upstairs</li>
              <li>an automatic coffee machine</li>
              <li>air conditioning</li>
              <li>refrigerated coffin lids that keep the temperature constant</li>
            </ul>
            <p>The house is open to everyone who wants to hold a wake with family and loved ones.</p>
            <h2>Address</h2>
            <Address at="eroilor" />
            <p>The sign on the building reads “Casa Funerară Calea Lipovei”.</p>
          </Beside>
        </div>
        <section className="band"><div className="wrap section"><h2>Photos</h2><Photos ids={['eroilorParter1', 'eroilorParter2', 'eroilorEtaj1', 'eroilorEtaj2']} /></div></section>
      </>
    ),
  },
  sali: {
    title: 'Wake rooms', nav: 'Wake rooms', src: 'en/casa-funerara/wake-rooms/', mod: '2014-07-12',
    desc: 'DenisAlex wake rooms in Timișoara: Stuparilor Cemetery, Calea Șagului and the Cemetery of Heroes. What they offer and where they are.',
    lead: 'Simple, dignified rooms in several places in Timișoara.',
    body: (
      <>
        <div className="wrap section">
          <Beside photo="salaStuparilor">
            <h2>Every room has</h2>
            <ul><li>a bier with lights</li><li>air conditioning</li><li>a refrigerated coffin lid</li><li>heating</li></ul>
            <h2>Where the rooms are</h2>
            <ul>
              <li>Stuparilor Cemetery: one room (in the photos)</li>
              <li><L to="casaSagului">Calea Șagului funeral home</L>: two rooms, opposite the cemetery</li>
              <li><L to="casaEroilor">Funeral home in the Cemetery of Heroes</L>: one room on the ground floor and one upstairs</li>
            </ul>
            <p>We can also direct you to one of our <L to="capele">chapels</L>.</p>
          </Beside>
        </div>
        <section className="band"><div className="wrap section"><h2>The room in Stuparilor Cemetery</h2><Photos ids={['priveghiStuparilor1', 'priveghiStuparilor2']} /><div className="after"><Address at="stuparilor" /></div></div></section>
      </>
    ),
  },

  cimitire: {
    title: 'Cemeteries', nav: 'Cemeteries', src: 'en/cemeteries/', mod: '2011-05-07',
    desc: 'DenisAlex services in the Cemetery of Heroes, Stuparilor and Calea Șagului cemeteries in Timișoara: what we offer in each.',
    lead: 'Funeral services and works in three cemeteries in Timișoara.',
    body: (
      <div className="wrap section">
        <ul className="rows rows-3">
          <Row to="cimEroilor" title="Cemetery of Heroes">Burial places, three chapels, monuments, burials and grave care.</Row>
          <Row to="cimStuparilor" title="Stuparilor Cemetery">A quiet cemetery with burial places, a chapel and a wake room.</Row>
          <Row to="cimSagului" title="Calea Șagului Cemetery">Works, vaults and monuments. We no longer hold the concession, but we still work here.</Row>
        </ul>
        <p className="after">For a burial place, please call or visit us: the website does not say which are available.</p>
      </div>
    ),
  },
  cimEroilor: {
    title: 'Cemetery of Heroes', nav: 'Cemetery of Heroes', src: 'en/cemeteries/cimitirul-eroilor/', mod: '2012-02-23',
    desc: 'Cemetery of Heroes (Cimitirul Eroilor), Timișoara: burial places, three chapels, monuments, burials, exhumations and grave care.',
    lead: '“Perhaps the most representative cemetery of Timișoara.” In Romanian: Cimitirul Eroilor.',
    body: (
      <div className="wrap section">
        <Beside photo="birou">
          <h2>What we can offer here</h2>
          <ul>
            <li>burial places</li>
            <li>funeral constructions and <L to="monumente">tombstones</L></li>
            <li>three <L to="capele">chapels</L></li>
            <li>burials and exhumations</li>
            <li>grave care</li>
            <li><L to="casaEroilor">a funeral home with two wake rooms</L></li>
          </ul>
          <h2>About the cemetery</h2>
          <p>Heroes, painters, theatre and film actors, poets and writers are buried here.</p>
          <p>The monument in memory of those who fell in the 1989 Revolution also stands here. It was raised by the association “Memorialul Revoluției 16-22 Decembrie 1989” and built between 1990 and 1999. A flame burns in front of it.</p>
          <h2>Address</h2>
          <Address at="eroilor" />
        </Beside>
      </div>
    ),
  },
  cimStuparilor: {
    title: 'Stuparilor Cemetery', nav: 'Stuparilor Cemetery', src: 'en/cemeteries/cimitirul-stuparilor/', mod: '2012-02-24',
    desc: 'Stuparilor Cemetery, Timișoara: burial places, monuments, a chapel, a wake room and grave care.',
    lead: 'A quiet cemetery, with no busy road nearby.',
    body: (
      <div className="wrap section">
        <Beside photo="capelaStuparilor">
          <h2>What we can offer here</h2>
          <ul>
            <li>burial places</li>
            <li>granite, marble or mosaic <L to="monumente">tombstones</L></li>
            <li>a <L to="capele">chapel</L></li>
            <li>a <L to="sali">wake room</L></li>
            <li>burials, exhumations, vaults</li>
            <li>grave care</li>
          </ul>
          <p>On its page from 2012 the company says it holds the concession of this cemetery. Please ask by phone about the situation today.</p>
          <h2>Address</h2>
          <Address at="stuparilor" />
        </Beside>
      </div>
    ),
  },
  cimSagului: {
    title: 'Calea Șagului Cemetery', nav: 'Calea Șagului Cemetery', src: 'cimitire/cimitirul-calea-sagului/', mod: '2024-10-28',
    desc: 'Funeral works in Calea Șagului Cemetery, Timișoara: vaults, tombstones, crypts and crosses of granite, marble or mosaic.',
    lead: 'We used to hold the concession of this cemetery. We no longer do, but we still offer services here.',
    body: (
      <div className="wrap section prose">
        <h2>Works we can carry out</h2>
        <ul>
          <li>funeral works above and below ground</li>
          <li>vaults and walled graves</li>
          <li><L to="monumente">tombstones</L> and crypts of mosaic, marble or granite</li>
          <li>crosses of mosaic, marble or granite</li>
        </ul>
        <p>They can be made for one, two or more persons. For granite works you can choose the colour.</p>
        <h2>Burial places</h2>
        <p>This is probably the largest cemetery in Timișoara and the most crowded, and burial places are harder and harder to find.</p>
        <p>The funeral home across the road has two wake rooms: <L to="casaSagului">Calea Șagului funeral home</L>.</p>
      </div>
    ),
  },

  articole: {
    title: 'Funeral articles', nav: 'Articles', src: 'en/articole-funerare/despre-articolele/', mod: '2011-05-10',
    desc: 'Funeral articles at DenisAlex, Timișoara: coffins, accessories, floral arrangements, candles, towels and traditional items.',
    lead: 'Coffins, accessories, flowers and what tradition asks for.',
    body: (
      <>
        <div className="wrap section">
          <ul className="cards">
            <Card to="sicrie" photo="sagului15" title="Coffins"><p>Models with four, six or eight corners, in several kinds of wood.</p></Card>
            <Card to="accesorii" photo="felinar1" contain title="Funeral accessories"><p>Crucifixes, vases, lamps, lanterns, handles, frames and letters.</p></Card>
            <Card to="flori" photo="flori_funeral_flowers" title="Floral arrangements"><p>Sheaves, wreaths and bouquets.</p></Card>
          </ul>
        </div>
        <section className="band"><div className="wrap section prose">
          <h2>Also available from us</h2>
          <ul>
            <li>mourning headscarves and scarves</li>
            <li>small and large candles, votive lamps</li>
            <li>towels and handkerchiefs</li>
            <li>ritual bread (colaci) and memorial wheat (colivă)</li>
          </ul>
          <h2>Bier for rent</h2>
          <p>For those who wish, we rent out a bier.</p>
        </div></section>
      </>
    ),
  },
  accesorii: {
    title: 'Funeral accessories', nav: 'Funeral accessories', src: 'en/articole-funerare/accesorii-funerare/', mod: '2011-05-10',
    desc: 'Funeral accessories of bronze, marble, granite and plastic at DenisAlex Timișoara: crucifixes, vases, lamps, lanterns, letters.',
    lead: 'Imported and made in Romania: bronze, marble, granite and plastic.',
    body: (
      <div className="wrap section">
        <p className="intro">These are some of the products. There are more at the Cemetery of Heroes, Stuparilor Cemetery and the funeral home. Please call for prices and availability.</p>
        <div className="goods">
          {([['Crucifixes', 'crucifix'], ['Bronze vases', 'vazaBronz'], ['Bronze icons', 'icoana'], ['Bronze lamps', 'candela'], ['Bronze handles', 'maner'], ['Bronze photo frames', 'rama'], ['Bronze lanterns', 'felinar'], ['Marble vases', 'vazaMarmura'], ['Letters and figures, bronze or ceramic', 'litere']] as const).map(([name, key]) => (
            <section key={key}><h2>{name}</h2><Photos small contain ids={startingWith(key)} /></section>
          ))}
          <section><h2>Photo ceramics</h2><p>Photographs printed on ceramic, in different sizes and shapes, in colour or black and white.</p></section>
        </div>
      </div>
    ),
  },
  flori: {
    title: 'Floral arrangements', nav: 'Floral arrangements', src: 'en/articole-funerare/aranjamente-florale/', mod: '2011-05-10',
    desc: 'Funeral sheaves, wreaths and bouquets at DenisAlex, Timișoara. See the photos; please ask for prices by phone.',
    lead: 'Sheaves, wreaths and bouquets, to suit your budget.',
    body: (
      <>
        <div className="wrap section">
          <ul className="rows rows-3">
            <li><h3>Sheaves</h3><p>The largest arrangements, usually laid on the coffin. You choose the colours.</p></li>
            <li><h3>Wreaths</h3><p>Usually of natural flowers, placed on the grave. They can also be heart-shaped.</p></li>
            <li><h3>Flowers</h3><p>The most common are chrysanthemums, especially white ones, and roses.</p></li>
          </ul>
        </div>
        <section className="band"><div className="wrap section"><h2>Examples</h2><Photos ids={['flori_coroana', 'flori_coroana5', 'flori_coronita6', 'flori_buchete', 'flori_funeral_flowers']} /><div className="tall"><Photos contain ids={['flori_coroane2', 'flori_coroane3', 'flori_coroane4', 'flori_cruce1']} /></div></div></section>
      </>
    ),
  },
  sicrie: {
    title: 'Coffins', nav: 'Coffins', src: 'en/articole-funerare/sicrie/', mod: '2011-05-10',
    desc: 'Coffins of fir, oak, beech, mahogany and lime at DenisAlex, Timișoara. Showroom at the Cemetery of Heroes and on Calea Șagului.',
    lead: 'Of fir, oak, beech, mahogany, lime and other woods. An imported luxury range on request.',
    body: (
      <>
        <div className="wrap section pair">
          <div className="prose">
            <h2>Models</h2>
            <p>Three models are common in Romania: with eight corners (octagonal), with six corners, and the simple one with four corners. The lid is made of one piece or two.</p>
            <p><L to="accesorii">Handles, crucifixes, screws and corners</L> can be added to the coffin.</p>
          </div>
          <div className="prose">
            <h2>Where to see them</h2>
            <p>In the showroom at the Cemetery of Heroes (Calea Sever Bocu nr.&nbsp;25) or at the funeral home on Calea Șagului, opposite the cemetery.</p>
            <Gap>Prices are not published. Please ask at <Tel n={PHONES.funeral[0]} />.</Gap>
          </div>
        </div>
        <section className="band"><div className="wrap section"><h2>Photos</h2><Photos contain ids={startingWith('sicriu')} /></div></section>
      </>
    ),
  },

  monumente: {
    title: 'Tombstones', nav: 'Tombstones', src: 'en/monumente-funerare/', mod: '2012-02-08', monuments: true,
    desc: 'Granite, marble and mosaic tombstones and monuments at DenisAlex, Timișoara. Phone for monuments: 0722 983 927.',
    lead: 'Of marble, mosaic or granite in different colours, or of combined materials.',
    body: (
      <>
        <div className="wrap section prose">
          <p>Materials can be combined, for example mosaic faced with granite or marble. We also make pedestals and crosses of marble and granite.</p>
          <p>The photos show only some of our works. For a wider choice, visit us at the Cemetery of Heroes, Calea Sever Bocu nr.&nbsp;25.</p>
          <p className="jump"><a href="#doua-locuri">Granite, two places</a> <a href="#un-loc">Granite, one place</a> <a href="#pietre">Granite headstones</a> <a href="#marmura">Marble</a></p>
        </div>
        <section className="band" id="doua-locuri"><div className="wrap section many"><h2>Granite, for two places</h2><Photos ids={startingWith('m2_')} /></div></section>
        <section id="un-loc"><div className="wrap section tall"><h2>Granite, for one place</h2><Photos ids={startingWith('m1_')} /></div></section>
        <section className="band" id="pietre"><div className="wrap section tall"><h2>Granite headstones</h2><Photos ids={startingWith('mp_')} /></div></section>
        <section id="marmura"><div className="wrap section"><h2>Marble monuments</h2><Photos ids={startingWith('mm_')} /></div></section>
      </>
    ),
  },

  servicii: {
    title: 'Funeral services', nav: 'Funeral services', src: 'servicii-funerare/', mod: '2011-11-18',
    desc: 'Complete funeral services in Timișoara: documents, certifying doctor, transport, chapels, wake rooms, embalming and burial.',
    lead: <>When someone has died, one phone call to us is enough. We take care of the rest.</>,
    body: (
      <div className="wrap section">
        <p className="intro">The services include everything from the necessary documents (including the doctor who certifies the death) to memorial wheat, wake rooms and embalming, up to the burial. Not only in Timișoara.</p>
        <ul className="rows rows-3">
          <Row to="acte" title="Help with documents">The papers for the death certificate, obtained by us or with our guidance.</Row>
          <Row to="transport" title="Funeral transport">In Romania and abroad, for the deceased and the family.</Row>
          <Row to="capele" title="Chapels">In the Cemetery of Heroes and Stuparilor Cemetery. Which documents you need.</Row>
          <Row to="sali" title="Wake rooms">In Stuparilor Cemetery, the Cemetery of Heroes and on Calea Șagului.</Row>
          <Row to="capac" title="Refrigerated coffin lid">For rent, for the time of the wake.</Row>
          <Row to="camera" title="Cold chamber">Four places, at a temperature of -5&nbsp;°C.</Row>
          <Row to="ajutor" title="Burial aid">Who pays it, who receives it and which documents are needed.</Row>
          <Row to="cimitire" title="Burial places">Call or visit us to ask about burial places.</Row>
          <Row to="alte" title="Other services">Repatriation, embalming, commemorations, burials and exhumations.</Row>
        </ul>
        <Gap>The company’s website does not publish the prices of its services. Please ask by phone.</Gap>
      </div>
    ),
  },
  camera: {
    title: 'Cold chamber', nav: 'Cold chamber', src: 'en/servicii-funerare/camera-frigorifica/', mod: '2014-11-26',
    desc: 'DenisAlex cold chamber, Timișoara: four places, constant temperature of -5 °C.',
    lead: 'For keeping the deceased for a longer time.',
    body: (
      <div className="wrap section">
        <Beside photo="camera">
          <dl className="facts">
            <div><dt>Capacity</dt><dd>four persons</dd></div>
            <div><dt>Temperature</dt><dd>-5&nbsp;°C, kept constant</dd></div>
            <div><dt>Walls</dt><dd>polyurethane with a density of 43&nbsp;kg/m³, treated against fire</dd></div>
            <div><dt>Control</dt><dd>digital thermostat</dd></div>
          </dl>
        </Beside>
      </div>
    ),
  },
  capac: {
    title: 'Refrigerated coffin lid', nav: 'Refrigerated coffin lid', src: 'en/servicii-funerare/capac-frigorific/', mod: '2011-05-12',
    desc: 'Refrigerated coffin lid for rent from DenisAlex, Timișoara, for the time of the wake.',
    lead: 'It is placed over the coffin during the wake and keeps the temperature low.',
    body: (
      <div className="wrap section">
        <Beside photo="eroilorEtaj2">
          <ul>
            <li>it is transparent, so the deceased can be seen at any time</li>
            <li>it is useful above all in hot weather or when the wake lasts longer</li>
            <li>it is light and small, so it also suits places that are hard to reach</li>
          </ul>
          <p>The lid is for rent: please call for details. At the <L to="casaSagului">Calea Șagului funeral home</L> it is provided to those who rent a room.</p>
        </Beside>
      </div>
    ),
  },
  transport: {
    title: 'Funeral transport', nav: 'Funeral transport', src: 'en/servicii-funerare/transport-funerar/', mod: '2011-05-12',
    desc: 'Domestic and international funeral transport from Timișoara, for the deceased and the family.',
    lead: 'In Romania and abroad, for the deceased and for the family.',
    body: (
      <>
        <div className="wrap section">
          <Beside photo="mercedes">
            <h2>From where and to where</h2>
            <p>To and from hospital, home, cemetery, the <L to="capele">chapels</L> in the Cemetery of Heroes and Stuparilor Cemetery, or the <L to="casa">funeral home</L>.</p>
            <h2>The vehicles</h2>
            <ul>
              <li>vehicles that can move at walking pace during the ceremony</li>
              <li>air-conditioned vehicles for long journeys</li>
            </ul>
            <p>We respect the tradition and customs of every family. Please call for availability and cost.</p>
          </Beside>
        </div>
        <section className="band"><div className="wrap section"><h2>Photos</h2><Photos contain ids={['mercedesSpate', 'viano']} /></div></section>
      </>
    ),
  },
  capele: {
    title: 'Chapels', nav: 'Chapels', src: 'en/servicii-funerare/depunere-la-capela/', mod: '2011-05-12',
    desc: 'Chapels in the Cemetery of Heroes and Stuparilor Cemetery, Timișoara. Documents needed to use a chapel.',
    lead: 'Three chapels in the Cemetery of Heroes and one in Stuparilor Cemetery.',
    body: (
      <>
        <div className="wrap section">
          <Beside photo="capelaStuparilor">
            <h2>Documents needed to use a chapel</h2>
            <p><strong>We take care of obtaining them.</strong></p>
            <ul>
              <li>concession contract (original)</li>
              <li>last bill proving that the maintenance fee is paid up to date</li>
              <li>burial authorisation (original)</li>
              <li>death certificate (original and copy)</li>
              <li>embalming document (original)</li>
              <li>authorisation to use the chapel (original), issued by the Public Health Department (Direcția de Sănătate Publică), State Sanitary Inspection</li>
            </ul>
            <Dated on="12 May 2011" />
            <p>If you have a large family or many friends are coming, you can choose the <L to="casaSagului">Calea Șagului funeral home</L>.</p>
          </Beside>
        </div>
        <section className="band" id="interior"><div className="wrap section pair">
          <div><h2>Chapel interior</h2><p>The photo shows the inside of one of the chapels, as on the company’s website. Please call if you would like to visit a chapel.</p></div>
          <div className="natural"><Pic id="capelaInterior" lang="en" /></div>
        </div></section>
        <div className="wrap section"><h2>Photos of chapels</h2><Photos ids={['capela1', 'capela2', 'capela3']} /></div>
      </>
    ),
  },
  acte: {
    title: 'Help with documents', nav: 'Help with documents', src: 'en/servicii-funerare/eliberare-acte/', mod: '2011-05-12',
    desc: 'Documents needed for the death certificate, from the list published by DenisAlex. The company can obtain them for the family.',
    lead: 'We obtain the documents for you, or guide you if you prefer to do it yourself.',
    body: (
      <div className="wrap section pair wide-left">
        <div className="prose">
          <p>Without these documents neither the use of a chapel nor the burial is possible.</p>
          <h2>If you collect the death certificate yourself</h2>
          <p>It is issued by the town hall responsible for the place of death. The list published by the company:</p>
          <ul>
            <li>medical certificate of death</li>
            <li>proof from the police (in case of suicide, accident or when the person was found dead)</li>
            <li>identity document of the deceased (original and copy)</li>
            <li>birth and marriage certificates of the deceased (original and copy)</li>
            <li>identity document of the person who declares the death</li>
            <li>certificate from the military prosecutor, in case of late registration</li>
            <li>a fiscal stamp of 1 leu (as in the list from 2011; ask whether it is still required)</li>
          </ul>
          <Dated on="12 May 2011" />
        </div>
        <div className="prose">
          <h2>Good to know</h2>
          <p>The certificate is issued only 24 hours after the death has been certified.</p>
          <p>If the death was caused by violence, it is certified by a team from the Institute of Forensic Medicine (<a href="https://www.legmed.ro/">legmed.ro</a>, in Romanian).</p>
          <h2>See also</h2>
          <p><L to="capele">Documents for a chapel</L></p>
          <p><L to="ajutor">Documents for the burial aid</L></p>
        </div>
      </div>
    ),
  },
  ajutor: {
    title: 'Burial aid', nav: 'Burial aid', src: 'en/servicii-funerare/ajutorul-de-inmormantare/', mod: '2011-05-18',
    desc: 'The Romanian burial aid (ajutor de înmormântare), from the DenisAlex page: who pays it, who receives it, which documents are needed.',
    lead: 'We explain free of charge how to obtain it, or obtain it for you.',
    body: (
      <div className="wrap section pair">
        <div className="prose">
          <h2>Who pays it</h2>
          <ul>
            <li>the employer, if the deceased was an employee</li>
            <li>the institution that manages the unemployment insurance budget, if unemployed</li>
            <li>the pension house, if the deceased was a pensioner</li>
          </ul>
          <h2>Who receives it</h2>
          <p>One person only: a family member, the heir, or whoever paid the funeral costs if the deceased was in the applicant’s care. The costs are proven with a fiscal invoice.</p>
          <Gap>The amount is not published on the company’s website. Ask by phone or at the institution that pays.</Gap>
        </div>
        <div className="prose">
          <h2>Documents needed</h2>
          <ul>
            <li>the original death certificate</li>
            <li>a copy of the death certificate (you can make it at our office)</li>
            <li>identity document of the applicant, original and copy</li>
            <li>the standard form (you get it from us)</li>
            <li>the pension booklet of the deceased</li>
            <li>proof of the costs (fiscal invoice)</li>
          </ul>
          <Dated on="18 May 2011" />
        </div>
      </div>
    ),
  },
  alte: {
    title: 'Other funeral services', nav: 'Other funeral services', src: 'en/servicii-funerare/alte-servicii-funerare/', mod: '2011-05-12',
    desc: 'Other DenisAlex services, Timișoara: certifying doctor, repatriation, embalming, commemorations, burials, exhumations, funeral constructions.',
    lead: 'We help with respect, in the most discreet way possible.',
    body: (
      <div className="wrap section pair">
        <div className="prose">
          <h2>Before the burial</h2>
          <ul>
            <li>a doctor to certify the death</li>
            <li>cosmetics and embalming</li>
            <li>repatriation of the deceased</li>
            <li>transfer of the deceased</li>
            <li>handling of the coffin</li>
          </ul>
        </div>
        <div className="prose">
          <h2>At the cemetery and afterwards</h2>
          <ul>
            <li>burials</li>
            <li>exhumations</li>
            <li>funeral constructions: vaults, <L to="monumente">tombstones</L> and others</li>
            <li>organising commemorations (parastas)</li>
          </ul>
        </div>
      </div>
    ),
  },

  contact: {
    title: 'Contact', nav: 'Contact', src: 'en/contact/', mod: '2011-05-17',
    desc: 'Contact DenisAlex, Timișoara: funeral services 0722 607 548 and 0740 244 469, monuments 0722 983 927. Addresses and e-mail.',
    lead: 'You can call us at any time of day or night. From abroad, dial +40 and leave out the first 0.',
    body: (
      <>
        <div className="wrap section pair">
          <div>
            <h2>Phone and e-mail</h2>
            <dl className="facts">
              <div><dt>Funeral services</dt><dd>{PHONES.funeral.map((n) => <Tel key={n} n={n} />)}</dd></div>
              <div><dt>Tombstones</dt><dd><Tel n={PHONES.monuments[0]} /></dd></div>
              <div><dt>Landline</dt><dd>{PHONES.landline.map((n) => <Tel key={n} n={n} />)}</dd></div>
              <div><dt>E-mail</dt><dd><Mail /></dd></div>
            </dl>
            <Gap>Office hours are not published, nor which office answers each landline. Please call before you come.</Gap>
          </div>
          <Pic id="birou" lang="en" eager />
        </div>
        <section className="band"><div className="wrap section">
          <h2>Where to find us</h2>
          <ul className="rows rows-3">
            <li><h3>Cemetery of Heroes (Cimitirul Eroilor)</h3><Address at="eroilor" /></li>
            <li><h3>Calea Șagului funeral home</h3><Address at="sagului" /></li>
            <li><h3>Stuparilor Cemetery</h3><Address at="stuparilor" /></li>
          </ul>
        </div></section>
        <div className="wrap section prose">
          <h2>About the company</h2>
          <p>DENISALEX SRL. The company’s website carries the note “Sistem de management certificat” (certified management system), ID C108-F109-12264138.</p>
          <Gap>The tax number, registered office, and the standard and validity of the certificate are not published on the website.</Gap>
          <p>Data protection: <a href={PRIVACY}>privacy policy on the official website</a> (in Romanian).</p>
        </div>
      </>
    ),
  },
}
