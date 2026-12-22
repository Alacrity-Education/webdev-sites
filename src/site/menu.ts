import type { MenuItem, MenuLink } from '@/components/SiteMenu'

import { NAMES } from './names'
import { href, pick, type Lang, type PageKey } from './routes'

/** The main groups, order and labels of the official site; see .claude/workflows/findings/autosport.md. */
export const menu = (lang: Lang): { items: MenuItem[]; cta: MenuLink } => {
  const x = pick(lang)
  const to = (key: PageKey, label = NAMES[key][lang]): MenuLink => ({ label, href: href(key, lang) })
  const at = (key: PageKey, id: string, label: string): MenuLink => ({ label, href: `${href(key, lang)}#${id}` })
  return {
    items: [
      {
        label: x('Service', 'Szerviz'),
        children: [to('service'), to('mechanics'), to('electrics'), to('body'), to('itp'), to('tyres')],
      },
      {
        label: NAMES.parts[lang],
        children: [
          at('parts', 'import', x('Piese import', 'Import alkatrészek')),
          at('parts', 'dacia', x('Piese Dacia', 'Dacia alkatrészek')),
          at('parts', 'kross', x('Uleiuri Kross', 'Kross olajak')),
          at('parts', 'rombat', x('Baterii Rombat', 'Rombat akkumulátorok')),
        ],
      },
      {
        label: NAMES.accessories[lang],
        children: [
          at('accessories', 'tuning', x('Tuning auto', 'Autótuning')),
          at('accessories', 'clasice', x('Accesorii clasice', 'Klasszikus kiegészítők')),
          at('accessories', 'lady-line', 'Lady Line'),
          at('accessories', 'iarna-vara', x('Iarnă-vară', 'Téli-nyári')),
          at('accessories', 'dacia', x('Accesorii Dacia', 'Dacia kiegészítők')),
        ],
      },
      {
        label: NAMES.offroad[lang],
        children: [to('offroad', x('Toate vehiculele', 'Minden jármű')), to('atv'), to('utv'), to('moto'), to('xtv'), to('gear'), to('credit')],
      },
      to('contact'),
    ],
    cta: { label: x('Programare ITP', 'Műszaki vizsga'), href: `${href('itp', lang)}#programare` },
  }
}
