import { Docs, Ext, PageHead } from '@/site/components/ui'
import { OFFICIAL } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/cercetare/traditii-vii',
  'Tradiții vii',
  'Locuri, oameni, obiceiuri, mărturii: proiect de cercetare a folclorului din județul Cluj, cofinanțat de AFCN în 2022.',
)
const d = (label: string, slug: string, note?: string) => ({ label, href: `${OFFICIAL}/${slug}/`, note })
const STORIES = [
  d('Zamă albă, o rețetă din satul Negreni', 'zama-alba-o-reteta-inedita-din-satul-negreni'),
  d('Făcutu’ jinarsului de prune', 'facutu-jinarsului-de-prune'),
  d('Colecția etnografică din satul Răchițele', 'colectia-etnografica-din-satul-rachitele-o-marturie-despre-traitorii-acestor-locuri'),
  d('Pâinea de pomană – colacii în prapori', 'painea-de-pomana-colacii-in-prapori'),
  d('Claca la sâlvoi', 'claca-la-salvoi'),
  d('Nostalgii la înstruțatu’ boului', 'nostalgii-la-instrutatu-boului'),
  d('Târgu’ cireșelor din Berchieșu', 'targu-cireselor-din-berchiesu-locul-unde-se-planuiau-nuntile-pentru-urmatorul-an'),
  d('Plăcinte de dulce și de post', 'placinte-de-dulce-si-de-post'),
]
const SHOWS = [
  d('Oameni', 'oameni', 'Sufletul satului clujean, prin ochii celor care trăiesc acolo'),
  d('Locuri', 'locuri', 'Rodul conlucrării dintre oamenii locului și natură'),
  d('Locuire', 'locuire', 'Case și interioare în care trecutul se întâlnește cu prezentul'),
  d('Ocupații', 'ocupatii', 'Obiecte făurite și folosite zi de zi, păstrate în colecțiile sătești'),
  d('Obiceiuri', 'obiceiuri', 'Obiceiurile de altădată, reconstituite'),
]

export default function Page() {
  return (
    <>
      <PageHead lead="Locuri, oameni, obiceiuri, mărturii. Proiect din 2022." title="Tradiții vii" />
      <div className="wrap band with-side">
        <div className="prose">
          <h2>Despre proiect</h2>
          <p>
            Proiectul a cercetat patrimoniul cultural imaterial din toate zonele etnofolclorice ale județului. Echipa a
            lucrat întâi în arhive, în literatura de specialitate și online, apoi pe teren, în șase localități, cu
            interviuri, chestionare, fotografii și înregistrări.
          </p>
          <p>
            Scopul: să fie documentate tradițiile practicate încă și cele păstrate doar în memoria vârstnicilor, ca să
            ajungă la generația tânără.
          </p>
          <h2>Colecția de mărturii</h2>
          <p>Un „muzeu al satului, dedicat patrimoniului imaterial”: povestiri, amintiri și istorii personale.</p>
          <Docs items={STORIES} />
          <p className="more">
            <Ext href={`${OFFICIAL}/colectia-de-marturii/`}>Toate mărturiile</Ext>
          </p>
          <h2>Expoziții virtuale</h2>
          <Docs items={SHOWS} />
        </div>
        <aside>
          <h2>Pe scurt</h2>
          <dl className="facts stack">
            <dt>Cercetare</dt>
            <dd>iulie–noiembrie 2022</dd>
            <dt>Buget</dt>
            <dd>101.400 lei, din care 70.000 lei de la Administrația Fondului Cultural Național</dd>
            <dt>Partener</dt>
            <dd>Muzeul Etnografic al Transilvaniei</dd>
            <dt>Colaboratori</dt>
            <dd>Primăria Comunei Negreni și Asociația culturală „Pro Vision”</dd>
          </dl>
          <p className="note">
            Proiectul nu reprezintă în mod necesar poziția Administrației Fondului Cultural Național. AFCN nu este
            responsabilă de conținutul proiectului sau de modul în care rezultatele lui pot fi folosite. Acestea sunt în
            întregime responsabilitatea beneficiarului finanțării.
          </p>
        </aside>
      </div>
    </>
  )
}
