import React from 'react'
import { getPhoto } from '@/site/content'
import { pageMeta } from '@/site/meta'
import { OFFICIAL, REPORT_2025 } from '@/site/nav'
import { Ext, Fact, PageHead, Section } from '@/site/parts'
import { Pic } from '@/site/Pic'

export const metadata = pageMeta(
  '/prezentare',
  'Prezentare',
  'Teatrul de Păpuși „Prichindel” Alba Iulia, înființat în 1952: misiune, programe pentru copii și familii, premii.',
)

const AWARDS: [string, string][] = [
  ['2023', 'Premiul pentru sinteza mijloacelor păpușărești, „Hansel & Gretel – o poveste urbană”, Gala Aniversară Țăndărică, București'],
  ['2023', 'Premiul pentru muzică, „Ciobanul și Domnița”, compozitor Cári Tibor, Festivalul „Gulliver”, Galați'],
  ['2019', 'Premiul pentru regie, „Mica vrăjitoare”, regia Todor Valov, Festivalul „Sub căciula lui Guguță”, Chișinău'],
  ['2018', 'Premiul special al Senatului UNITER, pentru Festivalul Internațional de Teatru „Povești”'],
  ['2018', 'Premiul de popularitate, „Capra cu trei iezi”, Festivalul „Sub bagheta lui Merlin”, Timișoara'],
  ['2017', 'Premiul pentru regie, „Mica vrăjitoare”, Festivalul „Sub bagheta lui Merlin”, Timișoara'],
  ['2017', 'Premiul pentru scenografie, „Povestea lui Muck cel Mic”, Festivalul „Sub căciula lui Guguță”, Chișinău'],
  ['2016', 'Premiul special al juriului pentru atmosfera spectacolului, „Povestea lui Muck cel Mic”, Festivalul „Puck”, Cluj-Napoca'],
]

export default async function About() {
  const [hall, outside] = await Promise.all([getPhoto(1), getPhoto(6)])
  return (
    <>
      <PageHead title="Prezentare">
        <p>Teatru de păpuși profesionist la Alba Iulia, din 1952.</p>
      </PageHead>
      <Section>
        <div className="prose">
          <p>
            Teatrul de Păpuși „Prichindel” este o instituție publică de cultură, în subordinea Consiliului Județean Alba din
            1995. A fost înființat de Ministerul Culturii, prin decizia nr. 201 din 1 septembrie 1952, ca teatru de păpuși
            profesionist.
          </p>
          <p>
            Joacă titluri din literatura română și universală, la sediu, în cămine și case de cultură din județ sau în
            spații neconvenționale, și participă la festivaluri din țară și din străinătate. Este singura instituție de
            repertoriu din județ.
          </p>
          <p>
            Misiunea lui este să educe publicul prin artă și să promoveze arta spectacolului. Managerul teatrului este
            Ioana Bogățan.
          </p>
        </div>
        <Pic photo={hall} sizes="(min-width: 1180px) 1180px, 90vw" className="wide" />
        <dl className="facts">
          <Fact title="196 de evenimente">în 2025: spectacole, expoziții, lansări, concerte și conferințe</Fact>
          <Fact title="22.568 de beneficiari">în 2025, plătitori și neplătitori</Fact>
          <Fact title="135 de locuri">fixe în sala teatrului, plus 20 mobile</Fact>
        </dl>
        <p className="note">
          Surse: <Ext href={`${OFFICIAL}prezentare/`}>prezentarea teatrului</Ext> și{' '}
          <Ext href={REPORT_2025}>raportul de activitate pe 2025</Ext> (PDF, 80 MB).
        </p>
      </Section>
      <Section title="Programe și proiecte" tint>
        <dl className="facts">
          <Fact title="Ora de teatru">Copiii află ce este o scenă și cum se poartă un spectator, apoi văd un spectacol.</Fact>
          <Fact title="La teatru cu familia și prietenii">Spectacole la sediu, sâmbăta la matineu, pentru toate vârstele.</Fact>
          <Fact title="Caravana cu Păpuși">
            Spectacole și lecții de teatru în școli, grădinițe și cămine culturale. <a href="/grupuri">Pentru grupuri</a>
          </Fact>
          <Fact title="Povești noi pentru copii">Titluri noi care completează repertoriul, cu regizori din țară și din străinătate.</Fact>
          <Fact title="Spectacole de odinioară">Reluarea pieselor îndrăgite din stagiunile trecute.</Fact>
          <Fact title="Prichindel la festival!">Spectacolele teatrului, la festivaluri din țară și din străinătate.</Fact>
          <Fact title="Festivalul „Povești”">
            Teatru pentru copii și adulți, în luna mai. <a href="/festival">Despre festival</a>
          </Fact>
          <Fact title="Sărbătoarea lui Prichindel">
            Ziua Copilului, 1 Decembrie, sărbătorile de iarnă și alte zile importante, împreună cu publicul.
          </Fact>
          <Fact title="Gesturi pentru toți">
            Pentru copii din centre de plasament și școli ajutătoare și pentru persoane cu dizabilități.
          </Fact>
          <Fact title="Micul actor">
            Ateliere de actorie, animație și improvizație. <a href="/ateliere">Despre ateliere</a>
          </Fact>
          <Fact title="Povestea locului">Tradiții și povești din județul Alba, aduse pe scenă.</Fact>
          <Fact title="Interconnect">Legătura cu teatrele, festivalurile și premierele din restul țării.</Fact>
        </dl>
        <Pic photo={outside} sizes="(min-width: 1180px) 1180px, 90vw" className="wide low" />
      </Section>
      <Section title="Premii">
        <dl className="years">
          {AWARDS.map(([year, text]) => (
            <div key={text}>
              <dt>{year}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
        <p className="more">
          <Ext href={`${OFFICIAL}prezentare/`}>Palmaresul complet, din 1973</Ext>
        </p>
      </Section>
    </>
  )
}
