import type { MenuItem, MenuLink } from '@/components/SiteMenu'

import { href, type Lang, type PageKey } from './routes'
import { t } from './strings'

/** The menu groups of the ensemble's Romanian and Hungarian websites. The header, the phone list and the footer read it. */
export const menu = (lang: Lang): { items: MenuItem[]; cta: MenuLink } => {
  const nav = t(lang).nav
  const L = (ro: string, hu: string) => (lang === 'ro' ? ro : hu)
  const page = (key: PageKey): MenuLink => ({ label: nav[key], href: href(key, lang) })
  const contact = href('contact', lang)
  return {
    cta: page('tickets'),
    items: [
      { label: L('Ansamblul', 'Együttes'), children: [page('history'), page('team'), page('choreographers'), page('association')] },
      { label: L('Spectacole', 'Előadások'), children: [page('shows'), page('programme'), page('festivals')] },
      { label: L('Noutăți', 'Hírek, sajtó'), children: [page('news'), page('press')] },
      { label: L('Galerie', 'Média'), children: [page('gallery'), page('video')] },
      {
        label: L('Contact', 'Kapcsolat'),
        children: [
          page('contact'),
          { label: L('Anunțuri', 'Hirdetmények'), href: `${contact}#anunturi` },
          { label: L('Informații de interes public', 'Közérdekű információk'), href: `${contact}#informatii-publice` },
        ],
      },
    ],
  }
}
