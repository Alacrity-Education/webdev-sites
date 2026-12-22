import type { Text } from '@/site/routes'

/** Pictures stay on the official website; these are their addresses there, sizes and descriptions. */
const base = 'https://www.pegazus.ro/upload/kepek/'
const img = (file: string, w: number, h: number, hu: string, ro: string, en: string) => ({ src: base + file, w, h, alt: { hu, ro, en } as Text })

export const IMAGES = {
  gear: img('rudzar2.png', 430, 287, 'Ablak rúdzárja a zárszerkezettel', 'Cremonă de fereastră cu mecanismul de închidere', 'Window drive gear with its lock case'),
  cams: img('multitrend/bogyout.png', 280, 285, 'Gombafejes zárópontok; a mozgástartomány mindkét irányban 19 mm', 'Role de închidere tip ciupercă, cu o cursă de 19 mm în fiecare sens', 'Mushroom-head locking cams with 19 mm of travel each way'),
  caps: img('multitrend/trendvv.png', 158, 146, 'Fa ablak sarka rejtett pántokkal', 'Colț de fereastră din lemn cu balamale ascunse', 'Corner of a wooden window with concealed hinges'),
  adjust: img('multitrend/pantallitas.png', 331, 365, 'Az állítási irányok az ablakpánton', 'Direcțiile de reglare ale balamalei', 'Directions in which the hinge can be adjusted'),
  coupling: img('multitrend/vagas.png', 92, 172, 'Két vasazatelem összekapcsolása csatlakozó lapkával', 'Două elemente de feronerie unite prin plăcuța de cuplare', 'Two hardware parts joined by a coupling plate'),
  mishandling: img('multitrend/hibasmukodtetesgatlo.png', 158, 162, 'Hibásműködtetés-gátló a rúdzáron', 'Dispozitivul împotriva acționării greșite, pe cremonă', 'Mishandling device on the drive gear'),
  clips: img('multitrend/clips.png', 199, 144, 'Műanyag klipsz a vasazat hátoldalán', 'Clips din plastic pe spatele feroneriei', 'Plastic clip on the back of the hardware'),
  profile: img('multitrend/profil_resized.png', 430, 513, 'Ablakprofilok metszete az A, B és C méretekkel', 'Secțiuni de profile de fereastră cu dimensiunile A, B și C', 'Window profile sections with the measures A, B and C'),
  slideCorner: img('skb1.png', 430, 240, 'Kinyitott toló-bukó teraszajtó alsó sarka', 'Colțul de jos al unei uși de terasă oscilo-culisante deschise', 'Bottom corner of an open tilt and slide terrace door'),
  slideCover: img('skb3.png', 430, 315, 'Az alsó szekér takarósapkája', 'Capacul căruciorului de jos', 'Cover of the lower carriage'),
  slideDoor: img('skb4.png', 430, 478, 'Fehér toló-bukó ajtó', 'Ușă oscilo-culisantă albă', 'White tilt and slide door'),
  slideCarriage: img('skbz.png', 430, 398, 'Az SKB-Z rendszer szekere a sínen', 'Căruciorul sistemului SKB-Z pe șină', 'SKB-Z carriage on its track'),
  terrace: img('panorama.png', 430, 293, 'Nappali emelő-toló teraszajtóval, kilátással a kertre', 'Living cu uși de terasă culisante cu ridicare, spre grădină', 'Living room with lift and slide terrace doors facing the garden'),
  terraceHouse: img('panorama2.png', 430, 287, 'Családi ház nagy üvegfelületekkel', 'Casă cu suprafețe vitrate mari', 'House with large glazed doors'),
  terraceFloor: img('panorama3.png', 430, 286, 'Emelő-toló ajtó a padló síkjában futó küszöbbel', 'Ușă culisantă cu ridicare, cu prag la nivelul pardoselii', 'Lift and slide door with a threshold level with the floor'),
  carriage: img('szeker.png', 540, 238, 'Emelő-toló szekér', 'Cărucior pentru uși culisante cu ridicare', 'Lift and slide carriage'),
  trackLow: img('alsosin.png', 235, 157, 'Alsó sín a küszöbben', 'Șina de jos, în prag', 'Lower track in the threshold'),
  trackTop: img('felsosin.png', 293, 303, 'Felső megvezető sín egy fa ajtón', 'Șina de ghidare de sus, la o ușă din lemn', 'Upper guide track on a wooden door'),
  schemes: img('schema2.png', 418, 191, 'Nyitásmódok vázlata A-tól L-ig', 'Schițele deschiderilor, de la A la L', 'Diagrams of the opening schemes, A to L'),
  latch: img('protect/limba1.png', 261, 185, 'A zárnyelv négy helyzetben, fa ajtótokban', 'Limba broaștei în patru poziții, într-un toc din lemn', 'The latch in four positions in a wooden frame'),
  lockPoints: img('protect/zaropontok.png', 404, 308, 'Gombafejes, csapos és kampós zárópontok a záródarabjaikkal', 'Puncte de închidere cu ciupercă, bolț și cârlig, cu piesele lor de pe toc', 'Mushroom, bolt and hook locking points with their strikers'),
  gap: img('protect/is.png', 400, 200, 'Gombafejes zárópont 14 mm-es és 10 mm-es falchézagnál', 'Închizător tip ciupercă la distanța de falț de 14 mm și de 10 mm', 'Mushroom locking point at a rebate gap of 14 mm and of 10 mm'),
  extension: img('protect/zusatzschloss.png', 389, 264, 'Zártoldó zárnyelvvel', 'Extensie de broască cu limbă', 'Lock extension with a latch'),
  multisoft: img('elzett/topmultisoft.png', 630, 1629, 'A Multisoft zár méretrajza', 'Desenul cotat al broaștei Multisoft', 'Dimension drawing of the Multisoft lock'),
  gts: img('thumb/gts_fooldalra.jpg', 190, 118, 'Bejárati ajtó zárszerkezete', 'Mecanismul unei broaște pentru ușă de intrare', 'Lock case of an entrance door lock'),
  europortal: img('elzett/europortal.png', 430, 581, 'Europortal zár, fénykép és méretrajz', 'Broasca Europortal, fotografie și desen cotat', 'Europortal lock, photo and dimension drawing'),
  midi7: img('elzett/midi7.png', 430, 606, 'Midi 7 zár három kivitelben, méretrajzzal', 'Broasca Midi 7 în trei variante, cu desen cotat', 'Midi 7 lock in three versions, with dimension drawing'),
  midi8: img('elzett/midi8.png', 320, 641, 'Midi 8 zár két kivitelben, méretrajzzal', 'Broasca Midi 8 în două variante, cu desen cotat', 'Midi 8 lock in two versions, with dimension drawing'),
  l3420: img('elzett/3420.png', 430, 323, '3420 bevésőzár és ellendarab, méretrajzzal', 'Broasca îngropată 3420 cu contraplacă și desen cotat', '3420 mortice lock and striker, with dimension drawing'),
  l380: img('elzett/380.png', 430, 309, '380 bevésőzár, méretrajzzal', 'Broasca îngropată 380 cu desen cotat', '380 mortice lock with dimension drawing'),
  l700: img('elzett/700.png', 430, 377, '700 biztonsági zár kulcsokkal és ellendarabokkal', 'Broasca de securitate 700 cu chei și contraplăci', '700 security lock with keys and strikers'),
  l3425: img('elzett/3425.png', 430, 445, '3425 rászegező zár kulccsal, méretrajzzal', 'Broasca aplicată 3425 cu cheie și desen cotat', '3425 rim lock with key and dimension drawing'),
  tbDrawing: img('pant/rajztb100.jpg', 275, 275, 'A TB100 pánt méretrajza', 'Desenul cotat al balamalei TB100', 'Dimension drawing of the TB100 hinge'),
  tbWhite: img('pant/fehertb100.jpg', 275, 275, 'TB100 ajtópánt, fehér', 'Balama de ușă TB100, albă', 'TB100 door hinge, white'),
  tbBrown: img('pant/barnatb100.jpg', 275, 275, 'TB100 ajtópánt, barna', 'Balama de ușă TB100, maro', 'TB100 door hinge, brown'),
  cylDouble: img('cilinder/double_cylinder.jpg', 275, 275, 'Kétoldalas hengerzárbetét', 'Cilindru dublu', 'Double cylinder'),
  cylKnob: img('cilinder/knob_cylinder.jpg', 275, 275, 'Gombos hengerzárbetét', 'Cilindru cu buton', 'Knob cylinder'),
  bar: img('bug_vizveto.jpg', 430, 290, 'Fa ablak alsó sarkának metszete alumínium vízvetővel', 'Secțiune prin colțul de jos al unei ferestre din lemn, cu lăcrimar din aluminiu', 'Cut-away bottom corner of a wooden window with an aluminium weather bar'),
  barEnd: img('bug/endcap.png', 318, 298, 'Rajz: a vízvető klipsze és végeleme', 'Desen: clipsul și capătul lăcrimarului', 'Drawing: clip and end cap of the weather bar'),
  barTile: img('thumb/bug_fooldalra.png', 353, 219, 'Fa ablak alumínium vízvetővel', 'Fereastră din lemn cu lăcrimar din aluminiu', 'Wooden window with an aluminium weather bar'),
  shutterHouse: img('hazzsalu.png', 429, 290, 'Családi ház barna zsalugáterekkel', 'Casă cu obloane maro', 'House with brown shutters'),
  shutterHouse2: img('hazzsalu2.png', 430, 290, 'Családi ház kék zsalugáterekkel', 'Casă cu obloane albastre', 'House with blue shutters'),
  antiLift: img('rustico/kiemelesvedo.png', 333, 330, 'Kiemelésvédő a zsalupánton', 'Protecție împotriva ridicării, pe balamaua oblonului', 'Anti-lift device on the shutter hinge'),
  comfort: img('rustico/komforthalter.png', 430, 272, 'Komfort zsalutartó a zsalutábla alján', 'Opritorul „confort” în partea de jos a oblonului', 'Comfort holder at the bottom of the shutter'),
  detent: img('rustico/rasthalter.png', 237, 174, 'Blokkoló funkciós zsalupánt', 'Balama de oblon cu blocator', 'Shutter hinge with a detent'),
  inside: img('rustico/innenoffner.png', 354, 179, 'Zsalutábla nyitása bentről, karral', 'Deschiderea oblonului din interior, cu tija', 'Opening the shutter from inside with a rod'),
  finishes: img('rustico/szin2.png', 332, 170, 'Zsalupántok szürke, fehér és fekete színben', 'Balamale de oblon în gri, alb și negru', 'Shutter hinges in grey, white and black'),
  blr: img('rustico/blr_v2.png', 400, 161, 'BLR rendszer: rajz és kép', 'Sistemul BLR: desen și imagine', 'BLR system: drawing and picture'),
  mv: img('rustico/mv_v2.png', 400, 161, 'MV rendszer: rajz és kép', 'Sistemul MV: desen și imagine', 'MV system: drawing and picture'),
  mmv: img('rustico/mmv_v2.png', 400, 161, 'MMV rendszer: rajz és kép', 'Sistemul MMV: desen și imagine', 'MMV system: drawing and picture'),
  insert: img('rustico/pvcvedo.png', 130, 283, 'Műanyag betét a pánt fémfelületei között', 'Inserție din plastic între suprafețele metalice ale balamalei', 'Plastic insert between the metal faces of the hinge'),
  framePart: img('rustico/tokelem.png', 248, 248, 'Tokra rögzíthető pántelem', 'Element de balama montat pe toc', 'Hinge part fixed to the frame'),
  screwFrame: img('csavar/75tx30.png', 400, 83, 'Tokrögzítő csavar, Torx 30 fejjel', 'Șurub de montaj, cap Torx 30', 'Frame anchor screw, Torx 30 head'),
  screwHardware: img('csavar/25ph2.png', 400, 90, 'Vasazatrögzítő csavar, PH2 fejjel', 'Șurub pentru feronerie, cap PH2', 'Hardware screw, PH2 head'),
  screwSelf: img('csavar/16ph2.png', 400, 87, 'Önfúró csavar, PH2 fejjel', 'Șurub autoforant, cap PH2', 'Self-drilling screw, PH2 head'),
  screwWood: img('csavar/din_7505.jpg', 226, 71, 'Süllyesztett fejű facsavar', 'Șurub pentru lemn cu cap înecat', 'Countersunk wood screw'),
} as const

export type ImageKey = keyof typeof IMAGES

/** Maker logos shown on the official home page. */
const logo = (file: string, w: number, h: number, name: string) => ({ src: `https://www.pegazus.ro/upload/logok/${file}`, w, h, name })
export const BRANDS = [
  logo('maco_technik.jpg', 134, 49, 'Maco'),
  logo('euroelzett.jpg', 68, 36, 'Euro-Elzett'),
  logo('bug.png', 47, 46, 'BUG'),
  logo('trelleborg.png', 140, 60, 'Trelleborg'),
  logo('tytan.jpg', 113, 60, 'Tytan'),
  logo('hoppe.png', 238, 50, 'Hoppe'),
]
