/** Photographs of the company's own website, linked from there. The official gallery has no captions. */
export type Photo = { url: string; width: number; height: number; alt: string; focus?: string }

const g = (n: string, width: number, height: number, alt: string, focus?: string): Photo => ({
  url: `https://alitrans.ro/imagebrowser/ib_p001_${n}.jpg`, width, height, alt, focus,
})

export const photos = {
  coach: g('2_51', 720, 480, 'Autocar auriu cu inscripția ALI TRANS COM, transport persoane intern și internațional'),
  coaches: g('2_38', 640, 480, 'Trei autocare parcate unul lângă altul: două albe și unul auriu', '50% 60%'),
  coachWhite: g('2_1', 741, 480, 'Autocar alb pe o stradă din oraș', '60% 60%'),
  coachBlue: g('2_20', 640, 480, 'Autocar albastru deschis cu inscripția ALI TRANS COM'),
  coachGold: g('2_5', 640, 480, 'Autocar auriu văzut din lateral'),
  coachNight: g('2_7', 640, 480, 'Interiorul unui autocar cu scaune roșii și lumini albastre'),
  coachBeige: g('2_15', 640, 480, 'Interiorul unui autocar cu scaune din piele deschisă la culoare'),
  coachPattern: g('2_18', 640, 480, 'Interiorul unui autocar cu scaune albastre'),
  coachOpen: g('2_30', 640, 480, 'Autocar auriu cu ușa și cala de bagaje deschise'),
  busRed: g('0_11', 640, 480, 'Autobuz roșu cu inscripția ALI TRANS COM', '50% 40%'),
  busRedFront: g('0_12', 640, 480, 'Autobuzul roșu văzut din față'),
  busRow: g('0_15', 800, 451, 'Cinci autobuze albe parcate în rând', '50% 55%'),
  busWhite: g('0_8', 640, 480, 'Autobuz MAN alb cu negru, în fața unui garaj'),
  busSeats: g('0_4', 640, 480, 'Interiorul unui autobuz cu două rânduri de scaune'),
  busInside: g('0_13', 640, 480, 'Interiorul unui autobuz cu bare galbene'),
  minibus: g('0_2', 640, 480, 'Microbuz Volkswagen alb văzut din lateral'),
  minibusFront: g('0_16', 800, 451, 'Microbuz Volkswagen alb sub o copertină'),
  taxiRow: g('3_35', 640, 480, 'Taxiuri Dacia Logan galbene și albe parcate în rând', '50% 65%'),
  taxiDoor: g('3_39', 640, 480, 'Taxi Dacia Logan galben, cu numărul dispeceratului pe ușă'),
  taxiBlack: g('3_6', 640, 480, 'Taxi Chevrolet negru cu acoperiș galben, cu numărul dispeceratului pe ușă'),
  taxiWhite: g('3_10', 640, 480, 'Taxi Chevrolet alb cu acoperiș galben'),
  taxiPark: g('3_37', 640, 480, 'Mai multe taxiuri galbene și albastre parcate'),
  taxiSymbol: g('3_32', 640, 480, 'Renault Symbol alb'),
  truckGreen: g('1_3', 800, 600, 'Trei camioane MAN verzi cu bene albe', '50% 40%'),
  truckGreenTwo: g('1_8', 800, 600, 'Două camioane MAN verzi văzute din față'),
  truckYellow: g('1_6', 800, 534, 'Camion MAN galben cu prelată albastră, iarna'),
  truckWhite: g('1_1', 760, 600, 'Camion MAN alb cu semiremorcă cu prelată'),
  building: g('5_1', 800, 450, 'Clădire cu trei niveluri și un taxi negru cu galben în față'),
  buildingRed: g('5_2', 800, 451, 'Clădire roșie la capătul unei alei cu bănci'),
  platforms: g('5_7', 800, 451, 'Clădire joasă cu acoperiș roșu și copertină pe stâlpi'),
  hall: g('5_5', 800, 451, 'Încăpere cu plante și birouri'),
  office: g('5_3', 800, 451, 'Birou cu masă de ședințe'),
  itp: {
    url: 'https://alitrans.ro/slideshow/p003_1_1.jpg', width: 367, height: 206,
    alt: 'Clădirea roșie a stației ITP, cu porți albastre și un autobuz Ali Trans Com lângă ea',
  } as Photo,
}

/** The official gallery's groups, in its own order. The group names are ours. */
export const gallery: { id: string; title: string; items: Photo[] }[] = [
  { id: 'cladiri', title: 'Clădiri și birouri', items: [photos.building, photos.buildingRed, photos.platforms, photos.hall, photos.office] },
  { id: 'autobuze', title: 'Autobuze și microbuze', items: [photos.busRed, photos.busRedFront, photos.busRow, photos.busWhite, photos.minibus, photos.minibusFront, photos.busSeats, photos.busInside] },
  { id: 'camioane', title: 'Camioane', items: [photos.truckGreen, photos.truckGreenTwo, photos.truckYellow, photos.truckWhite] },
  { id: 'autocare', title: 'Autocare', items: [photos.coach, photos.coachBlue, photos.coaches, photos.coachWhite, photos.coachGold, photos.coachOpen, photos.coachNight, photos.coachBeige, photos.coachPattern] },
  { id: 'taxiuri', title: 'Taxiuri', items: [photos.taxiDoor, photos.taxiBlack, photos.taxiRow, photos.taxiPark, photos.taxiWhite, photos.taxiSymbol] },
]
