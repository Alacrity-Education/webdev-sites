import React from 'react'
import { say, type Lang } from '@/lib/i18n'
import type { Allergen, Category, Dish, Menu, Texts } from '@/types'
import { joined } from './Text'

/** "1, 3" becomes "1 gluten, 3 lapte": the numbers as published, with their names from the official list. */
const Allergens: React.FC<{ codes: string; list: Allergen[]; lang: Lang; t: Texts }> = ({ codes, list, lang, t }) => (
  <span className="allergens">
    {t.ui.allergens}:{' '}
    {codes.split(', ').map((code, i) => {
      const a = list.find((x) => x.code === code)
      if (!a) throw new Error(`content/globals/menu.json: allergen "${code}" is not in the list`)
      return (
        <React.Fragment key={code}>
          {i > 0 && ', '}
          <span className="nowrap">
            <b>{code}</b> {say(a.short, lang)}
          </span>
        </React.Fragment>
      )
    })}
  </span>
)

export const DishRow: React.FC<{ dish: Dish; menu: Menu; lang: Lang; t: Texts }> = ({ dish, menu, lang, t }) => (
  <li className="dish">
    <p className="dish-line">
      <span className="dish-name">
        {joined(say(dish.name, lang))}
        {dish.new && <span className="tag">{t.ui.isNew}</span>}
      </span>
      <span aria-hidden="true" className="dots" />
      <span className="price">
        {dish.price}
        {' '}
        {t.ui.lei}
      </span>
    </p>
    {dish.ingredients && <p className="dish-what">{joined(say(dish.ingredients, lang))}</p>}
    <p className="dish-meta">
      <span className="nowrap">{dish.qty}</span>
      {dish.allergens && (
        <>
          {' · '}
          <Allergens codes={dish.allergens} lang={lang} list={menu.allergens} t={t} />
        </>
      )}
    </p>
  </li>
)

/** One category of the menu. `heading` is left out when the page title already names it. */
export const CategoryBlock: React.FC<{ category: Category; menu: Menu; lang: Lang; t: Texts; heading: boolean }> = ({ category, menu, lang, t, heading }) => {
  const Sub = heading ? 'h3' : 'h2'
  const short = category.groups.every((g) => g.items.every((i) => !i.allergens || !i.ingredients))
  return (
    <section className="category" id={category.id}>
      {heading && <h2>{say(category.name, lang)}</h2>}
      {category.groups.map((g, i) => (
        <div className="dish-group" key={i}>
          {g.name && <Sub>{say(g.name, lang)}</Sub>}
          <ul className={short ? 'dishes dishes-short' : 'dishes'}>
            {g.items.map((d) => (
              <DishRow dish={d} key={say(d.name, 'ro') + d.qty} lang={lang} menu={menu} t={t} />
            ))}
          </ul>
          {g.note && <p className="group-note">{say(g.note, lang)}</p>}
        </div>
      ))}
    </section>
  )
}

/** The official list of allergen groups, with the note about allergies. */
export const AllergenList: React.FC<{ menu: Menu; lang: Lang; children?: React.ReactNode; t: Texts }> = ({ menu, lang, t, children }) => (
  <section className="band pale" id="alergeni">
    <div className="wrap">
      <h2>{t.menu.allergenTitle}</h2>
      <p className="measure strong">{t.menu.allergenWarning}</p>
      <ul className="allergen-list">
        {menu.allergens.map((a) => (
          <li key={a.code}>
            <b>{a.code}</b> <span>{say(a.full, lang)}</span>
          </li>
        ))}
      </ul>
      <p className="measure">{t.menu.allergenMissing}</p>
      {children}
    </div>
  </section>
)
