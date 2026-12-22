import React from 'react'
import { Ext, NewsCard, NewsRows, PageHead, Todo } from '@/site/components/ui'
import { news, type NewsCat } from '@/site/content'
import { OFFICIAL } from '@/site/facts'
import { pageMeta } from '@/site/meta'

const CATS: Record<string, { cat: NewsCat; title: string; lead: string }> = {
  'centru-reabilitare': { cat: 'centru', title: 'Noutăți de la Centru', lead: 'Animale îngrijite și eliberate de echipa Centrului pentru Reabilitarea Faunei Sălbatice.' },
  recomandari: { cat: 'recomandari', title: 'Recomandări', lead: 'Sfaturi și puncte de vedere ACDB despre natură și oameni.' },
  'rapoarte-anuale': { cat: 'rapoarte', title: 'Rapoarte anuale', lead: 'Sumarul activităților noastre, an de an.' },
}
const PDF = 'https://drive.google.com/file/d/12rfOIrQDMVtuFlwdwkPp1HxZ4ByatmTZ/view?usp=sharing'

type Props = { params: Promise<{ categorie: string }> }
export const dynamicParams = false
export const generateStaticParams = () => Object.keys(CATS).map((categorie) => ({ categorie }))
export const generateMetadata = async ({ params }: Props) => {
  const { categorie } = await params
  return pageMeta(`/stiri/${categorie}`, CATS[categorie]!.title, CATS[categorie]!.lead)
}

export default async function Page({ params }: Props) {
  const { categorie } = await params
  const c = CATS[categorie]!
  const items = (await news()).filter((n) => n.cat === c.cat)
  const [pics, rest] = [items.filter((n) => n.photo), items.filter((n) => !n.photo)]
  return (
    <>
      <PageHead lead={c.lead} title={c.title} up={{ label: 'Noutăți', href: '/stiri' }} />
      <div className="band">
        <div className="wrap">
          {pics.length > 0 && (
            <ul className="cards three">
              {pics.map((n) => (
                <NewsCard key={n.path} level="h2" n={n} />
              ))}
            </ul>
          )}
          {rest.length > 0 && (
            <section className={pics.length ? 'after' : undefined}>
              <h2 className={pics.length ? undefined : 'vh'}>{pics.length ? 'Alte articole' : 'Rapoarte'}</h2>
              <NewsRows items={rest} />
            </section>
          )}
          {c.cat === 'rapoarte' && (
            <>
              <p className="more">
                <Ext href={PDF}>Raportul anual 2023 (PDF)</Ext>
              </p>
              <p>
                <Todo>rapoartele anuale pentru 2024 și 2025</Todo>
              </p>
            </>
          )}
          <p className="more">
            <Ext href={`${OFFICIAL}/stiri/${categorie}`}>Toate articolele pe site-⁠ul oficial</Ext>
          </p>
        </div>
      </div>
    </>
  )
}
