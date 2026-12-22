import React from 'react'
import { getMenu, getSite, getTexts, MENU_PAGES, SECTIONS } from '@/data/site'
import { href, say, type Lang, type PageKey } from '@/lib/i18n'
import type { Texts } from '@/types'
import { Delivery } from './Delivery'
import { AllergenList, CategoryBlock } from './Dishes'
import { Facts } from './Facts'
import { CallButton, Ext, joined } from './Text'

type InnerKey = Exclude<PageKey, 'home'>

const Head: React.FC<{ t: Texts; page: InnerKey; children?: React.ReactNode }> = ({ t, page, children }) => (
  <div className="page-head">
    <div className="wrap">
      <h1>{t.pages[page].title}</h1>
      <p className="lead">{t.pages[page].lead}</p>
      {children}
    </div>
  </div>
)

/** A page of the menu, or all of it on one page. */
async function MenuPage({ lang, page }: { lang: Lang; page: keyof typeof SECTIONS | 'meniu' }) {
  const [t, site, menu] = await Promise.all([getTexts(lang), getSite(lang), getMenu()])
  const all = page === 'meniu'
  const shown = all ? menu.categories : SECTIONS[page].map((id) => menu.categories.find((c) => c.id === id)!)
  return (
    <>
      <Head page={page} t={t}>
        <p className="measure small">
          {joined(t.menu.priceNote)} <a href="#alergeni">{t.menu.allergenLink}</a>
        </p>
      </Head>
      {(all || page === 'bauturi') && (
        <nav aria-label={t.ui.categories} className="chips chips-sticky">
          <ul>
            {shown.map((c) => (
              <li key={c.id}>
                <a href={`#${c.id}`}>{say(c.name, lang)}</a>
              </li>
            ))}
          </ul>
        </nav>
      )}
      <div className="wrap menu-body">
        {shown.map((c) => (
          <CategoryBlock category={c} heading={shown.length > 1} key={c.id} lang={lang} menu={menu} t={t} />
        ))}
        {page === 'nou' && <p className="aside measure">{t.menu.wednesday}</p>}
        {!all && (
          <nav aria-label={t.ui.categories} className="chips">
            <ul>
              {MENU_PAGES.filter((k) => k !== page).map((k) => (
                <li key={k}>
                  <a href={href(k, lang)}>{t.nav[k]}</a>
                </li>
              ))}
              <li>
                <a href={href('meniu', lang)}>{t.ui.fullMenu}</a>
              </li>
            </ul>
          </nav>
        )}
      </div>
      <section className="order">
        <div className="wrap">
          <div>
            <h2>{t.ui.order}</h2>
            <p>
              {joined(t.delivery.strip)} <a href={`${href('contact', lang)}#livrare`}>{t.delivery.link}</a>
            </p>
          </div>
          <CallButton className="btn btn-big" site={site} t={t} />
        </div>
      </section>
      <AllergenList lang={lang} menu={menu} t={t}>
        <p className="measure">
          <Ext href={site.links.pdf} t={t}>
            {t.menu.pdf}
          </Ext>{' '}
          {t.menu.pdfNote}
        </p>
      </AllergenList>
    </>
  )
}

async function ContactPage({ lang }: { lang: Lang }) {
  const [t, site] = await Promise.all([getTexts(lang), getSite(lang)])
  return (
    <>
      <Head page="contact" t={t}>
        <p className="actions">
          <CallButton className="btn btn-big" site={site} t={t} />
        </p>
      </Head>
      <Delivery lang={lang} site={site} t={t} />
      <section className="band">
        <div className="wrap">
          <h2>{t.ui.facts}</h2>
          <Facts site={site} t={t} />
          <h2 className="next">{t.contact.directionsTitle}</h2>
          <p className="measure">
            {t.contact.directions}{' '}
            <Ext href={site.links.park} t={t}>
              {t.about.park}
            </Ext>
          </p>
          <div className="placeholder">
            <h2>{t.contact.missingTitle}</h2>
            <p>{t.contact.missing}</p>
          </div>
        </div>
      </section>
    </>
  )
}

async function AboutPage({ lang }: { lang: Lang }) {
  const [t, site] = await Promise.all([getTexts(lang), getSite(lang)])
  return (
    <>
      <Head page="despre" t={t} />
      <div className="wrap about">
        <div className="measure prose">
          {t.about.text.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p className="small">{t.about.source}</p>
          <p className="actions">
            <a className="btn" href={href('meniu', lang)}>
              {t.home.menuButton}
            </a>
          </p>
        </div>
        <div className="about-side">
          <h2>{t.contact.directionsTitle}</h2>
          <p>{t.contact.directions}</p>
          <p>
            <Ext href={site.map} t={t}>
              {t.contact.map}
            </Ext>
          </p>
          <h2>{t.about.partnersTitle}</h2>
          <ul>
            {(['park', 'neotour'] as const).map((k) => (
              <li key={k}>
                <Ext href={site.links[k]} t={t}>
                  {t.about[k]}
                </Ext>
              </li>
            ))}
          </ul>
          <h2>{t.about.docsTitle}</h2>
          <ul>
            {(['privacy', 'cookies', 'anpc'] as const).map((k) => (
              <li key={k}>
                <Ext href={site.links[k]} t={t}>
                  {t.about[k]}
                </Ext>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  )
}

export const Inner: React.FC<{ page: InnerKey; lang: Lang }> = ({ page, lang }) =>
  page === 'contact' ? <ContactPage lang={lang} /> : page === 'despre' ? <AboutPage lang={lang} /> : <MenuPage lang={lang} page={page} />
