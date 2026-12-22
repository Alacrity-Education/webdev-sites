import React from 'react'
import { getPhoto } from '@/site/content'
import { FestList, type FestRow } from '@/site/Fest'
import { pageMeta } from '@/site/meta'
import { Docs, PageHead, Section, Todo } from '@/site/parts'
import { Pic } from '@/site/Pic'
import { Edition } from '@/site/Programme'

export const metadata = pageMeta(
  '/festivalul-liviu-ciulei',
  'Festivalul Internațional de Teatru „Liviu Ciulei”',
  'Festivalul Internațional de Teatru „Liviu Ciulei” de la Pitești: edițiile din 2026, 2025 și 2024, cu spectacolele invitate.',
)

const E2026: FestRow[] = [
  ['2026-10-31', 'Ultima oră', 'De Mihail Sebastian, regia Răzvan Săvescu. Teatrul „Alexandru Davila”, Pitești.', '/repertoriu/ultima-ora'],
  ['2026-11-01', 'Zăpezile de altădată', 'De Dumitru Solomon, regia Mircea Cornișteanu. Teatrul Național „Marin Sorescu”, Craiova.', 'zapezile-de-altadata'],
  ['2026-11-07', 'Moartea unui comis voiajor', 'De Arthur Miller, regia Mădălin Hîncu. Teatrul „Maria Filotti”, Brăila.', 'moartea_unui_comis_voiajor'],
  ['2026-11-08', 'Cartierul latin', 'De Pierre Chesnot, regia Emil Gaju. Teatrul „B. P. Hașdeu”, Cahul, Republica Moldova.', 'cartierul_latin'],
  ['2026-11-14', 'Mai e vreun candidat?', 'După I. L. Caragiale, concept, adaptare și muzică Ada Milea. Teatrul Național „I. L. Caragiale”, București.', 'mai_e_vreun_candidat'],
  ['2026-11-15', 'O noapte furtunoasă', 'De I. L. Caragiale, regia Sorin Militaru. Teatrul Dramatic „I. D. Sîrbu”, Petroșani.', 'o_noapte_furtunoasa'],
  ['2026-11-21', 'Tenor de împrumut', 'De Ken Ludwig, regia Dan Tudor. Teatrul „Toma Caragiu”, Ploiești.', 'tenor_de_imprumut'],
  ['2026-11-22', 'Hecuba', 'De Euripide, regia Rui Madeira. Compania de Teatru Braga, Portugalia.', 'hecuba'],
  ['2026-11-28', 'Oameni, locuri și lucruri', 'De Duncan Macmillan, regia Horia Suru. Teatrul de Vest, Reșița.', 'oameni_locuri_si_lucruri'],
  ['2026-11-29', 'Cerere în căsătorie', 'De A. P. Cehov, regia Alexandru Grecu. Meskheti State Theatre, Akhaltsikhe, Georgia.', 'cerere_in_casatorie'],
]
const E2025: FestRow[] = [
  ['2025-11-01', 'Playlist', 'De Ema Stere. Teatrul „Alexandru Davila”, Pitești.', '/repertoriu/playlist'],
  ['2025-11-02', 'Frumos e în septembrie la Veneția', 'De Teodor Mazilu. Teatrul Național „I. L. Caragiale”, București.', 'frumos-e-in-septembrie-la-venetia'],
  ['2025-11-08', 'O casă deschisă', 'De Will Eno. Teatrul Odeon, București.', 'o-casa-deschisa'],
  ['2025-11-09', 'Nuntă în Oaș', 'De Anca Munteanu. Teatrul de Nord, Satu Mare.', 'nunta_in_oas'],
  ['2025-11-15', 'Weekend de adio', 'De William Douglas Home. Teatrul „George Ciprian”, Buzău.', 'weekend_de_adio'],
  ['2025-11-16', 'Cabaretul cuvintelor', 'De Matei Vișniec. Teatrul Municipal „Matei Vișniec”, Suceava.', 'cabaretul_cuvintelor'],
  ['2025-11-22', 'Fracturi', 'De Mihaela Michailov. Teatrul „Alexandru Davila”, Pitești. Premieră absolută.', '/repertoriu/fracturi'],
  ['2025-11-23', 'Toc Toc', 'De Laurent Baffie. Teatrul Național „Marin Sorescu”, Craiova.', 'toc-toc'],
  ['2025-11-29', 'Corpul femeii ca un câmp de luptă', 'De Matei Vișniec. Teatrul Dramatic de Stat „Sandro Akhmeteli”, Tbilisi, Georgia.', 'corpul_femeii'],
  ['2025-11-30', 'Frumoasă și cool', 'De Alexandra Ares. Coproducție cu Teatrul „Satiricus I. L. Caragiale”, Chișinău.', '/repertoriu/frumoasa-si-cool'],
]
const E2024: FestRow[] = [
  ['2024-11-02', 'Slugă la doi stăpâni', 'De Carlo Goldoni, regia Bogdan Cioabă. Teatrul „Alexandru Davila”, Pitești.', '/repertoriu/sluga-la-doi-stapani'],
  ['2024-11-03', 'Zeul măcelului', 'De Yasmina Reza, regia Sorin Militaru. Teatrul Szigligeti, Ungaria. În limba maghiară, cu supratitrare în română.', 'zeul-macelului'],
  ['2024-11-09', 'Scufița dubioasă – pe urmele unui copil rătăcit', 'Text și regie: Sarkis Tcheumlekdjian. Compania Premier Acte, Franța. În limba franceză, cu supratitrare în română.', 'scufita-dubioasa'],
  ['2024-11-10', 'Nastasia – o poveste de cartier', 'De George Mihail Zamfirescu, rescriere de Victor Ioan Frunză. Teatrul „Sică Alexandrescu”, Brașov.', 'nastasia-o-poveste-de-cartier'],
  ['2024-11-16', 'O poveste super fericită', 'De Jon Brittain. Teatrul „Bacovia”, Bacău.', 'o-poveste-super-fericita'],
  ['2024-11-17', 'Amintiri din copilărie', 'De Ion Creangă. Teatrul „Ion Creangă”, București.', 'amintiri_din_copilarie_tic'],
  ['2024-11-23', 'Falsa servitoare', 'De Pierre de Marivaux, regia Alexandru Mâzgăreanu. Teatrul „Maria Filotti”, Brăila.', 'falsa-servitoare'],
  ['2024-11-24', '…escu', 'De Tudor Mușatescu. Teatrul „Stela Popescu”, București, în parteneriat cu Teatrul „Satiricus I. L. Caragiale”, Chișinău.', 'escu'],
  ['2024-11-30', 'Aniversarea', 'De Cosmin Teodor Pană, regia Vlad Trifaș. Teatrul „George Ciprian”, Buzău.', 'aniversarea'],
  ['', 'Absolventul', 'Adaptare de Terry Johnson, regia Vlad Massaci. Teatrul „Alexandru Davila”, Pitești.', 'absolventul-festival-liviu-ciulei-2024'],
]

