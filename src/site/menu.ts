import type { MenuItem } from '@/components/SiteMenu'

export const menu: MenuItem[] = [
  { label: 'Acasă', href: '/' },
  {
    label: 'Service',
    children: [
      { label: 'Toate serviciile', href: '/service' },
      { label: 'Service autocamioane', href: '/service#autocamioane' },
      { label: 'Service autoturisme', href: '/service#autoturisme' },
      { label: 'Service remorci și semiremorci', href: '/service#remorci' },
      { label: 'Reparații camioane pe mărci', href: '/service#marci' },
    ],
  },
  {
    label: 'Alte servicii',
    children: [
      { label: 'Tractări auto', href: '/tractari-auto' },
      { label: 'Reparații pe asigurare', href: '/service#asigurare' },
    ],
  },
  { label: 'Vânzări piese', href: '/vanzari-piese' },
  { label: 'Galerie foto', href: '/galerie-foto' },
  { label: 'Contact', href: '/contact' },
  { label: 'Cariere', href: '/contact#cariere' },
]
