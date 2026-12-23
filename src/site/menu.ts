import type { MenuItem } from '@/components/SiteMenu'
import { company } from './company'

/** The firm's own menu is flat: same items, same order. Contact, in its header and footer, is the button. */
export const menu: MenuItem[] = [
  { label: 'Acasă', href: '/' },
  { label: 'Service auto', href: '/service-auto' },
  { label: 'Service rapid', href: '/service-rapid' },
  { label: 'ITP auto', href: '/itp-auto' },
  { label: 'Cosmetică auto', href: '/cosmetica-auto' },
  { label: 'Magazin piese auto', href: '/magazin-piese-auto' },
  { label: 'Galerie foto', href: company.gallery, external: true },
]
export const contact = { label: 'Contact', href: '/contact' }
