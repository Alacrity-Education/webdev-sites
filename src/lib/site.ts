export const SITE_NAME = 'GAL Terasa Brăilei'
export const PHONE = { label: '0745 887 448', href: 'tel:+40745887448' }
export const EMAIL = 'terasabrailei@gmail.com'
export const siteURL = () => (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
