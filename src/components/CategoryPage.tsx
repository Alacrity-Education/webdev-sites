import React from 'react'
import { CyanoTable } from '@/blocks/CyanoTable'
import { Offer } from '@/blocks/Offer'
import { productsPath, sizeOf } from '@/catalog'
import { countOf, type Lang, T } from '@/i18n'
import type { Category } from '@/types'
import { ProductList } from './ProductList'
import { TempChart } from './TempChart'

/** Greases and pastes are chosen by temperature. */
const BY_TEMPERATURE = ['70', '75']

export const CategoryPage: React.FC<{ category: Category; lang: Lang }> = ({ category, lang }) => {
  const t = T[lang]
  return (
    <>
      <section className="category-hero">
        <div className="wrap">
          <div>
            <p className="crumb">
              <a href={productsPath(lang)}>{t.products}</a>
            </p>
            <h1>{category.name}</h1>
            <p className="lead">
              {countOf(sizeOf(category), lang)[0]!.toUpperCase() + countOf(sizeOf(category), lang).slice(1)}. {t.confirm}
            </p>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" height={200} src={`/desene/${category.key}.svg`} width={120} />
        </div>
      </section>
      <div className="wrap">
        <ProductList groups={category.groups} lang={lang} />
      </div>
      {category.key === '64' && <CyanoTable lang={lang} />}
      {BY_TEMPERATURE.includes(category.key) && (
        <section className="band wrap stack" id="temperatura">
          <h2>{t.chart.title}</h2>
          <p className="confirm">{t.temperature}</p>
          <TempChart category={category} lang={lang} />
        </section>
      )}
      <Offer lang={lang} subject={category.name} />
    </>
  )
}
