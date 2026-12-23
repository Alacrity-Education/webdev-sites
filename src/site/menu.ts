import type { MenuItem, MenuLink } from '@/components/SiteMenu'

export const itp: MenuLink[] = [
  { label: 'Inspecția tehnică periodică', href: '/itp-cluj' },
  { label: 'Documente necesare', href: '/documente-necesare' },
  { label: 'Tarife', href: '/tarife-itp-cluj' },
]
export const contact: MenuLink = { label: 'Programări și contact', href: '/contact' }

export const menu: MenuItem[] = [
  { label: 'Acasă', href: '/' },
  { label: 'ITP Cluj', children: itp },
  { label: 'Întrebări', href: '/intrebari' },
]
