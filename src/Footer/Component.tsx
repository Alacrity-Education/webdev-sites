import React from 'react'

import { A, nb } from '@/components/ui'
import { getHotel, getMenu, type Lang } from '@/site/content'
import { strings } from '@/site/strings'

/** The menu again with its groups, contact details and the notice. */
export async function Footer({ lang }: { lang: Lang }) {
  const { items } = await getMenu(lang)
  const { phone, email, address, map, official, social, privacy } = await getHotel()
  const s = strings[lang]
  const single = items.filter((i) => !i.children)
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="site-footer__columns">
          <div>
            <p className="wordmark">
              <span className="wordmark__name">Salis</span> <span className="wordmark__kind">Spa Hotel</span>
            </p>
            <address>
              {address.map((l) => (
                <React.Fragment key={l}>
                  {nb(l)}
                  <br />
                </React.Fragment>
              ))}
              <A href={map} lang={lang}>
                {s.map}
              </A>
            </address>
            <ul>
              <li>
                <a href={phone.href}>{nb(phone.number)}</a>
              </li>
              <li>
                <a href={`mailto:${email}`}>{email}</a>
              </li>
            </ul>
          </div>
          <nav aria-label={s.pages} className="site-footer__nav">
            <ul>
              {single.map((l) => (
                <li key={l.label}>
                  <A href={l.href!} lang={lang}>
                    {l.label}
                  </A>
                </li>
              ))}
            </ul>
            {items
              .filter((i) => i.children)
              .map((g) => (
                <div key={g.label}>
                  <h2>{g.label}</h2>
                  <ul>
                    {g.children!.map((l) => (
                      <li key={l.label}>
                        <A href={(l as { href: string }).href} lang={lang}>
                          {l.label}
                        </A>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
          </nav>
          <div>
            <h2>{s.follow}</h2>
            <ul>
              {social.map((l) => (
                <li key={l.href}>
                  <A href={l.href} lang={lang}>
                    {l.label}
                  </A>
                </li>
              ))}
            </ul>
            <h2>{s.privacy}</h2>
            <ul>
              {privacy.map((l) => (
                <li key={l.href}>
                  <A href={l.href} lang={lang}>
                    {l.label[lang]}
                  </A>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="site-footer__note">
          {s.notice}{' '}
          <A href={official.href} lang={lang}>
            {official.label}
          </A>
        </p>
      </div>
    </footer>
  )
}
