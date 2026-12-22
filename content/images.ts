import type { Text } from '@/site/routes'

/**
 * Every photo of the site. By default a photo stays on the ensemble's own website and only its
 * address is here (`src`). The few whose originals are several MB have smaller copies in
 * public/images/<file>-<width>.webp (`file`, `widths`). `page` is the official page it comes from.
 */
export type Photo = {
  src?: string; file?: string; widths?: number[]
  width: number; height: number; focus?: string
  alt: Text; page: string
}

const M = 'https://www.marosme.ro'
const album = (dir: string) => `${M}/galerie.php?dir=${encodeURIComponent(dir)}`
const linked = (dir: string, name: string, alt: Text, height = 1067, focus?: string, width = 1600): Photo => ({
  src: `${M}/gallery/photos/${encodeURIComponent(dir)}/${encodeURIComponent(name).replace(/\(/g, '%28').replace(/\)/g, '%29')}`,
  width, height, alt, focus, page: album(dir),
})
const copy = (file: string, dir: string, alt: Text, height: number, focus?: string): Photo => ({
  file, widths: [480, 960, 1600], width: 1600, height, alt, focus, page: album(dir),
})
const hidden = 'Láthatatlan ünnepek 2025'
const marble = 'Márványföldből gyöngyvirágok 2024'
const rose = 'Sárga rózsa 2023'
const john = 'János Vitéz - 2022'
const radio = '65 éves a marosvásárhelyi rádió - 2023'
const jerome = 'Tündöklő Jeromos'
const wa = (n: string) => `WhatsApp Image 2024-06-04 at 13.32.${n}.jpg`

export const images = {
  company: {
    file: 'ansamblul', widths: [1200, 2000, 3200], width: 3200, height: 941, page: `${M}/index.php`,
    alt: { ro: 'Dansatorii și muzicienii secției maghiare, în port popular, aliniați pe scenă', hu: 'A magyar tagozat táncosai és zenészei népviseletben, a színpadon felsorakozva' },
  },
  hiddenCouples: linked(hidden, '129-_A3A4973.jpg', { ro: 'Perechi dansând în spectacolul „Láthatatlan ünnepek”', hu: 'Táncoló párok a Láthatatlan ünnepek című előadásban' }),
  hiddenFlags: linked(hidden, '120-_A3A4947.jpg', { ro: 'Dansatoare cu pânze albe în mâini, în lumină verde și albastră', hu: 'Táncosnők fehér vásznakkal, zöld és kék fényben' }),
  hiddenBlue: linked(hidden, '102-_A3A4882.jpg', { ro: 'Dansatoare cu eșarfe albe pe scena luminată în violet', hu: 'Fehér kendős táncosnők a lila fényű színpadon' }),
  hiddenRibbons: linked(hidden, '153-_A3A5067.jpg', { ro: 'Dansatoare sub panglici albe care coboară din tavan', hu: 'Táncosnő a magasból lehulló fehér szalagok alatt' }),
  hiddenBread: linked(hidden, '168-_A3A5105.jpg', { ro: 'Femei în jurul unei covate, într-o scenă despre pâine', hu: 'Asszonyok a teknő körül, a kenyérsütés jelenetében' }),
  hiddenCircle: linked(hidden, '175-_A3A5143.jpg', { ro: 'Dansatoare aplecate spre mijlocul cercului', hu: 'A kör közepe felé hajló táncosnők' }),

  marbleViolins: linked(marble, wa('37 (1)'), { ro: 'Trei violoniști cântând în semiîntuneric', hu: 'Három hegedűs félhomályban' }, 973),
  marbleLeap: linked(marble, wa('37 (2)'), { ro: 'Dansator în săritură lângă un acordeonist', hu: 'Ugró táncos egy harmonikás mellett' }, 1066),
  marbleBand: linked(marble, wa('37 (3)'), { ro: 'Orchestra: vioară, violă și contrabas, pe scenă', hu: 'A zenekar a színpadon: hegedű, brácsa és nagybőgő' }, 1066),
  marbleGroup: linked(marble, wa('37 (4)'), { ro: 'Dansatorii și dansatoarele în port din Țara Călatei', hu: 'A táncosok kalotaszegi viseletben' }, 1066),
  marbleWindow: linked(marble, wa('37 (5)'), { ro: 'Interpretă în cămașă brodată, la o fereastră', hu: 'Énekesnő hímzett ingben egy ablaknál' }, 1066),
  marbleDance: linked(marble, wa('37 (7)'), { ro: 'Perechi în port popular rotindu-se pe scenă', hu: 'Forgó párok népviseletben a színpadon' }, 1066),
  marbleWhirl: linked(marble, wa('37 (8)'), { ro: 'Dans de perechi din Țara Călatei', hu: 'Kalotaszegi páros tánc' }, 967),

  roseCircle: copy('trandafirul-hora', rose, { ro: 'Femei dansând în cerc în fața unor arcade luminate', hu: 'Körben táncoló nők megvilágított boltívek előtt' }, 1067),
  roseWomen: copy('trandafirul-fete', rose, { ro: 'Dansatoare ținându-se de mâini, în fuste lungi', hu: 'Kézen fogva táncoló nők hosszú szoknyában' }, 999),
  roseFamily: copy('trandafirul-familie', rose, { ro: 'Personajele spectacolului „Sárga rózsa” pe scenă', hu: 'A Sárga rózsa szereplői a színpadon' }, 950),
  roseBand: copy('trandafirul-lautari', rose, { ro: 'Păstori cu bâte și muzicanți în jurul unei femei în rochie roșie', hu: 'Botos pásztorok és zenészek egy piros ruhás nő körül' }, 1067),
  roseDance: copy('trandafirul-dans', rose, { ro: 'Pereche în mijlocul scenei, fusta albă în rotire', hu: 'Pár a színpad közepén, forgó fehér szoknyával' }, 1019),

  johnHussars: copy('janos-husari', john, { ro: 'Husari în tunici roșii, în „János vitéz”', hu: 'Piros dolmányos huszárok a János vitézben' }, 1067),
  johnIluska: copy('janos-ilona', john, { ro: 'Personaj cu o coroană mare de paie și husari', hu: 'Nagy szalmakoronás szereplő és huszárok' }, 1067),
  johnFight: copy('janos-lupta', john, { ro: 'Scenă de luptă cu bastoane din „János vitéz”', hu: 'Botos küzdelem a János vitézben' }, 1067),
  johnFinale: copy('janos-final', john, { ro: 'Finalul spectacolului „János vitéz”, cu toți dansatorii', hu: 'A János vitéz fináléja, az összes táncossal' }, 1025),

  radioField: copy('radio-camp', radio, { ro: 'Dansatoare în fuste înflorate, la aniversarea Radio Târgu Mureș', hu: 'Virágos szoknyás táncosnők a Marosvásárhelyi Rádió évfordulóján' }, 1066),
  radioDance: copy('radio-dans', radio, { ro: 'Dansatoare cu brațele ridicate, în port popular roșu', hu: 'Felemelt karú táncosnő piros népviseletben' }, 1066),
  radioMen: copy('radio-feciori', radio, { ro: 'Perechi în port popular la spectacolul aniversar al Radio Târgu Mureș', hu: 'Népviseletes párok a rádió évfordulós műsorán' }, 1066),
  radioGirl: copy('radio-fata', radio, { ro: 'Dansatoare cu batic roșu', hu: 'Piros kendős táncosnő' }, 1066),

  jerome: linked(jerome, '1.jpg', { ro: 'Dansatori cu eșarfe roșii în „Tündöklő Jeromos”', hu: 'Piros kendős táncosok a Tündöklő Jeromosban' }, 721, undefined, 960),
  jeromeWoman: linked(jerome, '4.jpg', { ro: 'Femeie în fustă albă, într-o scenă din „Tündöklő Jeromos”', hu: 'Fehér szoknyás nő a Tündöklő Jeromos egyik jelenetében' }, 640, undefined, 960),
  jeromeMen: linked(jerome, '5.jpg', { ro: 'Bărbați în haine negre, dansând', hu: 'Fekete ruhás férfiak tánca' }, 640, undefined, 960),
} satisfies Record<string, Photo>

