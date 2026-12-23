import type { MenuItem } from '@/components/SiteMenu'

import { OFFICIAL } from '@content/company'

/** The official menu, in its order. "Spa și hotel" gathers the links that sit in its side column. "Contact" is the button. */
export const menu: MenuItem[] = [
  {
    label: 'Acasă',
    children: [
      { label: 'Pagina principală', href: '/' },
      { label: 'Program și tarife', href: '/tarife' },
      { label: 'Regulamentul complexului', href: '/tarife#regulament' },
      { label: 'Despre noi', href: '/despre-noi' },
      { label: 'Echipa Delmadi', href: '/despre-noi#echipa' },
      { label: 'Formular 230', href: '/despre-noi#formular-230' },
    ],
  },
  {
    label: 'Cursuri',
    children: [
      { label: 'Inițiere copii și adulți', href: '/cursuri' },
      { label: 'Performanță', href: '/cursuri#performanta' },
      { label: 'Aquagym', href: '/aquagym' },
      { label: 'Fitness-aerobic și Tabata', href: '/cursuri#fitness' },
    ],
  },
  {
    label: 'Spa și hotel',
    children: [
      { label: 'Saune', href: '/spa-si-hotel' },
      { label: 'Jacuzzi', href: '/spa-si-hotel#jacuzzi' },
      { label: 'Masaj', href: '/spa-si-hotel#masaj' },
      { label: 'Hotel', href: '/spa-si-hotel#hotel' },
    ],
  },
  { label: 'Recuperare medicală', href: '/recuperare-medicala' },
  { label: 'Competiții', href: '/competitii' },
  { label: 'Cantonamente', href: '/cantonamente' },
  {
    label: 'Presă',
    children: [
      { label: 'Presă scrisă', href: OFFICIAL + 'presa-scrisa.html', external: true },
      { label: 'Presă audiovizuală', href: OFFICIAL + 'audiovizuala.html', external: true },
    ],
  },
]
