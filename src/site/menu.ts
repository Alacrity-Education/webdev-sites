import publicInfo from '@content/public-info.json'

import type { MenuGroup, MenuItem, MenuLink } from '@/components/SiteMenu'

import { href, OFFICIAL, type Lang } from './routes'

/**
 * The menu of filarmonicams.ro, in its order and with its labels. The header, the phone list and the
 * footer all read it. Public-interest entries come from content/public-info.json (`menu` marks them).
 */
type InfoLink = { ro: string; hu: string; url: string; menu?: boolean }
export type InfoSection = { id: string; ro: string; hu: string; menu?: string; links: InfoLink[] }
export const infoSections = publicInfo as InfoSection[]

const official = (label: string, page: number): MenuLink => ({ label, href: `${OFFICIAL}/main/getPage/${page}`, external: true })

export const menu = (lang: Lang): { items: MenuItem[]; cta: MenuLink } => {
  const ro = lang === 'ro'
  const about = href('about', lang)
  const festivals = href('festivals', lang)
  const gallery = href('gallery', lang)
  const contact = href('contact', lang)
  const info = href('publicInfo', lang)
  const external = (l: InfoLink): MenuLink => ({ label: l[lang], href: l.url, external: true })
  const infoItems = infoSections.flatMap((s): (MenuLink | MenuGroup)[] => {
    if (s.menu === 'group') return [{ label: s[lang], children: s.links.map(external) }]
    return [
      ...(s.menu === 'section' ? [{ label: s[lang], href: `${info}#${s.id}` }] : []),
      ...s.links.filter((l) => l.menu).map(external),
    ]
  })
  return {
    cta: { label: ro ? 'Bilete' : 'Jegyek', href: href('tickets', lang) },
    items: [
      {
        label: ro ? 'Filarmonica' : 'Filharmónia',
        children: [
          { label: ro ? 'Prezentare' : 'Az intézményről', href: about },
          { label: ro ? 'Cartea de aur' : 'Aranykönyv', href: `${about}#cartea-de-aur` },
          { label: ro ? 'Orchestra' : 'Zenekar', href: href('orchestra', lang) },
          { label: ro ? 'Cor' : 'Kórus', href: href('choir', lang) },
          { label: ro ? 'Cvartetul de coarde „Tiberius”' : '„Tiberius” vonósnégyes', href: href('quartet', lang) },
          { label: ro ? 'Dirijori' : 'Karmesterek', href: href('conductors', lang) },
          { label: ro ? 'Personalul de conducere, tehnic și administrativ' : 'Adminisztráció', href: `${contact}#conducere` },
          { label: ro ? 'Prețuri bilete' : 'Jegyárak', href: `${href('tickets', lang)}#preturi` },
          official(ro ? 'Rapoarte de activitate' : 'Tevékenységi jelentések', 20),
          { label: ro ? 'Noutăți și anunțuri' : 'Hírek és hirdetések', href: href('news', lang) },
          official(ro ? 'Organizarea și desfășurarea consultărilor cu copiii' : 'Gyermekekkel folytatott konzultációk szervezése és lebonyolítása', 70),
        ],
      },
      { label: ro ? 'Concerte' : 'Koncertek', href: href('concerts', lang) },
      {
        label: ro ? 'Festivaluri' : 'Fesztiválok',
        children: [
          { label: ro ? 'Toate festivalurile' : 'Minden fesztivál', href: festivals },
          { label: ro ? 'Zilele Muzicale Târgumureșene' : 'Marosvásárhelyi Zenei Napok', href: `${festivals}#zilele-muzicale` },
          { label: ro ? 'Festivalul Internațional „In memoriam Constantin Silvestri”' : '„In memoriam Constantin Silvestri” Nemzetközi Fesztivál', href: `${festivals}#silvestri` },
          { label: 'Musica Sacra', href: `${festivals}#musica-sacra` },
          { label: ro ? 'Festivalul Muzicii de Divertisment' : 'Könnyűzenei Fesztivál', href: `${festivals}#divertisment` },
          { label: ro ? '„Săptămâna Tiberius”' : '„Tiberius-hét”', href: `${festivals}#tiberius` },
        ],
      },
      { label: ro ? 'Concerte educative' : 'Nevelőhangverseny', href: href('education', lang) },
      {
        label: ro ? 'Galerie' : 'Galéria',
        children: [
          { label: ro ? 'Foto' : 'Fotó', href: gallery },
          { label: ro ? 'Video' : 'Videó', href: `${gallery}#video` },
          { label: ro ? 'Audio' : 'Audió', href: `${gallery}#audio` },
        ],
      },
      {
        label: ro ? 'Informații publice' : 'Közérdekű adatok',
        children: [{ label: ro ? 'Toate informațiile de interes public' : 'Minden közérdekű információ', href: info }, ...infoItems],
      },
      {
        label: ro ? 'Contact' : 'Kapcsolat',
        children: [
          { label: ro ? 'Coordonatele de contact ale instituției' : 'Az intézmény elérhetőségei', href: contact },
          { label: ro ? 'Program de funcționare și de audiențe' : 'Munkaprogram és meghallgatások', href: `${contact}#program` },
          { label: ro ? 'Relații cu presa' : 'Sajtókapcsolatok', href: `${contact}#presa` },
          official(ro ? 'Petiții' : 'Petíciók', 46),
        ],
      },
    ],
  }
}
