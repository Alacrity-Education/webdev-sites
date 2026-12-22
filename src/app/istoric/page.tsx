import React from 'react'
import { getPhoto } from '@/site/content'
import { pageMeta } from '@/site/meta'
import { OFFICIAL } from '@/site/nav'
import { Ext, PageHead, Section } from '@/site/parts'
import { Pic } from '@/site/Pic'

export const metadata = pageMeta(
  '/istoric',
  'Scurt istoric',
  'Istoria Teatrului „Alexandru Davila” Pitești, de la primele spectacole din secolul al XIX-lea până azi.',
)

const EARLY: [string, string][] = [
  ['1841', 'O trupă franceză condusă de Théodore Goffrey și Valéry dă spectacole în localul școlii normale.'],
  [
    '1852',
    'Documentele confirmă existența unui teatru la Pitești. Antreprenor este Ștefan Vlădeanu, iar regizor și profesor Constantin Halepliu. Se joacă în localul numit „La Hârdău”, luminat cu lumânări de seu.',
  ],
  ['1914', 'După șase ani de lucrări, sala Teatrului Comunal se deschide cu „O noapte furtunoasă”, a Teatrului Național din București.'],
  ['1916', 'Teatrul devine spital pentru răniții de război. Mai târziu, clădirea ajunge baie comunală.'],
]
const LATER: [string, string][] = [
  ['6 martie 1948', 'Primul spectacol al Teatrului Muncitoresc: „Insula păcii” de Evgheni Petrov, la cinematograful Aquila.'],
  ['1 februarie 1949', 'Devine Teatru de Stat, cu optsprezece actori. La 26 martie are premiera „Fiul meu” de Gergely Sandor.'],
  ['Octombrie 1949', 'Se înființează secția de păpuși, viitoarea „Așchiuță”.'],
  ['24 noiembrie 1955', 'Teatrul se întoarce în clădirea refăcută a fostului Teatru Comunal, cu „Boieri și țărani” de Alexandru Sever.'],
  ['1 noiembrie 1957', 'Se constituie secția de estradă, azi Secția Revistă „Constantin Zărnescu”.'],
  ['30 mai 1958', 'La premiera spectacolului „Vlaicu Vodă”, teatrul primește numele lui Alexandru Davila.'],
  ['13 mai 1975', 'Se deschide Studioul 125, azi Sala Studio „Liviu Ciulei”, după schițele lui Liviu Ciulei.'],
  ['1980', 'Studioul 125 găzduiește, timp de patru ediții, Reuniunea Studiourilor Teatrale.'],
  ['2001', 'Manifestarea este reluată ca Festivalul Național al Teatrului de Studio, devenit apoi internațional.'],
  ['2022', 'Prima ediție a Festivalului Internațional de Teatru „Liviu Ciulei”.'],
]
const List = ({ items }: { items: [string, string][] }) => (
  <ol className="timeline">
    {items.map(([when, what]) => (
      <li key={when}>
        <strong>{when}</strong>
        <p>{what}</p>
      </li>
    ))}
  </ol>
)

export default async function Page() {
  const [card, old] = await Promise.all([getPhoto(6), getPhoto(7)])
  return (
    <>
      <PageHead title="Scurt istoric">
        <p>Teatrul „Alexandru Davila” Pitești, arc peste timp.</p>
      </PageHead>
      <Section title="Primele scene din Pitești">
        <div className="split top-align">
          <List items={EARLY} />
          <figure>
            <Pic photo={card} sizes="(min-width: 768px) 50vw, 100vw" />
            <figcaption>Teatrul Comunal, pe o carte poștală veche.</figcaption>
          </figure>
        </div>
      </Section>
      <Section title="Din 1948 până azi" tint>
        <div className="split top-align">
          <List items={LATER} />
          <figure>
            <Pic photo={old} sizes="(min-width: 768px) 50vw, 100vw" />
            <figcaption>Teatrul în jurul anului 1980.</figcaption>
          </figure>
        </div>
      </Section>
      <Section title="Nume din istoria teatrului">
        <p>
          Între cei a căror activitate a rămas în memoria teatrului sunt Constantin Zărnescu, Ion Focșa, Ileana Focșa, Ileana Zărnescu, Angela Radoslavescu,
          Emilian Cortea, Dumitru Drăgan, Ion Roxin, Mirela Cioabă, Wilhelmina Câta, Carmen Roxin, Petrișor Stan, George Vraca,
          Ernest Maftei, Colea Răutu, Fory Etterle, Corado Negreanu, Tora Vasilescu, Tamara Vasilache, Alexandru Bocăneț,
          Julieta Strâmbeanu, Ștefan Tapalagă și mulți alții.
        </p>
        <p className="more">
          <Ext href={`${OFFICIAL}/4296-2/`}>Istoricul complet pe site-{'\u2060'}ul oficial</Ext>
        </p>
      </Section>
    </>
  )
}
