/** Photographs linked from nordikgroup.ro/gallery.html, all published at 600 x 450. */
export type Photo = { url: string; width: number; height: number; alt: string }

const photo = (file: string, alt: string): Photo => ({
  url: `https://nordikgroup.ro/gallery/large/${file}`,
  width: 600,
  height: 450,
  alt,
})

export const photos = {
  sign: photo('1.jpg', 'Panoul albastru „Casă de expediții Nordik Group, Slatina, România”, în fața clădirii pe care scrie „Vama Slatina”'),
  papers: photo('DSCF3615.jpg', 'O angajată verifică documente la birou, lângă calculator și ștampile'),
  vest: photo('DSCF3617.jpg', 'Un angajat cu vestă albastră inscripționată Nordik Group, văzut din spate, și o colegă, la birou'),
  glass: photo('DSCF3606.jpg', 'Birou văzut prin peretele de sticlă pe care se află sigla ovală Nordik Group'),
  oval: photo('DSCF3609.jpg', 'Sigla ovală Nordik Group, cu textul „Casă de expediții, comisionar în vamă, agent P.D.T. Intrastat”'),
  office: photo('DSCF3619.jpg', 'Trei angajați lucrează într-un birou cu dulapuri de documente'),
  desk: photo('DSCF3620.jpg', 'Doi angajați lângă un birou cu documente, telefon și ștampile'),
  racks: photo('2.jpg', 'Rafturi înalte cu paleți ambalați, într-un depozit'),
}
