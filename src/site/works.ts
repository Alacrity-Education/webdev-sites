/**
 * The list on https://infraplan.ro/portofoliu.html, in its order and with its numbering.
 * Diacritics were added, capitals, quotation marks and abbreviations were made even; no entry was left out.
 */
export type Work = { what: string; where?: string; who?: string }
export type Group = { id: string; title: string; works: Work[] }

const w = (what: string, where?: string, who?: string): Work => ({ what, where, who })
const use = 'Instalație de utilizare gaze naturale'
const low = 'gaze naturale presiune redusă'
const petromTm = 'SNP Petrom, Suc. Petrom Timișoara'
const petromVd = 'SNP Petrom, Suc. Petrom Videle'
const petromMo = 'SNP Petrom, Suc. Petrom Moinești'
const eon = 'E.ON Gaz România S.A.'
const dgBuc = 'Distrigaz Sud S.A. București'
const dgBz = 'Distrigaz Sud, Suc. Buzău'
const resita = 'Primăria Mun. Reșița, jud. Caraș-Severin'
const romgaz = 'S.N.G.N. Romgaz S.A., Sucursala de Înmagazinare Ploiești'
const transgaz = 'S.N.T.G.N. Transgaz S.A. Mediaș'
const dentas = 'Dentaș România S.R.L.'

