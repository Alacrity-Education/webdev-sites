import React from 'react'
import { getShows } from '@/site/content'
import { DateList, Status } from '@/site/Dates'
import { pageMeta } from '@/site/meta'
import { FACEBOOK } from '@/site/nav'
import { Ext, PageHead, Section } from '@/site/parts'

export const metadata = pageMeta(
  '/noutati',
  'Noutăți și program',
  'Noutăți de la Teatrul „Vasilache” din Botoșani: spectacole anunțate, programul „Povestiri din copilărie”, premiere și festivaluri.',
)

const CREANGA = [
  'ursul-pacalit-de-vulpe',
  'capra-cu-trei-iezi',
  'punguta-cu-doi-bani',
  'soacra-cu-trei-nurori',
  'danila-prepeleac',
]

export default async function News() {
  const shows = await getShows()
  const by = (slug: string) => shows.find((s) => s.slug === slug)!
  const dodo = by('elefantelul-curios')
  return (
    <>
      <PageHead title="Noutăți și program">
        <p>
          La 22 decembrie 2026 teatrul nu publicase o dată următoare. Anunțurile noi apar pe{' '}
          <Ext href={FACEBOOK}>pagina de Facebook</Ext>.
        </p>
      </PageHead>
      <Section title="La Teatrul Vasilache vine Dodo, elefănțelul curios">
        <DateList sessions={dodo.sessions!} />
        <p>
          <Status sessions={dodo.sessions!} />
        </p>
        <p>
          <a href={`/spectacole/${dodo.slug}`}>„{dodo.title}”</a>, spectacol muzical și interactiv de
          Valentin Dobrescu, după o idee de Rudyard Kipling. Au jucat Ana Apetrei, Andrei Bordianu, Oana
          Asofiei și Cosmin Tanasă. Preț bilet: 20 de lei.
        </p>
      </Section>
      <Section title="„Povestiri din copilărie”, martie 2026" tint>
        <p>
          Program pentru aniversarea zilei de naștere a lui Ion Creangă (1 martie 1837). Preșcolarii și
          școlarii mici care au venit la toate spectacolele au fost așteptați cu premii.
        </p>
        <ul className="programme">
          {CREANGA.map((slug) => (
            <li key={slug}>
              <h3>
                <a href={`/spectacole/${slug}`}>{by(slug).title}</a>
              </h3>
              <DateList sessions={by(slug).sessions!} />
            </li>
          ))}
        </ul>
      </Section>
      <Section title="Teatrul în 2025">
        <ul className="list">
          <li>
            <strong>Două premiere:</strong>{' '}
            <a href="/spectacole/intamplari-din-padurea-vesela">„Întâmplări din Pădurea Veselă”</a>, la 27
            aprilie, și <a href="/spectacole/hotomanii-acrobati">„Hoțomanii acrobați”</a>, la 7 decembrie.
          </li>
          <li>
            <strong>Un trofeu la Cahul:</strong>{' '}
            <a href="/spectacole/danila-prepeleac">„Dănilă Prepeleac”</a> a primit trofeul Festivalului
            Internațional „Teatru fără Frontiere” (15–18 octombrie).
          </li>
          <li>
            <strong>Săptămâna Teatrului pentru Copii:</strong> în prima săptămână din iunie, câte un
            spectacol gratuit pe zi, la teatru, la Amfiteatrul Cornișa și în parcurile orașului.
          </li>
          <li>
            <strong>Festivaluri:</strong> „Zilele Teatrului Matei Vișniec” la Suceava, „Cărăbuș” la Brăila,
            Festivalul de artă medievală „Ștefan cel Mare” la Suceava și Festivalul Instituțiilor de
            Cultură la Botoșani.
          </li>
          <li>
            <strong>În deplasare:</strong> spectacole la Săveni, Dorohoi, Putna, Vicovu de Sus, Suceava,
            Siret, Rădăuți și Fălticeni.
          </li>
        </ul>
      </Section>
      <Section title="Mai vechi">
        <ul className="list">
          <li>
            <strong>15 decembrie 2019.</strong> Gala Premiilor Teatrului „Vasilache”. Regizorul Valentin
            Dobrescu și actrițele Aurica Dobrescu și Ibica Leonte au primit titlul de Societar de onoare.
          </li>
          <li>
            <strong>Interviu cu actrița Marcela Motoc</strong>, de Sorin Ciociu, despre teatru și
            spectacolul „Fata din Curcubeu”, jucat la Botoșani.{' '}
            <Ext href="https://easteuropeanculturalcentre.org/projects/fata-din-curcubeu/#interviu">
              Citește interviul
            </Ext>
          </li>
        </ul>
      </Section>
    </>
  )
}
