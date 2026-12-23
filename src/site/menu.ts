import type { MenuItem } from '@/components/SiteMenu'

/** The original menu: the same flat list, in the same order. */
export const works: { label: string; href: string; about: string }[] = [
  { label: 'Electrică', href: '/service#electrica', about: 'Diagnoză, aer condiționat, injectoare' },
  { label: 'Mecanică', href: '/service#mecanica', about: 'Turbosuflante, frâne, amortizoare' },
  { label: 'Direcție', href: '/service#directie', about: 'Reglaj computerizat, inclusiv 4x4' },
  { label: 'ITP', href: '/itp', about: 'Inspecția tehnică periodică' },
  { label: 'Tinichigerie', href: '/service#tinichigerie', about: 'Redresat caroserii, sudură' },
  { label: 'Vopsitorie', href: '/service#vopsitorie', about: 'Vopsire totală, faruri' },
  { label: 'Service roți', href: '/service#roti', about: 'Echilibrat, jante, azot' },
]
export const menu: MenuItem[] = [
  { label: 'Despre noi', href: '/despre-noi' },
  ...works.map(({ label, href }) => ({ label, href })),
]
export const contact = { label: 'Contact', href: '/contact' }
