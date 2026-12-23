/** Documents kept on minden-s.ro/torvenyek/, with the date of the version where the document states one. */
const base = 'https://minden-s.ro/torvenyek/'
type Doc = { file: string; type: string; lang?: 'hu'; ro: [string, string]; hu: [string, string] }

export const acts: Doc[] = [
  { file: 'Acord_AETR.pdf', type: 'PDF', ro: ['Acordul european AETR din 1 iulie 1970', 'activitatea echipajelor în transporturile rutiere internaționale; forma din 4 martie 2008'], hu: ['AETR európai megállapodás, 1970. július 1.', 'a nemzetközi közúti fuvarozást végző személyzet munkája; 2008. március 4-⁠i változat, román nyelven'] },
  { file: 'EU_AETR.pdf', type: 'PDF', ro: ['Regulamentul (CE) nr. 561/2006', 'legislația socială în transporturile rutiere; textul din 15 martie 2006'], hu: ['561/2006/EK rendelet', 'a közúti szállítás szociális jogszabályai; 2006. március 15-⁠i szöveg, román nyelven'] },
  { file: 'CMR.pdf', type: 'PDF', ro: ['Convenția CMR din 19 mai 1956', 'contractul de transport internațional de mărfuri pe șosele; forma din 3 iulie 2006'], hu: ['CMR-egyezmény, 1956. május 19.', 'a nemzetközi közúti árufuvarozási szerződés; 2006. július 3-⁠i változat, román nyelven'] },
  { file: 'ordonanta2din2001.pdf', type: 'PDF', ro: ['Ordonanța nr. 2 din 12 iulie 2001', 'regimul juridic al contravențiilor; forma din 17 septembrie 2008'], hu: ['2/2001-es kormányrendelet, 2001. július 12.', 'a szabálysértések jogi szabályozása; 2008. szeptember 17-⁠i változat, román nyelven'] },
  { file: 'RNTR2.pdf', type: 'PDF, 8,6 MB', ro: ['Reglementările RNTR 2 din 11 februarie 2003', 'omologarea de tip și cartea de identitate a vehiculelor; forma din 2 august 2007'], hu: ['RNTR 2 előírások, 2003. február 11.', 'a járművek típusjóváhagyása és törzskönyve; 2007. augusztus 2-⁠i változat, román nyelven'] },
  { file: '2009_ADR_szakmapol_m__rc.pdf', type: 'PDF, 6 MB', lang: 'hu', ro: ['Acordul european ADR, anexele A și B', 'transportul rutier internațional al mărfurilor periculoase; ediția 2009, în limba maghiară'], hu: ['ADR európai megállapodás, „A” és „B” melléklet', 'veszélyes áruk nemzetközi közúti szállítása; 2009-es kiadás, magyar nyelven'] },
]
export const forms: Doc[] = [
  { file: 'Formular_Acordul_AETR_sablon.pdf', type: 'PDF', ro: ['Certificat de desfășurare a activității', 'formular pentru Regulamentul 561/2006 și AETR, în română și engleză'], hu: ['Tevékenységigazolás', 'űrlap az 561/2006 rendelethez és az AETR-hez, román és angol nyelven'] },
  { file: 'Regulament%20561.ppt', type: 'PowerPoint', ro: ['Regulamentul 561/2006, prezentare', 'timpii de conducere și de odihnă'], hu: ['561/2006 rendelet, bemutató', 'vezetési és pihenőidők, román nyelven'] },
  { file: 'manual_tahograf_digital.pdf', type: 'PDF', ro: ['Manual pentru tahograful digital', 'hârtia, cardurile și butoanele modelelor Actia, Siemens VDO și Stoneridge'], hu: ['Digitális tachográf kézikönyv', 'papír, kártyák és gombok az Actia, Siemens VDO és Stoneridge modelleken, román nyelven'] },
  { file: 'Instructiuni_scrise_Romana.pdf', type: 'PDF', ro: ['Instrucțiuni scrise ADR', 'măsuri în caz de accident sau urgență'], hu: ['ADR írásbeli utasítások', 'teendők baleset vagy vészhelyzet esetén, román nyelven'] },
]
export const docUrl = (d: Doc) => base + d.file
