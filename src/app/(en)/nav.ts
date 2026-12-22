import type { Nav } from '@/Header/Component'

/** The English part is one page; its menu leads to the sections. */
export const ENGLISH_NAV: Nav = {
  items: [
    { label: 'Home', href: '/en' },
    { label: 'CT scans', href: '/en#ct' },
    { label: 'Ultrasound and X-ray', href: '/en#imaging' },
    { label: 'Specialties', href: '/en#specialties' },
    { label: 'Contact', href: '/en#contact' },
  ],
}
export const ENGLISH_ADDRESS = ['52 Nicolae Titulescu Street', 'Craiova, Dolj County, Romania']