export const groups: Group[] = [
  {
    id: 'executie',
    title: 'Execuție',
    works: [
      w('Alimentare gaze naturale (rețea gaze naturale, branșamente și instalații de utilizare), cartier rezidențial „Casa din Vis 1” și „Casa din Vis 2”', 'Tărtășești, jud. Dâmbovița', "Romedil '95 Construct S.A."),
      w(`${use}, ansamblu de blocuri`, 'șos. Pipera-Tunari nr. 200 A, Voluntari', 'Plus Development S.R.L.'),
      w(`${use}, ansamblu de blocuri`, 'Calea Șerban Vodă nr. 213-217, sector 4, București', 'RO-IS Construct Development 2006 S.R.L.'),
      w(`${use}, ansamblul rezidențial „Miorița”`, 'șoseaua Combinatului nr. 12, Făgăraș, jud. Brașov', 'Contranscom Benta S.A.'),
      w(`${use}, fabrica de cartonaje Dentaș România`, 'Tărtășești, jud. Dâmbovița', dentas),
      w(`${use}, restaurantul „Caru’ cu bere”`, 'str. Stavropoleos nr. 3-5, sector 3, București', 'Trotter Management S.R.L.'),
      w(`${use} la seră`, 'bd. Biruinței nr. 99, Pantelimon, jud. Ilfov', 'Romstal Imex S.R.L.'),
      w(`${use}, centru comercial`, 'șos. București-Ploiești nr. 42-44, sector 1, București', 'Bricostore România S.A.'),
      w(`${use}, clădire de birouri`, 'str. Rosetti Maria nr. 6, sector 2, București', 'Rosetti Tower Invest S.R.L.'),
      w(`${use}, platformă industrială`, 'str. Uzinei nr. 1, Mârșa-Avrig, jud. Sibiu', 'Grande Meccanica Est S.R.L.'),
      w(`${use}, platformă industrială`, 'str. Ștefan cel Mare nr. 193, Sibiu, jud. Sibiu', 'Hidrosib S.A.'),
      w(`${use}, restaurantul „Heritage”`, 'str. Polonă nr. 19, sector 1, București', 'Heritage Restaurant S.A.'),
      w('Instalații de utilizare gaze naturale, școli generale și grădinițe', 'sector 3, București'),
      w(`${use} la Federația Comunităților Evreiești din România`, 'str. Dimitrie Bolintineanu nr. 5, sc. B, et. 1, sector 3, București', 'Asociația de proprietari'),
      w(`${use}, imobil`, 'bd. Lacul Tei nr. 29, sector 2, București', 'Med Consult Invest S.R.L.'),
      w(`${use}, imobil`, 'str. Paris nr. 24, sector 1, București', 'Energy Holding S.R.L.'),
      w(`${use}, imobil`, 'str. Blănari nr. 23, sector 3, București', 'Partidul Noua Generație'),
      w(`${use}, imobil`, 'str. Modrogan nr. 3, sector 1, București', 'Partidul Democrat, Colegiul Director'),
      w('Extindere rețea gaze naturale, fabrica de cartonaje Dentaș România', 'Tărtășești, jud. Dâmbovița', dentas),
      w(`Înlocuire conductă și branșamente ${low}`, 'str. Gării, Cimitirului, Vânătorilor, Morii, ansamblu bloc 637 și ansamblu bloc 537, Cristești, jud. Mureș'),
      w(`Înlocuire rețea ${low}`, 'str. Vasile Goldiș, Lugoj, jud. Timiș'),
      w(`Extindere rețea ${low}`, 'str. P. Cerna, bl. 1 și bl. 2, Lugoj, jud. Timiș'),
      w(`Extindere rețea ${low}`, 'str. I.D. Suciu, Lugoj, jud. Timiș'),
      w(`Înlocuire conductă și branșamente ${low}`, 'str. Valea Domanului, Reșița, jud. Caraș-Severin'),
      w(`Înlocuire conductă și branșamente ${low}`, 'str. Paul Iorgovici nr. 9-13, Reșița, jud. Caraș-Severin'),
      w(`Înlocuire conductă și branșamente ${low}`, 'bd. Muncii, Reșița, jud. Caraș-Severin'),
    ],
  },
  {
    id: 'proiectare',
    title: 'Proiectare',
    works: [
      w('Înființare distribuție gaze naturale', 'comuna Oboga, jud. Olt', 'Primăria Com. Oboga'),
      w('Înființare distribuție gaze naturale', 'comuna Băldovinești, jud. Olt', 'Primăria Com. Băldovinești'),
      w('Înființare distribuție gaze naturale', 'comuna Semlac, jud. Arad', petromTm),
      w('Înființare distribuție gaze naturale', 'comuna Șeitin, jud. Arad', petromTm),
      w('Înființare distribuție gaze naturale (S.F. + P.T. + C.S. + D.D.E.)', 'Periș, jud. Ilfov', 'Primăria Com. Periș'),
      w('Înființare distribuție gaze naturale (S.F. + P.T. + C.S. + D.D.E.)', 'Caracal, jud. Olt', 'Distrigaz Sud S.A. Craiova'),
      w('Înființare distribuție gaze naturale (S.F. + P.T. + C.S. + D.D.E.)', 'comuna Tărtășești, jud. Dâmbovița', petromVd),
      w('Alimentarea cu gaze naturale a consumatorilor interni, Schela Videle', 'jud. Teleorman', petromVd),
      w('Înființare distribuție gaze naturale (S.F.)', 'comuna Munteni, jud. Galați', petromMo),
      w('Alimentarea cu gaze a consumatorilor interni', undefined, petromMo),
      w('Colector 4", Parc 4 Satchinez - Dezbenzinare Călacea', undefined, petromTm),
      w('Colector 6", transport gaze medie presiune, Dezbenzinare Călacea Compresoare', undefined, petromTm),
      w('Înființare distribuție gaze naturale (S.F.)', 'comuna Lovrin, jud. Timiș', petromTm),
      w('Înființare distribuție gaze naturale (S.F.)', 'comunele Tomnatic și Gottlob, jud. Timiș', petromTm),
      w('Modernizare S.R.M.P. Bolintin', undefined, petromVd),
      w('Colectoare transport gaze naturale presiune înaltă', 'Moinești', petromMo),
      w('Stație de reglare-măsurare, zona industrială Valea Țerovei', 'Reșița', eon),
      w('Racord și stație de reglare-măsurare, zona industrială km 7', 'Reșița, jud. Caraș-Severin', eon),
      w('Deviere conductă Dn 200 SRM 1 - SRM 2', 'zona Calea Șagului, Timișoara', petromTm),
      w('Racord presiune înaltă și SRMP, CET II Craiova', 'Craiova', 'Complexul Energetic Craiova S.A.'),
      w('Înlocuire și sistematizare conductă și branșamente gaze naturale medie presiune, între Apcarom S.A., Agricover S.A. (siloz) și Avicola S.A.', 'Buzău, jud. Buzău', dgBz),
      w('Înlocuire și sistematizare conductă și branșamente gaze naturale redusă presiune', 'str. Sculpturii, aleea Sculpturii, str. Parâng, aleea Parâng, fdt. Virtuții, str. Plevnei, Buzău, jud. Buzău', dgBz),
      w(`Înlocuire conducte și branșamente ${low}`, 'Oțelu Roșu și Caransebeș, jud. Caraș-Severin', eon),
      w(`Înlocuire conducte și branșamente ${low}`, 'Șeica Mare, Calvaser, Cisnădie, Colonia Maria, Avrig, jud. Sibiu', eon),
      w(`Înlocuire și extindere conductă ${low}`, 'Fântânele, jud. Arad', eon),
      w(`Extindere conductă ${low}`, 'Horia, comuna Vladimirescu, jud. Arad', eon),
      w(`Înlocuire conducte și branșamente ${low}`, 'Bala, Crăiești, Fântânele, Gănești, Grebeniș, Sovata, Ungheni, Zau de Câmpie, Cristești, Herghelia, jud. Mureș', eon),
      w('Înlocuire conductă și branșamente gaze naturale', 'șos. Alexandriei (între str. Izvor și Pod Ciorogârla), str. Izvor, str. Dumbravei și str. Salciei (aleea Alexandriei)', dgBuc),
      w('Înlocuire conductă și branșamente gaze naturale, ansamblu de străzi', 'alee bloc Pavlov, Ion Mihalache, Calea Griviței', dgBuc),
      w('Înlocuire conductă și branșamente gaze naturale, ansamblu de străzi', 'șos. Colentina, șos. Electronicii, str. Ipsilanti Voievod, str. Litovoi Voievod', dgBuc),
      w('Înlocuire conductă și branșamente gaze naturale, ansamblu de străzi', 'str. Fabrica de Gheață, str. Maior Băcilă, str. Peisajului, șos. Fundeni, str. Gherghiței', dgBuc),
      w('Întregire și înlocuire conductă gaze naturale', 'str. Ilioara și str. Malva', dgBuc),
      w('Extindere conductă și branșamente gaze naturale presiune medie', 'zona Ciric - Aroneanu, Iași, jud. Iași', eon),
      w(`Înlocuire conducte și branșamente ${low}`, 'Botoșani, jud. Botoșani', eon),
      w(`Înlocuire conductă și branșamente ${low}`, 'Satu Mare, jud. Satu Mare', eon),
      w('Înlocuire conductă presiune medie', 'Iecea Mare - Beregsău - Jimbolia, jud. Timiș', petromTm),
      w('Stație de reglare-măsurare, zona industrială Valea Țerovei', 'Reșița', resita),
      w('Racord și stație de reglare-măsurare, zona industrială km 7', 'Reșița, jud. Caraș-Severin', resita),
      w('Alimentare cu gaze naturale, Spitalul Județean de Urgență Reșița', 'Calea Caransebeșului, DN 58, Reșița, jud. Caraș-Severin', resita),
      w('Înființare sistem de distribuție gaze naturale', 'Livezi, Orășa, Bălăneasa, Prăjoaia, Scăriga și Poiana, com. Livezi, jud. Bacău', eon),
      w('Înființare sistem de distribuție gaze naturale', 'Moșnița Nouă, Moșnița Veche, Urseni și Albina, com. Moșnița Nouă, jud. Timiș, CO Timișoara', eon),
      w('Înlocuire conductă gaze naturale presiune medie SRM Predare - SRM Sector', 'Bocșa, jud. Caraș-Severin', eon),
      w('Deviere rețea gaze naturale presiune medie și subtraversări cu rețele de gaze naturale presiune medie și presiune redusă', 'bd. Dorobanților, Brăila'),
      w('Subtraversări cu rețele de gaze naturale', 'șoseaua Colentina, București'),
      w('Deviere și protejare rețele gaze naturale presiune medie și presiune redusă', 'DN 5 București - Adunații Copăceni, km 7+573 m - 19+115 m'),
      w('Subtraversări cu rețele de gaze naturale la intersecția străzii Doamna Ghica cu șos. Colentina (zona pasajului rutier suprateran)', 'București'),
      w('Subtraversări cu rețea de gaze naturale', 'șoseaua Ștefan cel Mare, București'),
    ],
  },
  {
    id: 'apa-si-canal',
    title: 'Apă și canal',
    works: [
      w('Alimentarea cu apă a localităților Popești, Corușu și Săliștea Nouă', 'comuna Baciu, jud. Cluj', 'Consiliul Local al Comunei Baciu'),
      w('Construire rețele de canalizare a apelor uzate menajere și stație de epurare', 'comuna Semlac, jud. Arad', 'Consiliul Local al Comunei Semlac'),
      w('Sistem de canalizare menajeră', 'comuna Șeitin, jud. Arad', 'Consiliul Local al Comunei Șeitin'),
    ],
  },
  {
    id: 'altele',
    title: 'Altele',
    works: [
      w('Reparație capitală separator de impurități solide orizontal, S.C. Bălăceanca', undefined, romgaz),
      w('Modernizare sistem evacuare gaze la coș, SEC Butimanu', undefined, romgaz),
      w('Protecția, prin tub de protecție, a conductei de gaze Ø 700 mm Inel București, pe o lungime de 5,5 m; conductă proprietate a Transgaz, Exploatare Teritorială București', 'drum acces tarlaua 57, Chiajna', transgaz),
      w('Zonă carosabilă pentru acces autovehicule și protecție conductă magistrală de gaze (pe terenul halei E), ansamblul rezidențial „Polo Occidentale”', 'Dragomirești-Deal, com. Dragomirești-Vale, jud. Ilfov', transgaz),
      w('Protejare conducte de transport gaze naturale Dn 400 mm și Dn 500 mm', 'Dragomirești, jud. Ilfov', transgaz),
      w('Modificarea traseului rețelei de distribuție a gazelor naturale, varianta ocolitoare Carei', 'DN 19 km 100, Carei, jud. Satu Mare', 'Compania Națională de Autostrăzi și Drumuri Naționale din România'),
      w('Protecția, prin tub de protecție, a conductei de gaze Di 700 mm Inel București, pe o lungime de 6,0 m; conductă proprietate a Transgaz, Exploatare Teritorială București', 'strada Polonă, Otopeni', transgaz),
    ],
  },
]
export const total = groups.reduce((n, g) => n + g.works.length, 0)
