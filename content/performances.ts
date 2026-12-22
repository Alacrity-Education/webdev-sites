import type { Text } from '@/site/routes'

/**
 * Dated performances. Add a line and the site shows it: with a future date it appears under
 * "Upcoming" on the front page and the programme page, afterwards among the past ones.
 * `show` is a slug from shows.ts; without a page of its own, give a `title`.
 */
export type Performance = {
  date: string
  time?: string
  show?: string
  title?: Text
  place: PlaceKey
  section: 'ro' | 'hu' | 'both'
  note?: Text
}

const place = (ro: string, hu = ro): Text => ({ ro, hu })
export const places = {
  /** The official pages do not name the place. */
  none: place(''),
  sala: place('Sala ansamblului, Târgu Mureș', 'Székház, Marosvásárhely'),
  teatru: place('Teatrul Național Târgu Mureș', 'Marosvásárhelyi Nemzeti Színház'),
  cetate: place('Cetatea Medievală, Târgu Mureș', 'Vár, Marosvásárhely'),
  targuMures: place('Târgu Mureș', 'Marosvásárhely'),
  sovata: place('Sovata', 'Szováta'),
  reghin: place('Reghin', 'Szászrégen'),
  sfGheorghe: place('Sfântu Gheorghe', 'Sepsiszentgyörgy'),
  sangeorgiu: place('Sângeorgiu de Pădure', 'Erdőszentgyörgy'),
  ciuc: place('Miercurea Ciuc', 'Csíkszereda'),
  sincai: place('Șincai', 'Mezősámsond'),
  baraolt: place('Baraolt', 'Barót'),
  bucuresti: place('București', 'Bukarest'),
  bucerdea: place('Bucerdea Grânoasă', 'Búzásbocsárd'),
  brancovenesti: place('Brâncovenești', 'Marosvécs'),
  timisoara: place('Timișoara', 'Temesvár'),
  gornesti: place('Gornești', 'Gernyeszeg'),
  medias: place('Mediaș', 'Medgyes'),
  gurghiu: place('Gurghiu', 'Görgényszentimre'),
  sanpetru: place('Sânpetru, județul Brașov', 'Barcaszentpéter'),
  oarba: place('Oarba de Mureș', 'Marosorbó'),
  corbu: place('Corbu, județul Harghita', 'Gyergyóholló'),
  lechinta: place('Lechința, județul Bistrița-Năsăud', 'Szászlekence'),
  tarnaveni: place('Târnăveni', 'Dicsőszentmárton'),
  sibiu: place('Sibiu', 'Nagyszeben'),
  gheorgheni: place('Gheorgheni', 'Gyergyószentmiklós'),
  balmaz: place('Balmazújváros, Ungaria', 'Balmazújváros'),
  vecses: place('Vecsés, Ungaria', 'Vecsés'),
  baja: place('Baja, Ungaria', 'Baja'),
  debrecen: place('Debrecen, Ungaria', 'Debrecen'),
  szolnok: place('Szolnok, Ungaria', 'Szolnok'),
  budapesta: place('Teatrul Național de Dans, Budapesta', 'Nemzeti Táncszínház, Budapest'),
  miskolc: place('Miskolc, Ungaria', 'Miskolc'),
} satisfies Record<string, Text>
export type PlaceKey = keyof typeof places

const folk: Text = { ro: 'Spectacol de folclor', hu: 'Folklórműsor' }
const hu = (date: string, show: string | Text, at: PlaceKey, note?: Text): Performance =>
  ({ date, place: at, section: 'hu', note, ...(typeof show === 'string' ? { show } : { title: show }) })
const ro = (date: string, title: string | Text, at: PlaceKey, note?: Text): Performance =>
  ({ date, place: at, section: 'ro', note, title: typeof title === 'string' ? { ro: title, hu: title } : title })
const premiere: Text = { ro: 'premieră', hu: 'bemutató' }

const HIDDEN = 'lathatatlan-unnepek', MARBLE = 'marvanyfoldbol-gyongyviragok', ROSE = 'sarga-rozsa'
const PALKO = 'szep-palko', FIELD = 'mezoseg-mosolya', PRAYER = 'imadsag-haboru-utan'

