import { official } from './company'

/** Photos linked from the company's own website. */
export type Photo = { url: string; width: number; height: number; ro: string; en: string; focus?: string }
const p = (path: string, width: number, height: number, ro: string, en: string, focus?: string): Photo => ({
  url: official(`images/${path}`), width, height, ro, en, focus,
})
const g = (file: string, ro: string, en: string, focus?: string) => p(`gallery/${file}`, 630, 420, ro, en, focus)

export const photos = {
  sediu: p('home/2.jpg', 960, 423, 'Sediul Manolo din Arad, cu firma „Service Manolo Truck” pe acoperiș', 'The Manolo building in Arad, with the “Service Manolo Truck” sign on the roof', '40% 50%'),
  camioane: p('banners/transport.png', 960, 270, 'Două camioane roșii Volvo și o semiremorcă albastră cu numele Manolo', 'Two red Volvo trucks and a blue trailer carrying the Manolo name', '70% 50%'),
  tablou: g('gallery3.jpg', 'Mecanic lucrând la partea din față a unui camion, cu tableta de diagnoză alături', 'A mechanic at the front of a truck, with the diagnostic tablet beside him'),
  electric: g('gallery2.jpg', 'Mecanic verificând instalația electrică a unui camion', 'A mechanic checking the wiring of a truck'),
  cabina: g('gallery4.jpg', 'Camion cu cabina rabatată în hala service-ului', 'A truck with its cab tilted in the workshop'),
  diagnoza: g('gallery5.jpg', 'Mecanic la tableta de diagnoză', 'A mechanic at the diagnostic tablet'),
  motor: g('gallery6.jpg', 'Mecanic lucrând sub o cabină rabatată', 'A mechanic working under a tilted cab'),
  clima: g('gallery8.jpg', 'Mecanic cu aparatul pentru instalația de climatizare, lângă un camion', 'A mechanic with the air-conditioning machine beside a truck'),
  manometre: g('gallery9.jpg', 'Manometrele aparatului de climatizare', 'Gauges of the air-conditioning machine'),
  curte1: g('gallery1.jpg', 'Camion cu cabina rabatată, în curtea service-ului', 'A truck with its cab tilted, in the service yard'),
  curte2: g('gallery7.jpg', 'Mecanic la un camion cu cabina rabatată, în curte', 'A mechanic at a truck with a tilted cab, in the yard'),
  curte3: g('service4.jpg', 'Mecanic la roata din față a unui camion, în curte', 'A mechanic at the front wheel of a truck, in the yard'),
  hala: g('service9.jpg', 'Doi mecanici cu aparatura de diagnoză la un camion MAN', 'Two mechanics with diagnostic equipment at a MAN truck'),
  hol: g('company1.jpg', 'Holul cu două niveluri al showroomului', 'The two-storey hall of the showroom'),
  receptie: g('company2.jpg', 'Ghișeul de recepție', 'The reception desk'),
  profil: g('gallery10.jpg', 'Camion cu semiremorcă albastră Manolo, văzut din lateral', 'A truck with a blue Manolo trailer, side view'),
  trei: g('gallery11.jpg', 'Camion cu semiremorcă albastră Manolo, văzut din față', 'A truck with a blue Manolo trailer, front view'),
  flota: g('transport5.jpg', 'Camioane roșii și o semiremorcă Manolo în parcare', 'Red trucks and a Manolo trailer in the yard'),
  magazin: g('parts_shop1.jpg', 'Rafturile magazinului de piese din Arad', 'Shelves in the parts shop in Arad'),
  chingi: g('parts_shop2.jpg', 'Chingi portocalii de ancorare', 'Orange lashing straps'),
  jante: g('parts_shop3.jpg', 'Jante de camion', 'Truck wheel rims'),
  camera: g('parts_import3.jpg', 'Cameră de frână', 'Brake chamber'),
  supape: g('shop14.jpg', 'Supape și module pentru sistemul de frânare', 'Valves and modules for the braking system'),
  supapa: g('shop15.jpg', 'Bloc de supape pentru sistemul de frânare', 'Valve block for the braking system'),
  lampa: g('shop4.jpg', 'Lampă spate de semiremorcă', 'Trailer tail lamp'),
  vicLat: p('banners/carrocerias.png', 960, 270, 'Camion cu semiremorcă cisternă Carrocerías Vic', 'Truck with a Carrocerías Vic tank trailer', '50% 40%'),
  vic1: p('gallery/vic1.jpg', 630, 472, 'Cisternă Carrocerías Vic cu braț de descărcare ridicat', 'Carrocerías Vic tanker with its discharge arm raised'),
  vic2: p('gallery/vic2.jpg', 630, 472, 'Semiremorcă cisternă Carrocerías Vic cu trei axe', 'Three-axle Carrocerías Vic tank trailer'),
  vic3: p('gallery/vic3.jpg', 630, 472, 'Cisternă Carrocerías Vic văzută din spate', 'Carrocerías Vic tanker seen from the rear'),
}
