import { choreographers, hungarian, romanianSection, type Member } from '@content/people'
import { contact, people } from '@content/info'
import { premieres } from '@content/premieres'
import { shows } from '@content/shows'
import { Duo, Ext, PageHead, Placeholder } from '@/components/Parts'
import { href, OFFICIAL, type Lang, type Text } from '@/site/routes'
import { t } from '@/site/strings'

const TIMELINE: { year: string; text: Text }[] = [
  { year: '1956', text: { ro: 'Se înființează, la 13 septembrie, Ansamblul de Stat de cântece și jocuri. Pe 1 octombrie pornește la drum, cu 134 de membri.', hu: 'Október 1-jén, 134 taggal megalakul az Állami Székely Népi Együttes.' } },
  { year: '1957', text: { ro: 'Pe 31 mai are loc prima mare premieră, „Viszik a menyasszonyt”. În decembrie ansamblul joacă, cu mare succes, în capitală.', hu: 'Május 31-én tartják az első nagybemutatót, a Viszik a menyasszonyt címűt. Decemberben nagy sikerű fővárosi vendégszereplés.' } },
  { year: '1961', text: { ro: 'Ansamblul primește un nume nou, Ansamblul de Stat de Cântece și Dansuri din Târgu Mureș, și are 130 de membri. Repertoriul cuprinde aproape toate zonele folclorice ale țării.', hu: 'Az együttes új neve Marosvásárhelyi Állami Ének és Táncegyüttes, 130 taggal. Műsorai az ország csaknem valamennyi folklórövezetét átfogják.' } },
  { year: '1990', text: { ro: 'Ansamblul se organizează în două secții, română și maghiară, fiecare cu dansatorii și orchestra ei.', hu: 'Az együttes két tagozattal, románnal és magyarral működik tovább, mindkettő saját tánckarral és zenekarral.' } },
  { year: '1997', text: { ro: 'Trece în subordinea Consiliului Județean Mureș.', hu: 'Az intézmény a Maros Megyei Tanács fennhatósága alá kerül.' } },
  { year: '2018', text: { ro: 'Se înființează Asociația Pro Folk Dance, care sprijină activitatea ansamblului.', hu: 'Megalakul a háttéregyesület, a Pro Folk Dance Egyesület.' } },
  { year: '2024', text: { ro: 'În septembrie, Moldován-Horváth István preia conducerea ansamblului. Înaintea lui au fost directori Iosif Titi Boantă (1990–2010) și Barabási Attila Csaba (2010–2024).', hu: 'Szeptemberben az együttes vezetését Moldován-Horváth István veszi át. Elődei Iosif Titi Boantă (1990–2010) és Barabási Attila Csaba (2010–2024) voltak.' } },
  { year: '2025', text: { ro: '110 spectacole, 63 la sediu și 47 în turnee și deplasări. Ansamblul primește premiul „Magyar Művészetért”.', hu: '110 előadás, 63 a Székházban és 47 turnékon, kiszállásokon. Az együttes megkapja a Magyar Művészetért Díjat.' } },
  { year: '2026', text: { ro: 'Ansamblul împlinește 70 de ani, cu o premieră pe 28 octombrie.', hu: 'Az együttes október 28-án bemutatóval ünnepli 70. évfordulóját.' } },
]

