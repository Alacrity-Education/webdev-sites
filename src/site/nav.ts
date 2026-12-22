/** The menu, in the order of the official site. Header and footer both draw this tree. */
import { ROUTES, type Two } from './i18n'
import { CLUBS } from './pages/copy'

export type NavLink = { label: Two; href: Two }
export type NavGroup = {
  label: Two
  /** Pages that count as "you are here" for the group. */
  pages: Two[]
  /** A group with links is a dropdown; one without is a plain link to its page. */
  links?: NavLink[]
}

/** The same place on a page, with an anchor in each language. */
const at = (page: Two, id: Two): Two => ({ ro: `${page.ro}#${id.ro}`, hu: `${page.hu}#${id.hu}` })

export const ANCHORS = {
  archive: { ro: 'arhiva', hu: 'archivum' },
  enrol: { ro: 'inscriere', hu: 'jelentkezes' },
  photos: { ro: 'fotografii', hu: 'fenykepek' },
} satisfies Record<string, Two>
export const ARCHIVE = at(ROUTES.program, ANCHORS.archive)
export const PHOTOS = at(ROUTES.about, ANCHORS.photos)

export const NAV: NavGroup[] = [
  {
    label: { ro: 'Evenimente', hu: 'Események' },
    pages: [ROUTES.program, ROUTES.subscriptions],
    links: [
      { label: { ro: 'Ce urmează', hu: 'Közelgő események' }, href: ROUTES.program },
      { label: { ro: 'Arhivă evenimente', hu: 'Eseményarchívum' }, href: ARCHIVE },
      {
        label: { ro: 'Abonamente 2026–2027', hu: 'Bérletek 2026–2027' },
        href: ROUTES.subscriptions,
      },
    ],
  },
  {
    label: { ro: 'Despre noi', hu: 'Rólunk' },
    pages: [ROUTES.about, ROUTES.theatre],
    links: [
      { label: { ro: 'Centrul Cultural', hu: 'A Művelődési Központ' }, href: ROUTES.about },
      { label: { ro: 'Teatrul Municipal', hu: 'A Városi Színház' }, href: ROUTES.theatre },
    ],
  },
  {
    label: { ro: 'Cercuri', hu: 'Szakkörök' },
    pages: [ROUTES.clubs],
    links: [
      { label: { ro: 'Toate cercurile', hu: 'Minden szakkör' }, href: ROUTES.clubs },
      ...CLUBS.map((c) => ({ label: c.name, href: at(ROUTES.clubs, c.id) })),
      { label: { ro: 'Cum te înscrii', hu: 'Jelentkezés' }, href: at(ROUTES.clubs, ANCHORS.enrol) },
    ],
  },
  { label: { ro: 'Contact', hu: 'Kapcsolat' }, pages: [ROUTES.contact] },
]