export default async function Page() {
  const poster = await getPhoto(9)
  return (
    <>
      <PageHead title="Festivalul Internațional de Teatru „Liviu Ciulei”">
        <p>Are loc toamna, în Sala Mare. Prima ediție a fost în 2022.</p>
      </PageHead>
      <Section title="Ediția a V-a, 2026: „Prezentul clasic”">
        <div className="split top-align wide-left">
          <div>
            <p className="edition">
              31 octombrie – 29 noiembrie 2026, de la ora 19:00. <Edition from="2026-10-31" to="2026-11-29" />
            </p>
            <FestList rows={E2026} />
          </div>
          <div className="stack">
            <Pic photo={poster} sizes="(min-width: 768px) 40vw, 100vw" />
            <Todo>datele și tema ediției din 2027.</Todo>
          </div>
        </div>
      </Section>
      <Section title="Ediția a IV-a, 2025: „Iubire captivă”" tint>
        <p className="edition">
          1–30 noiembrie 2025, în Anul Dramaturgiei Feminine Românești Contemporane. Festivalul a avut și șase lansări de carte
          și expoziția „The (Evil) Eye of Truth”.
        </p>
        <FestList rows={E2025} />
        <Docs items={[['Catalogul festivalului, 2025 (PDF)', '2025/11/CATALOG-FESTIVAL-2025-DE-PUS-PE-SITE4.pdf']]} />
      </Section>
      <Section title="Ediția a III-a, 2024: „Storytellers”">
        <p className="edition">2 noiembrie – 1 decembrie 2024.</p>
        <FestList rows={E2024} />
      </Section>
    </>
  )
}
