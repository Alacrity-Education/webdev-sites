/** Contact data and services as published on apazol.ro, read on 23 December 2026. */
export const OFFICIAL = 'https://apazol.ro/'
export const NAME = 'Apazol Trans'
export const PHONE = '0244 563 234'
export const MAIL = 'office@apazol.ro'
export const STREET = 'Str. Oltului nr.\u00a08'
export const TOWN = 'Ploiești'
export const COUNTY = 'județul Prahova'
export const FACEBOOK = 'https://www.facebook.com/apazoltrans/'
export const MAP = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Strada Oltului 8, Ploiești, Prahova')}`

export type Photo = { url: string; width: number; height: number; alt: string }
const photo = (file: string, alt: string): Photo => ({ url: `https://apazol.ro/images/${file}`, width: 250, height: 95, alt })

export type Service = {
  id: string
  name: string
  short: string
  photo: Photo
  groups: { title: string; items: { what: string; how?: string }[] }[]
  note?: string
}

export const services: Service[] = [
  {
    id: 'transport',
    name: 'Transport rutier de mărfuri',
    short: 'Mărfuri generale, utilaje, containere și transporturi agabaritice.',
    photo: photo('transport-rutier.jpg', 'Patru capete tractor parcate unul lângă altul, două dintre ele cu semiremorci încărcate cu țevi galbene'),
    groups: [
      {
        title: 'Ce transportăm',
        items: [
          { what: 'Mărfuri generale', how: 'până la 30 de tone' },
          { what: 'Mărfuri agabaritice', how: 'până la 80 de tone, pe trailere extensibile în lungime și lățime' },
          { what: 'Utilaje' },
          { what: 'Containere' },
        ],
      },
      {
        title: 'Pentru marfă paletizată',
        items: [{ what: 'Autovehicule MAN, Renault și Mercedes', how: 'tonaje între 3,5 și 14 tone, capacitate între 8 și 19 europaleți' }],
      },
    ],
  },
  {
    id: 'agregate',
    name: 'Transport și livrări de agregate',
    short: 'Agregate transportate și livrate cu autobasculante.',
    photo: photo('transport-agregate.jpg', 'Camion cu bena ridicată, care descarcă agregate pe un teren deschis'),
    groups: [{ title: 'Cu ce livrăm', items: [{ what: 'Autobasculante', how: '18, 20 și 24 de metri cubi' }] }],
  },
  {
    id: 'excavatii',
    name: 'Excavații și săpături',
    short: 'Buldoexcavatoare, excavatoare pe șenile, macarale, buldozer și cilindru compactor.',
    photo: photo('excavatii-sapaturi.jpg', 'Buldoexcavator galben care împinge pământul cu cupa din față'),
    groups: [
      {
        title: 'Utilaje',
        items: [
          { what: 'Buldoexcavatoare', how: 'JCB și CASE' },
          { what: 'Excavatoare pe șenile', how: 'între 3,5 și 50 de tone, cu cupe, picon și foarfeci' },
          { what: 'Macarale', how: '10, 18 și 35 de tone; cea de 10 tone are brațul de 15 metri' },
          { what: 'Cilindru compactor', how: '15 tone' },
          { what: 'Buldozer', how: '14 tone' },
        ],
      },
      {
        title: 'Autovehicule de intervenție',
        items: [{ what: 'Pentru avarii și conducte', how: 'cu generatoare electrice, aparate de sudură, picamere, plăci compactoare, mașini de tăiat asfalt, dispozitive și chei speciale' }],
      },
    ],
  },
  {
    id: 'interventii',
    name: 'Intervenții la conducte de apă și petroliere',
    short: 'Lucrări la rețele de apă, canalizare și transport petrolier, prin Apazol Services.',
    photo: photo('interventii-retele.jpg', 'Camion cu semiremorca încărcată cu țevi negre de diametru mare'),
    note: 'De aceste lucrări se ocupă Apazol Services SRL, firmă din grupul Apazol. Telefonul și e-\u2060mailul sunt aceleași.',
    groups: [
      {
        title: 'Lucrări',
        items: [
          { what: 'Construcții pentru proiecte utilitare de fluide' },
          { what: 'Captarea, tratarea și distribuția apei' },
          { what: 'Intervenții la conductele de transport apă și petroliere' },
        ],
      },
      {
        title: 'Dotare',
        items: [
          { what: 'Aparate pentru detectarea conductelor' },
          { what: 'Accesorii pentru remedierea avariilor' },
          { what: 'Dispozitive pentru asigurarea malurilor' },
          { what: 'Personal calificat pentru aceste lucrări' },
        ],
      },
    ],
  },
]

/** Clients by service, from the service pages; the last group stands only in the portfolio list. */
export const clients = [
  { title: 'Transport rutier de mărfuri', names: ['Agnis Trading', 'Alexandrion Grup', 'Ava', 'Baumix', 'Bianca', 'Korsnan Packing', 'Makida', 'Swisspor'] },
  { title: 'Excavații și săpături', names: ['OMV Petrom', 'ESZ Prahova', 'Apele Române'] },
  { title: 'Transport de agregate', names: ['Ceramica Bianca', 'Exploatare Zonal Prahova', 'Ava', 'Baumix', 'Schnell Leitung'] },
  { title: 'Alți clienți', names: ['Mayr Melnhof Packing Romania'] },
]

export const places = [
  { name: 'Sediul', where: 'Ploiești, Str. Oltului nr.\u00a08' },
  { name: 'Baza de reparații și depozitare', where: 'Comuna Berceni, nr.\u00a0568\u00a0B' },
  { name: 'Spațiul de parcare și servicii', where: 'Comuna Târgșoru Vechi, sat Zalhana' },
]
