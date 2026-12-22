/** Name, role, picture on the official website, its width and height, page in the theatre's own site. */
export type Person = { name: string; role: string; img?: [string, number, number]; page?: string }
const a = (name: string, role: string, id: string, w: number, h: number, slug: string): Person => ({
  name,
  role,
  img: [id, w, h],
  page: `/actori/${slug}`,
})
const c = (name: string, role: string, id?: string, w = 0, h = 0): Person => ({ name, role, img: id ? [id, w, h] : undefined })

export const ACTORS: Person[] = [
  a('Ana Sivu-Daponte', 'Manager, actriță, regie', '5bdd2d_c32913d335d74b21accc723594933018~mv2.jpeg', 960, 959, 'ana-sivu-daponte'),
  a('Anca Pascu', 'Actriță, coregrafie, regie', '5bdd2d_3fcbf59a8ff64fc2a8c53af576300801~mv2.jpeg', 1638, 2048, 'anca-pascu'),
  a('Vlad Bînzoiu', 'Actor', '35de11_0bbdfd1bab4a4893abe75108dab8bafb~mv2.jpg', 600, 800, 'vlad-binzoiu'),
  a('Evelyn Marcu', 'Actriță', '35de11_5c59cfb00ee3401da423474ef1b252b4~mv2.jpg', 600, 800, 'evelyn-marcu'),
  a('Ștefan Liță', 'Actor', '35de11_5b5b41bdd142403f9251ac33506a439e~mv2.jpg', 600, 800, 'stefan-lita'),
  a('Georgiana Vrațiu', 'Actriță', '35de11_11048fbd388d4faea54a8905073df860~mv2.jpg', 600, 800, 'georgiana-vratiu'),
  a('Robert Poiană', 'Actor', '35de11_774f2ef7c3a54e8f93e0ae843506ba6b~mv2.jpg', 600, 800, 'robert-poiana'),
  a('Șerban Chițu', 'Actor, compoziție muzicală', '5bdd2d_9a66747a897a441a8bcb42fe66bf57ed~mv2.png', 2093, 2264, 'serban-chitu'),
  a('Mădălina Borș', 'Actriță', '35de11_884c5bcabf0a4223b63309bba96f4917~mv2.jpg', 600, 800, 'madalina-bors'),
  a('Delia Hriscu-Badea', 'Actriță', '5bdd2d_7a32aa8262b342779f52e407d26643ce~mv2.jpeg', 719, 838, 'delia-hriscu-badea'),
  a('Vlad Ianuș', 'Actor, regie', '5bdd2d_251afb3d02a04c3599b890d0440feca8~mv2.jpg', 3164, 3164, 'vlad-ianus'),
  a('Rusanda Radvan', 'Actriță', '5bdd2d_251c583d0ce642a2aba06b18fd98083e~mv2.jpeg', 1200, 1600, 'rusanda-radvan'),
  a('Bogdan Cantauz', 'Actor', '5bdd2d_4746eb74ba294899a4eef04ce688e28b~mv2.jpeg', 1365, 1365, 'bogdan-cantauz'),
  a('Flavius-Ștefan Grușcă', 'Actor', '5bdd2d_29f4a031d1c944dda48903459c3094bb~mv2.jpeg', 1159, 1435, 'flavius-stefan-grusca'),
]
export const DIRECTORS: Person[] = [
  c('Antonella Cornici', 'Regizor', '5bdd2d_0aad9476415145e89fc07e3567b415b2~mv2.jpeg', 846, 1106),
  c('Ioana Macarie', 'Coregraf, regizor', '5bdd2d_0d06cee1a9034a6a98ecd23ff558c751~mv2.jpeg', 720, 480),
  c('Cristi Avram', 'Regizor', '5bdd2d_f7b7b2b5eef14790bdcf22971ab30386~mv2.jpeg', 1077, 1179),
  c('Georgi Kljain', 'Regizor', '5bdd2d_e14c3ec2994341378f3df0b4ee2c0cf2~mv2.jpeg', 853, 1280),
  c('Miruna Lorena Hriscu', 'Regizor', '5bdd2d_fa01963191814e1c8c9a64cdbaf591de~mv2.jpeg', 897, 1345),
  c('Florin Antoniu', 'Regizor', '5bdd2d_c96d97965e3246f4b47e35f8fbb7c9e0~mv2.png', 695, 671),
  c('Robert Vlad', 'Regizor', '5bdd2d_9fcb30abf1d042df80662300de0370d5~mv2.jpeg', 1066, 1600),
]
export const COLLABORATORS: Person[] = [
  c('Alina Dincă-Pușcașu', 'Scenograf'),
  c('Ana-Maria Udeanu', 'Scenograf', '5bdd2d_465c3c4ec6f8487f9e4775d03d385154~mv2.jpeg', 1508, 1348),
  c('Raluca Alexandru', 'Scenograf', '5bdd2d_19c705a4370d4b6f85d90e08dab908e0~mv2.jpeg', 1080, 1920),
  c('Victoria Bucun', 'Coregraf', '5bdd2d_306fae31a1164977be04c0540031b310~mv2.jpeg', 480, 720),
  c('Cristina Huțu (Creative Fortitude)', 'Fotograf, video design', '5bdd2d_d4f407212f3943929a9eba2b32ac74e6~mv2.png', 717, 616),
  c('Ter Films: Andrei Trifan și Cristina Maria Stan', 'Foto, video', '5bdd2d_12735650b32c455e87ac513606f3acec~mv2.jpg', 2048, 1264),
  c('Lucian Moga', 'Lighting design', '5bdd2d_8931909245464cf08abd2fe4dcecc5b6~mv2.jpeg', 768, 1024),
]
export const STAFF: [string, [string, string][]][] = [
  ['Administrativ', [
    ['Drăgan Daniela', 'Contabil-șef'],
    ['Dragne Carmen Daniela', 'Resurse umane, referent contabilitate'],
    ['Mizdrescu Lucian-Florian', 'Inspector de specialitate, administrator'],
    ['Giurgiuveanu Cristina-Corina', 'Secretar-dactilograf'],
    ['Birkle Mihaela', 'Magaziner'],
    ['Tăiatu Ilarie', 'PSI'],
    ['Căciulan Vasile', 'Paznic'],
    ['Bălăceanu Stelian', 'Paznic'],
    ['Nastasă Alexandra', 'Referent'],
    ['Finat Laurenția Sorina', 'Consilier juridic'],
  ]],
  ['Tehnic de scenă', [
    ['Matei Corvin-Marian', 'Regizor scenă'],
    ['Matei Nicoleta Rossana', 'Maestru sunet'],
    ['Zaharia Gigel', 'Electrician'],
    ['Rizan Valentin', 'M.M. decor'],
    ['Albu Amelia', 'Costumier'],
  ]],
  ['Producție', [
    ['Comăneci Laura', 'Inspector de specialitate'],
    ['Jugaru Maria', 'Croitor'],
    ['Călinescu Adriana-Rocsanda', 'Tapițer'],
    ['Catană Doina', 'Tâmplar'],
  ]],
]