export type ImageName = keyof typeof images

/** The albums of the gallery page, newest first, with the official page that holds all their photos. */
export const albums: { id: string; title: string; year: string; page: string; photos: ImageName[] }[] = [
  { id: 'lathatatlan-unnepek', title: 'Láthatatlan ünnepek', year: '2025', page: album(hidden), photos: ['hiddenBlue', 'hiddenFlags', 'hiddenCouples', 'hiddenRibbons', 'hiddenBread', 'hiddenCircle'] },
  { id: 'marvanyfoldbol-gyongyviragok', title: 'Márványföldből gyöngyvirágok', year: '2024', page: album(marble), photos: ['marbleViolins', 'marbleDance', 'marbleWindow', 'marbleLeap', 'marbleGroup', 'marbleBand', 'marbleWhirl'] },
  { id: 'sarga-rozsa', title: 'Sárga rózsa', year: '2023', page: album(rose), photos: ['roseCircle', 'roseBand', 'roseDance', 'roseWomen', 'roseFamily'] },
  { id: 'radio-65', title: '65 éves a marosvásárhelyi rádió', year: '2023', page: album(radio), photos: ['radioField', 'radioDance', 'radioMen', 'radioGirl'] },
  { id: 'janos-vitez', title: 'János vitéz', year: '2022', page: album(john), photos: ['johnHussars', 'johnIluska', 'johnFight', 'johnFinale'] },
  { id: 'tundoklo-jeromos', title: 'Tündöklő Jeromos', year: '', page: album(jerome), photos: ['jerome', 'jeromeWoman', 'jeromeMen'] },
]
/** Albums that are only linked. */
export const moreAlbums: string[] = [
  'Tánc világnapja 2023', 'Folkforum 2023', 'Köműves Kelemen - 2009', 'Égi fény mossa arcotok - 2023', 'Betlehemes hercegecske - 2022',
  'Kicsi Svejk háborúja', 'Szép Palkó - 2018', 'Most múlik - 2016', 'Imádság háború után', 'Fekete piros - 2013',
]
export const allAlbums = `${M}/galerie.php?dir=&page=all`