export function History({ lang }: { lang: Lang }) {
  const ro = lang === 'ro'
  return (
    <>
      <PageHead
        lang={lang}
        title={ro ? 'Istoria ansamblului' : 'Az együttes története'}
        image="marbleGroup"
        lead={ro
          ? 'Ansamblul a fost înființat în 1956 ca să pună în valoare portul, obiceiurile, cântecele și jocurile celor ce locuiesc în zona Mureșului: români, maghiari, romi, sași și alte etnii.'
          : 'Az 1956-ban alakult együttes célja az autentikus folklór népszerűsítése és új táncosgenerációk nevelése. Legnagyobb létszámával és két tagozatával meghatározó az erdélyi hivatásos néptáncegyüttesek sorában.'}
      />
      <section className="wrap section">
        <h2>{ro ? 'Șaptezeci de ani' : 'Hetven év'}</h2>
        <ol className="timeline">
          {TIMELINE.map((x) => <li key={x.year}><strong>{x.year}</strong><p>{x.text[lang]}</p></li>)}
        </ol>
      </section>
      <section className="tint">
        <div className="wrap halves">
          <div>
            <h2>{ro ? 'Secția română' : 'A román tagozat'}</h2>
            {ro ? (
              <>
                <p>Dirijorii, coregrafii și interpreții secției cercetează și aduc pe scenă mai ales folclorul din județul Mureș: Mureșul Superior, Câmpia, Târnavele și Valea Gurghiului. În repertoriu sunt și jocuri și cântece din Bistrița, Maramureș, Bihor, Banat, Muntenia, Oltenia și Moldova.</p>
                <p>Cu ansamblul au lucrat coregrafii Teodor Vasilescu, Marin Barbu, Emilian Dumitru, Lăiță Săînescu, Florin Teodorescu și Corneliu Botoș.</p>
              </>
            ) : <p>A román tagozat elsősorban Maros megye román folklórját kutatja és viszi színpadra: a Felső-Maros mente, a Mezőség, a Küküllő mente és a Görgény völgye táncait és dalait. Műsorán az ország más vidékei is szerepelnek, Máramarostól Moldváig.</p>}
          </div>
          <div>
            <h2>{ro ? 'Secția maghiară' : 'A magyar tagozat'}</h2>
            {ro
              ? <p>Secția maghiară joacă dansuri și muzici tradiționale din Transilvania, montate de coregrafi din Transilvania și din Ungaria. Pe lângă spectacolele de folclor are în repertoriu teatru-dans după texte de Petőfi Sándor, Jókai Mór, Kányádi Sándor și Tamási Áron.</p>
              : <p>A magyar tagozat folklórműsorok mellett táncszínházi előadásokat is játszik, Petőfi Sándor, Jókai Mór, Kányádi Sándor és Tamási Áron művei nyomán. A Sodrásban, a Fehérlófia, a Kőműves Kelemen, a János vitéz és a Fekete piros a hazai és a külföldi közönséget egyaránt meghódította.</p>}
            <p><a href={href('shows', lang)}>{ro ? 'Repertoriul celor două secții' : 'A két tagozat műsorai'}</a></p>
          </div>
        </div>
      </section>
      <section className="wrap section">
        <h2>{ro ? 'Despre folclor și despre ansamblu' : 'A népművészetről és az együttesről'}</h2>
        <div className="halves">
          <figure className="quote">
            <blockquote lang="ro"><p>„[…] trebuie să veghem lângă această comoară, căci ea fiind a poporului este și a noastră, este a întregii suflări românești și apoi cine nu păstrează ce are, nu-i vrednic să aibă nimic.”</p></blockquote>
            <figcaption>Simion C. Mândrescu, 1895</figcaption>
          </figure>
          <figure className="quote">
            <blockquote lang="hu"><p>„Az együttes legfőbb ihletforrása a népdal és a néptánc. […] Testvérnépek szellemvilágára nyit ablakot, ha román, avagy német dallamot énekel, sajátosságunk méltóságának jegyében szólal meg, ha csíki vagy bihari magyar balladát elevenít fel régmúlt századok homályából.”</p></blockquote>
            <figcaption>Sütő András, Új Élet, 1982</figcaption>
          </figure>
        </div>
      </section>
      <section className="wrap section">
        <h2>{ro ? 'Premiere importante' : 'Fontosabb bemutatók'}</h2>
        <p className="intro">{ro ? 'Lista publicată de secția maghiară, din 1957 până în 2023.' : 'Időrendben, 1957-től 2023-ig.'}</p>
        <details className="more">
          <summary>{ro ? 'Arată lista completă' : 'A teljes lista'}</summary>
          <dl className="years">{premieres.map(([y, titles]) => <div key={y}><dt>{y}</dt><dd lang="hu">{titles.join('; ')}</dd></div>)}</dl>
        </details>
      </section>
      <section className="tint">
        <div className="wrap">
          <h2>{ro ? 'Fotografii de arhivă' : 'Régi képek'}</h2>
          <ul className="archive">
            {([['regi', 132], ['regi2', 146], ['regi3', 132], ['regi4', 139]] as const).map(([f, h], i) => (
              <li key={f}><img src={`https://www.marosme.ro/images/${f}.jpg`} width={200} height={h} loading="lazy" alt={ro ? `Fotografie din primele decenii ale ansamblului, ${i + 1}` : `Fénykép az együttes első évtizedeiből, ${i + 1}`} /></li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}

const Faces = ({ group, lang, names }: { group: { name: Text; members: Member[] }; lang: Lang; names: Lang }) => (
  <section className="company">
    <h3>{group.name[lang]}</h3>
    <ul className="faces">
      {group.members.map((m) => (
        <li key={m.name}>
          {m.photo ? <img src={m.photo} width={150} height={200} alt="" loading="lazy" /> : <span className="face-none">{lang === 'ro' ? 'Fotografie de completat' : 'Hiányzó fénykép'}</span>}
          <span lang={names}>{m.name}</span>
          {m.role[lang] && <small>{m.role[lang]}</small>}
        </li>
      ))}
    </ul>
  </section>
)

export function Team({ lang }: { lang: Lang }) {
  const ro = lang === 'ro'
  const romanian = (
    <section className="wrap section" key="ro" id="sectia-romana">
      <h2>{ro ? 'Secția română' : 'Román tagozat'}</h2>
      <p className="intro">{ro ? 'Coregraf: Florin Cerghedi.' : 'Koreográfus: Florin Cerghedi.'}</p>
      {romanianSection.map((g) => <Faces key={g.name.ro} group={g} lang={lang} names="ro" />)}
      <Placeholder>{ro ? 'De confirmat de ansamblu: componența actuală a secției române. Lista și portretele sunt cele de pe site-ul oficial, care nu au dată.' : 'Az együttes megerősítésére vár: a román tagozat jelenlegi névsora. A lista és az arcképek a hivatalos román honlapról valók, keltezés nélkül.'}</Placeholder>
    </section>
  )
  const magyar = (
    <section className="wrap section" key="hu" id="sectia-maghiara">
      <h2>{ro ? 'Secția maghiară' : 'Magyar tagozat'}</h2>
      {hungarian.slice(1).map((g) => <Faces key={g.name.ro} group={g} lang={lang} names="hu" />)}
    </section>
  )
  return (
    <>
      <PageHead lang={lang} title={ro ? 'Echipa' : 'Társulat'} lead={ro ? 'Dansatori, muzicieni și soliști din cele două secții, și oamenii care le organizează spectacolele.' : 'A két tagozat táncosai, zenészei és szólistái, valamint az előadások szervezői.'} />
      <section className="wrap section">
        <h2>{ro ? 'Conducerea și organizarea' : 'Vezetőség és szervezés'}</h2>
        <ul className="people">
          {people.map((p) => <li key={p.name.ro}><strong>{p.name[lang]}</strong><span>{p.role[lang]}</span></li>)}
        </ul>
        <p className="after"><a href={href('contact', lang)}>{ro ? 'Date de contact' : 'Elérhetőségek'}</a></p>
      </section>
      {ro ? [romanian, magyar] : [magyar, romanian]}
    </>
  )
}

export function Choreographers({ lang }: { lang: Lang }) {
  const ro = lang === 'ro'
  const slug = (title: string) => shows.find((s) => s.title === title)?.slug
  return (
    <>
      <PageHead lang={lang} title={ro ? 'Coregrafi' : 'Koreográfusaink'} lead={ro ? 'Cinci coregrafi care au creat spectacole împreună cu secția maghiară.' : 'Öt alkotó, akik műsorokat készítettek a Maros Művészegyüttessel.'} />
      <div className="wrap section stack">
        {choreographers.map((c) => (
          <article key={c.name} className="person">
            <img src={c.photo.src} width={c.photo.width} height={c.photo.height} alt={ro ? `Portret: ${c.name}` : `${c.name} portréja`} loading="lazy" />
            <div>
              <h2 lang="hu">{c.name}</h2>
              {c.bio[lang].map((p) => <p key={p}>{p}</p>)}
              <h3>{ro ? 'Spectacole cu ansamblul' : 'A Maros Művészegyüttessel készített műsorai'}</h3>
              <ul className="inline">
                {c.works.map(([w, y]) => <li key={w}><span lang="hu">{slug(w) ? <a href={href('shows', lang, slug(w))}>{w}</a> : w}</span> ({y})</li>)}
              </ul>
            </div>
          </article>
        ))}
        <p><Ext to="https://www.marosme.ro/kor.php" lang={lang}>{ro ? 'Biografiile complete, în maghiară' : 'Teljes életrajzok a hivatalos oldalon'}</Ext></p>
      </div>
      {ro && (
        <section className="tint">
          <div className="wrap">
            <h2>Coregrafii secției române</h2>
            <p className="measure">Coregraful secției este Florin Cerghedi. În repertoriu se regăsesc și coregrafii semnate de Teodor Vasilescu, Marin Barbu, Emilian Dumitru, Lăiță Săînescu, Florin Teodorescu și Corneliu Botoș.</p>
            <Placeholder>De completat de ansamblu: biografii și fotografii pentru coregrafii secției române.</Placeholder>
          </div>
        </section>
      )}
    </>
  )
}

export function Association({ lang }: { lang: Lang }) {
  const ro = lang === 'ro'
  return (
    <>
      <PageHead lang={lang} title={t(lang).nav.association} image="marbleBand" lead={ro ? 'Asociația care sprijină ansamblul, înființată în august 2018.' : 'Az erdélyi magyar néptánc szolgálatában: a Maros Művészegyüttes 2018 augusztusában alakult háttéregyesülete.'} />
      <div className="wrap section halves">
        <div>
          <h2>{ro ? 'Ce face' : 'Mit csinál?'}</h2>
          {ro ? (
            <>
              <p>Asociația ajută la organizarea de festivaluri în țară și în străinătate, de tabere, ateliere și spectacole, scrie și derulează proiecte cu finanțare și pune la dispoziție sprijin tehnic și logistic.</p>
              <p>Scopul ei este același cu al ansamblului: să facă folclorul cunoscut la orice vârstă. O preocupare aparte sunt tinerii dansatori și muzicieni, care învață dansuri și instrumente populare și au ocazii să urce pe scenă.</p>
              <p>Președintele asociației este Barabási Attila Csaba.</p>
            </>
          ) : (
            <>
              <p>Az egyesület rendezvények szervezésével, hazai és nemzetközi pályázatok lebonyolításával támogatja az intézményt: fesztiválokkal, népi tematikájú táborokkal, workshopokkal, technikai és logisztikai eszköztárával.</p>
              <p>Céljai közösek az együttesével: a népi kultúra, a folklór és a hagyományőrzés népszerűsítése minden korosztály körében. Kiemelten figyel az új táncos- és zenészgenerációk nevelésére, a néptánc és a népi hangszerek tanítására.</p>
              <p>Az egyesület elnöke Barabási Attila Csaba.</p>
            </>
          )}
        </div>
        <div>
          <h2>{ro ? 'Susținătorii ansamblului' : 'Támogatóink'}</h2>
          <ul className="plain">
            <li>{ro ? 'Consiliul Județean Mureș' : 'Maros Megyei Tanács'}</li>
            <li>Visit Mureș</li>
            <li lang="hu">Communitas Alapítvány</li>
            <li lang="hu">Bethlen Gábor Alap</li>
            <li lang="hu">Emberi Erőforrások Minisztériuma</li>
            <li lang="hu">Nemzeti Kulturális Alap</li>
          </ul>
          <p className="after"><Ext to={ro ? OFFICIAL.hu : `${OFFICIAL.hu}/alap.php`} lang={lang}>{ro ? 'Site-ul secției maghiare' : 'Az egyesület a hivatalos oldalon'}</Ext></p>
          <p><a href={contact.facebook}>Facebook</a></p>
        </div>
      </div>
    </>
  )
}
