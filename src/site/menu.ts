import type { MenuItem } from '@/components/SiteMenu'

/** The official menu, in its order. The third item, Contact, is the button in the bar. */
export const menu: MenuItem[] = [
  { label: 'Despre noi', href: '/' },
  {
    label: 'Servicii oferite',
    children: [
      { label: 'Toate serviciile', href: '/servicii' },
      { label: 'Transport intern și internațional', href: '/transport' },
      { label: 'Vânzare piese auto', href: '/piese-auto' },
    ],
  },
]
export const contact = { label: 'Contact', href: '/contact' }
