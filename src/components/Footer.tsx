import React from 'react'
import { getSite, getTexts, MENU_PAGES } from '@/data/site'
import { href, type Lang } from '@/lib/i18n'
import { tel } from '@/utilities/phone'
import { Ext, joined } from './Text'

/** Phone, address and hours, the pages of the menu, and the notice that the site is unofficial. */
export async function Footer({ lang }: { lang: Lang }) {
  const [t, site] = await Promise.all([getTexts(lang), getSite(lang)])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="" className="footer-logo" height={247} loading="lazy" src="/logo-alb.svg" width={407} />
          </div>
          <div>
            <h2>{t.footer.contact}</h2>
            <p>
              <a className="footer-phone" href={tel(site.phone)}>
                {site.phone}
              </a>
            </p>
            <p>{joined(t.contact.addressText)}</p>
            <p>{joined(t.contact.hoursText)}</p>
            <p>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
            <p>
              <a href={href('contact', lang)}>{t.pages.contact.title}</a>
            </p>
          </div>
          <div>
            <h2>{t.footer.menu}</h2>
            <ul>
              {MENU_PAGES.map((k) => (
                <li key={k}>
                  <a href={href(k, lang)}>{t.nav[k]}</a>
                </li>
              ))}
              <li>
                <a href={href('meniu', lang)}>{t.ui.fullMenu}</a>
              </li>
            </ul>
          </div>
          <div>
            <h2>{t.footer.about}</h2>
            <ul>
              <li>
                <a href={href('despre', lang)}>{t.footer.aboutLink}</a>
              </li>
              <li>
                <Ext href={site.links.privacy} t={t}>
                  {t.about.privacy}
                </Ext>
              </li>
              <li>
                <Ext href={site.links.cookies} t={t}>
                  {t.about.cookies}
                </Ext>
              </li>
              {site.social.map((s) => (
                <li key={s.label}>
                  <Ext href={s.href} t={t}>
                    {s.label}
                  </Ext>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="notice">
          {t.footer.notice}{' '}
          <Ext href={site.official} t={t}>
            pizza-dragus.ro
          </Ext>
        </p>
      </div>
    </footer>
  )
}
