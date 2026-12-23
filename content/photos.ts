/** Photographs of the company's own website, linked from there. */
export type Photo = { url: string; width: number; height: number; alt: string; focus?: string }

const p = (n: string, height: number, alt: string, focus?: string): Photo => ({
  url: `https://kargoexpress.ro/wpimages/${n}.jpg`, width: 720, height, alt, focus,
})

export const photos = {
  convoy: p('cae1', 540, 'Patru autoutilitare Kargo Express pe un drum în curbă, între livezi', '78% 60%'),
  convoyFront: p('3899', 540, 'Două camionete cu prelată, o furgonetă și o autofurgonetă Kargo Express pe un drum de țară'),
  courier: p('6826', 540, 'Autofurgonetă gri cu inscripția Kargo Express', '50% 62%'),
  truck: p('accc', 478, 'Camion MAN roșu, cu prelată'),
  vans: p('e18f', 540, 'Autoutilitare Kargo Express parcate în rând, lângă un camion roșu', '50% 60%'),
  minibus: p('785d', 480, 'Microbuz Mercedes Sprinter alb cu sigla Kargo Express'),
  minibuses: p('d2a9', 478, 'Microbuze albe Kargo Express parcate în rând'),
  coach: p('516f', 478, 'Autocar Setra alb cu inscripția Kargo Express'),
}

export type Car = { name: string; photo: Photo; features: string[] }
const full = ['Închidere centralizată', 'Airbag', 'Climatronic', 'Geamuri electrice', 'Servodirecție', '5 locuri', 'MP3 player']
export const cars: Car[] = [
  { name: 'Dacia Logan', photo: p('89d3', 478, 'Dacia Logan albă', '50% 60%'), features: ['Închidere centralizată', '5 locuri', 'MP3 player'] },
  { name: 'Ford Tourneo Connect', photo: p('aed6', 478, 'Ford Tourneo Connect gri', '50% 60%'), features: ['Închidere centralizată', 'Aer condiționat', '5 locuri', 'MP3 player'] },
  { name: 'Mercedes A Class', photo: p('9bab', 478, 'Mercedes A Class negru', '50% 60%'), features: full },
  { name: 'Opel Astra', photo: p('bbb3', 478, 'Opel Astra argintiu', '50% 60%'), features: full },
  { name: 'Skoda Octavia', photo: p('8565674b1a54', 478, 'Skoda Octavia neagră', '50% 60%'), features: full },
]

export const albums: { year: string; photos: Photo[] }[] = [
  {
    year: '2011',
    photos: [
      photos.coach,
      p('400b', 478, 'Inscripția Kargo Express pe lateralul unui autocar'),
      p('c15b', 478, 'Interiorul unui autocar cu scaune gri și perdele'),
      photos.minibuses,
      p('d881', 478, 'Microbuz alb Kargo Express văzut din față'),
      p('38b4', 478, 'Ușa deschisă a unui microbuz, cu scaune bej'),
      p('acbc', 478, 'Două microbuze Kargo Express văzute din spate'),
      p('acdc', 478, 'Sigla Kargo Express pe spatele a două microbuze'),
      p('c4ea', 478, 'Inscripția Kargo Express deasupra geamurilor unui microbuz'),
    ],
  },
  {
    year: '2010',
    photos: [
      photos.truck,
      p('a6e7', 478, 'Cabina camionului MAN roșu'),
      photos.minibus,
      p('e745', 480, 'Microbuze, autoutilitare și un camion roșu în parcare'),
      p('5e84', 480, 'Două microbuze între o autoutilitară cu prelată și un camion roșu'),
      p('49a3', 480, 'Microbuz Kargo Express văzut din față'),
      p('7aca', 480, 'Două microbuze Mercedes Sprinter văzute din față'),
      p('67d7', 540, 'Interiorul unui microbuz cu scaune albastre'),
      p('f5b4', 423, 'Autofurgonetă gri Kargo Express lângă un autoturism'),
      p('8ff9', 480, 'Autofurgonete văzute din spate'),
      p('2fcb', 480, 'Autocar Setra alb'),
      p('21b0', 480, 'Autocare Setra parcate în rând'),
      p('dae0', 480, 'Interiorul unui autocar cu televizor'),
      p('9904', 540, 'Autoturisme Dacia Logan albe, parcate în rând'),
      p('8ca3', 480, 'Autoturisme Dacia Logan văzute din spate'),
    ],
  },
  {
    year: '2009',
    photos: [
      p('db50', 540, 'Un camion roșu și patru autoutilitare Kargo Express', '50% 65%'),
      photos.vans,
      p('12c2', 540, 'Două autoutilitare cu sigla Kargo Express și etichete ADR, văzute din spate'),
      p('569a', 540, 'Autoutilitare Mercedes Sprinter văzute de aproape'),
      p('65fe', 540, 'Autoutilitare cu prelată și furgonete Kargo Express', '50% 65%'),
      p('387b', 540, 'Autoutilitare Kargo Express pe marginea drumului', '50% 65%'),
      p('e8d1', 540, 'Patru autoutilitare în fața unei hale', '50% 65%'),
      p('7217', 540, 'Autoutilitare pe un drum, lângă un câmp cu păpădii', '50% 70%'),
      p('bf44', 540, 'Două autoutilitare la o hală de încărcare'),
      photos.courier,
      p('ffd3', 540, 'Autoturisme Dacia Logan albe', '50% 65%'),
      p('c008', 479, 'Interiorul unui autocar cu scaune albastre'),
    ],
  },
  {
    year: '2005–2008',
    photos: [
      photos.convoyFront,
      photos.convoy,
      p('1e76', 540, 'Furgonetă Kargo Express într-o curbă'),
      p('8c7', 540, 'Autofurgonetă Kargo Express pe un drum în curbă'),
      p('c67d', 540, 'Patru mașini Kargo Express pe un drum de deal'),
      p('54a8', 540, 'Patru mașini Kargo Express oprite pe un drum de câmp', '50% 60%'),
      p('54fc', 540, 'Autoutilitare la marginea unei pajiști'),
      p('66d5', 540, 'Autoutilitare în fața unei păduri, toamna'),
      p('2c2d', 540, 'Autoutilitare lângă o pădure cu frunze ruginii'),
    ],
  },
]
