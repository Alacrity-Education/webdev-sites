import React from 'react'
import { getMenu, getSite, getTexts, MENU_PAGES, SECTIONS } from '@/data/site'
import { href, say, type Lang } from '@/lib/i18n'
import { Delivery } from './Delivery'
import { DishRow } from './Dishes'
import { Facts } from './Facts'
import { CallButton, joined } from './Text'

export async function Home({ lang }: { lang: Lang }) {
  const [t, site, menu] = await Promise.all([getTexts(lang), getSite(lang), getMenu()])
  const inPage = (k: (typeof MENU_PAGES)[number]) => menu.categories.filter((c) => SECTIONS[k].includes(c.id))
  const pizzas = menu.categories.find((c) => c.id === 'pizza')!.groups[0]!.items
  const six = site.featured.map((name) => {
    const dish = pizzas.find((d) => say(d.name, 'ro') === name)
    if (!dish) throw new Error(`content/globals/site.json: "${name}" is not in the menu`)
    return dish
  })
  const news = menu.categories.find((c) => c.id === 'nou')!.groups[0]!.items.slice(0, 3)
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div className="hero-text">
            <h1>{t.home.title}</h1>
            <p className="lead">{t.home.lead}</p>
            <p className="actions">
              <CallButton className="btn btn-big" site={site} t={t} />
              <a className="btn btn-line" href="#meniu">
                {t.home.menuButton}
              </a>
            </p>
            <p className="hero-hours">{joined(t.home.hours)}</p>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" className="hero-pizza" fetchPriority="high" height={1000} src="/pizza.svg" width={1000} />
        </div>
      </section>

      <section className="band" id="meniu">
        <div className="wrap">
          <h2>{t.home.menuTitle}</h2>
          <ul className="tiles">
            {MENU_PAGES.map((k) => (
              <li key={k}>
                <a href={href(k, lang)}>
                  <h3>{t.nav[k]}</h3>
                  <p>{k === 'bauturi' ? t.pages[k].lead : inPage(k).flatMap((c) => c.groups[0]!.items).slice(0, 3).map((d) => say(d.name, lang).replace(/^Pizza (?!desert)/, '')).join(', ') + '…'}</p>
                </a>
              </li>
            ))}
          </ul>
          <p className="after">
            <a href={href('meniu', lang)}>{t.ui.fullMenu}</a>
          </p>
        </div>
      </section>

      <section className="band band-follow">
        <div className="wrap">
          <h2>{t.home.pizzaTitle}</h2>
          <ul className="dishes">
            {six.map((d) => (
              <DishRow dish={d} key={say(d.name, 'ro')} lang={lang} menu={menu} t={t} />
            ))}
          </ul>
          <p className="group-note">{joined(t.menu.priceShort)}</p>
          <p className="actions after">
            <a className="btn btn-line" href={href('pizza', lang)}>
              {t.home.pizzaButton}
            </a>
          </p>
        </div>
      </section>

      <section className="news">
        <div className="wrap news-grid">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt={{ ro: site.photo.alt, en: 'Wild Burger with potato wedges on a grey plate', de: 'Wild Burger mit Kartoffelspalten auf einem grauen Teller' }[lang]}
            height={site.photo.height}
            loading="lazy"
            sizes="(min-width: 60rem) 50vw, 100vw"
            src={site.photo.url}
            srcSet={site.photo.variants?.map((v) => `${v.url} ${v.width}w`).join(', ')}
            width={site.photo.width}
          />
          <div className="news-text">
            <h2>{t.nav.nou}</h2>
            <ul className="dishes dishes-one">
              {news.map((d) => (
                <DishRow dish={{ ...d, new: false }} key={say(d.name, 'ro')} lang={lang} menu={menu} t={t} />
              ))}
            </ul>
            <p className="actions after">
              <a className="btn btn-line" href={href('nou', lang)}>
                {t.home.newButton}
              </a>
            </p>
          </div>
        </div>
      </section>

      <Delivery lang={lang} site={site} t={t} />

      <section className="band">
        <div className="wrap">
          <h2>{t.home.whereTitle}</h2>
          <p className="measure">{t.contact.directions}</p>
          <Facts short site={site} t={t} />
        </div>
      </section>
    </>
  )
}