/** 2025 comes from the ensemble's activity report for that year; 2026 from the news pages. */
export const performances: Performance[] = [
  { date: '2026-10-28', show: 'ami-elvalaszt-es-osszekot', place: 'none', section: 'hu', note: { ro: 'premieră, la 70 de ani', hu: 'bemutató, a 70. évfordulón' } },

  ro('2025-12-18', 'Mândru-i jocu din Câmpie', 'sala', premiere),
  { date: '2025-12-14', title: { ro: 'Festivalul „Gyöngykoszorúk Gyöngye”', hu: 'Gyöngykoszorúk Gyöngye Néptánctalálkozó' }, place: 'sala', section: 'hu' },
  { date: '2025-12-13', title: { ro: 'Festivalul „Joc și cânt de pe la noi”', hu: '„Joc și cânt de pe la noi” fesztivál' }, place: 'sala', section: 'ro' },
  ro('2025-12-04', { ro: 'Spectacol de Ziua Națională', hu: 'Műsor a nemzeti ünnep alkalmából' }, 'gheorgheni'),
  ro('2025-12-01', { ro: 'Spectacol de Ziua Națională', hu: 'Műsor a nemzeti ünnep alkalmából' }, 'targuMures'),
  ro('2025-11-13', { ro: 'Festivalul „Ioan Macrea”', hu: '„Ioan Macrea” fesztivál' }, 'sibiu'),
  hu('2025-11-07', 'janos-vitez', 'sfGheorghe'),
  hu('2025-10-29', ROSE, 'miskolc'), hu('2025-10-28', ROSE, 'budapesta'), hu('2025-10-27', ROSE, 'szolnok'), hu('2025-10-26', ROSE, 'debrecen'),
  ro('2025-10-26', { ro: 'Festivalul „Du-te dor cu Mureșul”', hu: '„Du-te dor cu Mureșul” fesztivál' }, 'none'),
  hu('2025-10-24', ROSE, 'sala'),
  ro('2025-10-19', { ro: 'Festivalul Văii Târnavelor', hu: 'Küküllőmenti fesztivál' }, 'tarnaveni'),
  hu('2025-10-05', folk, 'gornesti'),
  hu('2025-09-26', FIELD, 'timisoara'),
  ro('2025-09-21', { ro: 'Târgul de la Lechința', hu: 'Szászlekencei vásár' }, 'lechinta'),
  ro('2025-09-14', { ro: 'Festivalul Balmoșului', hu: 'Bálmosfesztivál' }, 'corbu'),
  ro('2025-09-12', { ro: 'Festivalul „Armonii muzicale în cetate”', hu: '„Armonii muzicale în cetate” fesztivál' }, 'cetate'),
  hu('2025-09-03', FIELD, 'brancovenesti'),
  hu('2025-08-28', FIELD, 'sovata'), hu('2025-08-20', FIELD, 'bucerdea'),
  ro('2025-08-15', { ro: 'Festivalul Cântecului Patriotic', hu: 'Hazafias dalok fesztiválja' }, 'oarba'),
  hu('2025-08-14', MARBLE, 'sovata'), hu('2025-08-07', FIELD, 'sovata'),
  ro('2025-07-06', { ro: 'Festivalul Lempeșului', hu: 'Lempeș-fesztivál' }, 'sanpetru'),
  hu('2025-06-29', { ro: 'Zilele Târgumureșene', hu: 'Marosvásárhelyi Napok' }, 'targuMures'),
  ro('2025-06-29', { ro: 'Târgul Fetelor', hu: 'Leányvásár' }, 'gurghiu'),
  ro('2025-06-27', { ro: 'Zilele Târgumureșene', hu: 'Marosvásárhelyi Napok' }, 'targuMures'),
  hu('2025-06-22', { ro: 'Festivalul „Muzici și tradiții”', hu: '„Muzici și tradiții” fesztivál' }, 'bucuresti'),
  hu('2025-06-21', MARBLE, 'baraolt'),
  ro('2025-06-20', { ro: 'Festivalul „Muzici și tradiții”', hu: '„Muzici și tradiții” fesztivál' }, 'bucuresti'),
  hu('2025-06-15', FIELD, 'sincai'), hu('2025-06-14', MARBLE, 'sala'), hu('2025-06-01', FIELD, 'sovata'),
  hu('2025-05-28', PALKO, 'sovata'), hu('2025-05-21', HIDDEN, 'sala', { ro: 'cu invitație, la deschiderea Întâlnirii ansamblurilor', hu: 'zártkörű, a hivatásos együttesek találkozójának megnyitóján' }), hu('2025-05-14', HIDDEN, 'sala'), hu('2025-05-13', PALKO, 'reghin'),
  hu('2025-05-07', MARBLE, 'ciuc'), hu('2025-05-02', MARBLE, 'cetate'),
  ro('2025-05-01', { ro: 'Maial, serbare câmpenească', hu: 'Majális' }, 'medias'),
  hu('2025-04-27', MARBLE, 'sangeorgiu'), hu('2025-04-23', MARBLE, 'sala'), hu('2025-04-10', PALKO, 'sala'),
  hu('2025-03-28', HIDDEN, 'sala'), hu('2025-03-27', HIDDEN, 'reghin'), hu('2025-03-19', HIDDEN, 'sfGheorghe'), hu('2025-03-17', PALKO, 'sala'),
  hu('2025-03-08', HIDDEN, 'sala'), hu('2025-03-07', HIDDEN, 'sala', premiere),
  ro('2025-02-23', 'Mândră floare-i dragostea', 'sala', { ro: 'spectacol de Dragobete', hu: 'Dragobete-műsor' }),
  hu('2025-02-19', ROSE, 'sala'), hu('2025-02-18', ROSE, 'sala'), hu('2025-02-11', PRAYER, 'sala'),
  hu('2025-01-27', ROSE, 'baja'), hu('2025-01-26', ROSE, 'vecses'), hu('2025-01-25', ROSE, 'balmaz'),
  ro('2025-01-24', { ro: 'Spectacol de Ziua Unirii', hu: 'Műsor az egyesülés napján' }, 'teatru'),
  hu('2025-01-22', PRAYER, 'sala', { ro: 'Ziua Culturii Maghiare', hu: 'a magyar kultúra napja' }),
  hu('2025-01-17', PALKO, 'sala'),
  ro('2025-01-15', 'Ce-ți doresc eu ție, dulce Românie', 'sala', { ro: 'Ziua Culturii Naționale', hu: 'a román kultúra napja' }),
]
/** The day the official pages and the ticket portal were read for upcoming dates. */
export const CHECKED = '2026-12-22'
