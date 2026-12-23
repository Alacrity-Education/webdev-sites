import type { MenuLink } from '@/components/SiteMenu'

import { paths, tr, type Lang } from './lang'

type Group = { label: string; children: MenuLink[] }

export const menu = (lang: Lang): Group[] => {
  const t = tr(lang)
  return [
    { label: t('Compania', 'Company'), children: [
      { label: t('Despre noi', 'About us'), href: paths.about[lang] },
      { label: 'Contact', href: paths.contact[lang] },
    ] },
    { label: t('Servicii', 'Services'), children: [
      { label: t('Transport', 'Transportation'), href: paths.transport[lang] },
      { label: t('Service', 'Truck service'), href: paths.service[lang] },
      { label: t('Galerie foto', 'Photo gallery'), href: paths.gallery[lang] },
    ] },
    { label: t('Piese', 'Auto parts'), children: [
      { label: t('Magazin piese auto', 'Auto parts store'), href: paths.shop[lang] },
      { label: t('Importator piese auto', 'Auto parts importer'), href: paths.importer[lang] },
      { label: 'Carrocerías Vic', href: paths.vic[lang] },
    ] },
  ]
}
