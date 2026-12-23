import type { LangId, PageKey } from '@/site/addresses'

/**
 * The company's own texts in its three languages (despre-noi.php, servicii.php, contact.php and their
 * English and German versions), read on 23 December 2026.
 */
export const LANGS: LangId[] = ['ro', 'en', 'de']
export type Lang = LangId
export type PageId = PageKey
export type Vehicle = 'panel' | 'tarp' | 'van'

type Texts = {
  langName: string
  menu: Record<PageId, string>
  ui: {
    skip: string; nav: string; footNav: string; open: string; close: string; external: string; lang: string; homeOf: string
    call: string; write: string; or: string; mobile: string; fax: string; email: string; address: string; map: string; gap: string; notice: string
    notFound: string; notFoundText: string
  }
  mail: { subject: string; body: string }
  address: string[]
  home: { title: string; description: string; h1: string; lead: string; valuesTitle: string; values: string; aboutLink: string; servicesLink: string }
  fleet: { title: string; intro: string; pallets: string; load: string; list: { id: Vehicle; name: string; pallets: string; kg: string }[]; gap: string }
  partial: { title: string; short: string; text: string }
  full: { title: string; short: string; text: string }
  services: { title: string; description: string; lead: string; insuredTitle: string; insured: string; partnersTitle: string; partners: string }
  about: { title: string; description: string; lead: string; paras: string[]; teamTitle: string; team: string[]; factsTitle: string; facts: [string, string][] }
  contact: { title: string; description: string; lead: string; gapHours: string; gapLegal: string }
  offer: { title: string; text: string }
}

export const T: Record<Lang, Texts> = {
  ro: {
    langName: 'Română',
    menu: { home: 'Acasă', about: 'Despre noi', services: 'Servicii', contact: 'Contact' },
    ui: {
      skip: 'Direct la conținut', nav: 'Meniu principal', footNav: 'Meniul din subsol', open: 'Meniu', close: 'Închide', external: 'pe alt site', lang: 'Limba', homeOf: 'MG TRANS, prima pagină',
      call: 'Sunați la', write: 'Scrieți un e-mail', or: 'sau', mobile: 'Mobil', fax: 'Fax', email: 'E-mail', address: 'Adresă', map: 'Căutați adresa pe hartă', gap: 'De completat de firmă:',
      notice: 'Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:',
      notFound: 'Pagina nu există', notFoundText: 'Adresa este greșită sau pagina a fost mutată.',
    },
    mail: { subject: 'Cerere de ofertă', body: 'Locul de încărcare:\nDestinația:\nNumărul de paleți:\nGreutatea (kg):\nData încărcării:\nTelefon:\n' },
    address: ['Str. Livezii nr.\u00a048', 'Municipiul Sibiu', 'Județul Sibiu, România'],
    home: {
      title: 'MG TRANS Sibiu: transport expres de marfă în România și Europa',
      description: 'Transport expres și exclusiv de marfă cu microbuze de 3,5\u00a0tone, din Sibiu în România și în toată Europa. Telefon 0741 514 141.',
      h1: 'Noi păstrăm marfa în mișcare',
      lead: 'Transport expres sau exclusiv, național și internațional, cu microbuze de 3,5\u00a0tone. Cu sediul în Sibiu, pe piață din anul\u00a02006.',
      valuesTitle: 'Promptitudine, rapiditate, siguranță',
      values: 'Formăm o echipă dinamică, capabilă să răspundă prompt oricăror exigențe din partea beneficiarilor.',
      aboutLink: 'Despre noi',
      servicesLink: 'Toate serviciile',
    },
    fleet: {
      title: 'Flotă',
      intro: 'Sunați înainte, ca să aflați ce vehicul este liber și ce încape în el.',
      pallets: 'europaleți', load: 'capacitate de încărcare',
      list: [
        { id: 'panel', name: 'Microbuz', pallets: '6–7', kg: '1.350 kg' },
        { id: 'tarp', name: 'Microbuz cu prelată', pallets: '8', kg: '1.350 kg' },
        { id: 'van', name: 'Dubă', pallets: '2', kg: '700 kg' },
      ],
      gap: 'fotografii ale vehiculelor și dimensiunile interioare ale spațiului de marfă.',
    },
    partial: {
      title: 'Încărcări parțiale',
      short: 'Marfa dumneavoastră ocupă doar o parte din mașină, indiferent de volum sau de greutate.',
      text: 'Organizăm încărcări parțiale pentru mărfuri, indiferent de volumul sau greutatea acestora. Datorită frecvențelor mari ale curselor, suntem capabili să asigurăm un timp redus de tranzit, astfel încât marfa dumneavoastră să ajungă la timp la destinație.',
    },
    full: {
      title: 'Încărcări complete',
      short: 'Mărfuri generale din România către alte țări din Europa și din Europa către România.',
      text: 'Organizăm încărcări complete pentru mărfuri generale din România către alte țări din Europa și din Europa către România. Experiența și dedicația echipei noastre vă asigură de faptul că marfa dumneavoastră ajunge la destinație la timp și în condiții de siguranță.',
    },
    services: {
      title: 'Servicii', description: 'Flota MG TRANS: microbuze pentru 6–8 europaleți și 1.350 kg, dube pentru 2 europaleți și 700 kg. Încărcări parțiale și complete în toată Europa.',
      lead: 'Încărcări parțiale și complete, cu microbuze de 3,5\u00a0tone, în România și în toată Europa.',
      insuredTitle: 'Marfă asigurată', insured: 'Marfa dumneavoastră este asigurată pe întreg parcursul transportului. Cereți condițiile asigurării odată cu oferta.',
      partnersTitle: 'Parteneri în Europa', partners: 'Avem o rețea extinsă de parteneri pe plan european, astfel încât putem organiza transportul mărfii dumneavoastră în condiții optime.',
    },
    about: {
      title: 'Despre noi', description: 'MG TRANS face transporturi expres sau exclusive, internaționale și naționale, din anul\u00a02006, cu microbuze de 3,5\u00a0tone.',
      lead: 'MG TRANS oferă servicii în domeniul transporturilor expres sau exclusive, internaționale și naționale, cu cel mai redus timp de tranzit.',
      paras: [
        'Suntem prezenți pe piața transporturilor încă din anul\u00a02006.',
        'În acest moment, suntem capabili să realizăm transporturi în toată Europa, în cel mai scurt timp. Punem la dispoziție microbuze de 3,5\u00a0tone pentru încărcări complete și parțiale.',
        'Soluțiile oferite de compania noastră sunt puse în concordanță cu cerințele clienților și respectă normele internaționale din domeniu.',
      ],
      teamTitle: 'Echipa',
      team: [
        'Fiind o companie de servicii, personalul angajat este cheia succesului și de aceea monitorizăm permanent calificarea și profesionalismul acestuia.',
        'Formăm o echipă dinamică, capabilă să răspundă prompt oricăror exigențe din partea beneficiarilor.',
      ],
      factsTitle: 'Pe scurt',
      facts: [['2006', 'anul din care suntem pe piață'], ['3,5\u00a0t', 'microbuze pentru încărcări complete și parțiale'], ['Europa', 'transporturi naționale și internaționale']],
    },
    contact: {
      title: 'Contact', description: 'MG TRANS, Str. Livezii nr.\u00a048, Sibiu. Mobil 0741 514 141 și 0788 610 571, e-mail office@mgtrans.ro.',
      lead: 'Pentru o ofertă sau un transport expres, cel mai simplu este să sunați.',
      gapHours: 'programul în care răspundeți la telefon.', gapLegal: 'codul fiscal și numărul de la Registrul Comerțului.',
    },
    offer: { title: 'Cereți o ofertă', text: 'Spuneți-\u2060ne de unde încărcăm, unde livrăm, câți paleți sunt și cât cântăresc.' },
  },
  en: {
    langName: 'English',
    menu: { home: 'Home', about: 'About us', services: 'Services', contact: 'Contact' },
    ui: {
      skip: 'Skip to content', nav: 'Main menu', footNav: 'Footer menu', open: 'Menu', close: 'Close', external: 'on another site', lang: 'Language', homeOf: 'MG TRANS, home page',
      call: 'Call', write: 'Send an e-mail', or: 'or', mobile: 'Mobile', fax: 'Fax', email: 'E-mail', address: 'Address', map: 'Search for the address on a map', gap: 'To be added by the company:',
      notice: 'Redesign proposal by Alacrity. Unofficial site; official site:',
      notFound: 'Page not found', notFoundText: 'The address is wrong or the page has moved.',
    },
    mail: { subject: 'Request for a quote', body: 'Place of loading:\nDestination:\nNumber of pallets:\nWeight (kg):\nLoading date:\nPhone:\n' },
    address: ['Str. Livezii nr.\u00a048', 'Sibiu', 'Sibiu County, Romania'],
    home: {
      title: 'MG TRANS Sibiu: express freight in Romania and Europe',
      description: 'Express and exclusive freight transport with 3.5-\u2060tonne minibuses, from Sibiu across Romania and Europe. Phone +40 741 514 141.',
      h1: 'We keep your goods moving',
      lead: 'Express or exclusive transport, national and international, with 3.5-\u2060tonne minibuses. Based in Sibiu, Romania, on the market since 2006.',
      valuesTitle: 'Promptness, speed, safety',
      values: 'We form a dynamic team, able to respond promptly to any requirement of our customers.',
      aboutLink: 'About us',
      servicesLink: 'All services',
    },
    fleet: {
      title: 'Our fleet',
      intro: 'Please call first to find out which vehicle is free and what fits in it.',
      pallets: 'Euro pallets', load: 'load capacity',
      list: [
        { id: 'panel', name: 'Minibus', pallets: '6–7', kg: '1,350 kg' },
        { id: 'tarp', name: 'Platform minibus with tarpaulin', pallets: '8', kg: '1,350 kg' },
        { id: 'van', name: 'Van', pallets: '2', kg: '700 kg' },
      ],
      gap: 'photos of the vehicles and the inside dimensions of the cargo space.',
    },
    partial: {
      title: 'Partial loads',
      short: 'Your goods take up only part of the vehicle, whatever their volume or weight.',
      text: 'We organise partial loads for goods of any volume or weight. Because our vehicles run frequently, we are able to provide a reduced transit time, so that your goods reach their destination on time.',
    },
    full: {
      title: 'Full loads',
      short: 'General goods from Romania to other countries in Europe and from Europe to Romania.',
      text: 'We organise full loads of general goods from Romania to other countries in Europe and from Europe to Romania. The experience and dedication of our team ensure that your goods reach their destination safely and on time.',
    },
    services: {
      title: 'Services', description: 'The MG TRANS fleet: minibuses for 6–8 Euro pallets and 1,350 kg, vans for 2 Euro pallets and 700 kg. Partial and full loads throughout Europe.',
      lead: 'Partial and full loads with 3.5-\u2060tonne minibuses, in Romania and throughout Europe.',
      insuredTitle: 'Insured freight', insured: 'Your freight is insured throughout the transport. Ask for the insurance terms together with your quote.',
      partnersTitle: 'Partners in Europe', partners: 'We have an extensive network of partners at European level, so that we can arrange the transport of your goods in optimal conditions.',
    },
    about: {
      title: 'About us', description: 'MG TRANS has provided express and exclusive transport, international and national, since 2006, with 3.5-\u2060tonne minibuses.',
      lead: 'MG TRANS offers express or exclusive transport, international and national, with the lowest transit time.',
      paras: [
        'We have been on the transport market since 2006.',
        'At present we are able to carry out transports throughout Europe within the shortest time. We provide 3.5-\u2060tonne minibuses for full and partial loads.',
        'The solutions offered by our company are made in accordance with customer requirements and comply with international standards in the field.',
      ],
      teamTitle: 'Our team',
      team: [
        'As we are a service company, our staff are the key to success, and therefore we constantly monitor their qualifications and professionalism.',
        'We form a dynamic team, able to respond promptly to any requirement of our customers.',
      ],
      factsTitle: 'In brief',
      facts: [['2006', 'the year we entered the market'], ['3.5\u00a0t', 'minibuses for full and partial loads'], ['Europe', 'national and international transport']],
    },
    contact: {
      title: 'Contact', description: 'MG TRANS, Str. Livezii nr.\u00a048, Sibiu, Romania. Mobile +40 741 514 141 and +40 788 610 571, e-mail office@mgtrans.ro.',
      lead: 'For a quote or an express transport, the easiest way is to call.',
      gapHours: 'the hours when you answer the phone.', gapLegal: 'the tax code and trade register number.',
    },
    offer: { title: 'Ask for a quote', text: 'Tell us where we load, where we deliver, how many pallets there are and what they weigh.' },
  },
  de: {
    langName: 'Deutsch',
    menu: { home: 'Startseite', about: 'Über uns', services: 'Leistungen', contact: 'Kontakt' },
    ui: {
      skip: 'Direkt zum Inhalt', nav: 'Hauptmenü', footNav: 'Menü in der Fußzeile', open: 'Menü', close: 'Schließen', external: 'auf einer anderen Website', lang: 'Sprache', homeOf: 'MG TRANS, Startseite',
      call: 'Anrufen:', write: 'E-Mail schreiben', or: 'oder', mobile: 'Handy', fax: 'Fax', email: 'E-Mail', address: 'Anschrift', map: 'Anschrift auf der Karte suchen', gap: 'Von der Firma zu ergänzen:',
      notice: 'Redesign-Vorschlag von Alacrity. Inoffizielle Website; offizielle Website:',
      notFound: 'Seite nicht gefunden', notFoundText: 'Die Adresse ist falsch oder die Seite wurde verschoben.',
    },
    mail: { subject: 'Angebotsanfrage', body: 'Ladeort:\nZielort:\nAnzahl der Paletten:\nGewicht (kg):\nLadetermin:\nTelefon:\n' },
    address: ['Str. Livezii nr.\u00a048', 'Sibiu (Hermannstadt)', 'Kreis Sibiu, Rumänien'],
    home: {
      title: 'MG TRANS Sibiu: Expresstransporte in Rumänien und Europa',
      description: 'Express- und Exklusivtransporte mit Kleinbussen von 3,5\u00a0Tonnen, von Sibiu durch Rumänien und ganz Europa. Telefon +40 741 514 141.',
      h1: 'Wir halten Ihre Ware in Bewegung',
      lead: 'Express- oder Exklusivtransporte, national und international, mit Kleinbussen von 3,5\u00a0Tonnen. Aus Sibiu in Rumänien, seit 2006.',
      valuesTitle: 'Unverzüglichkeit, Schnelligkeit, Sicherheit',
      values: 'Wir bilden ein dynamisches Team, das in der Lage ist, schnell auf alle Anforderungen der Auftraggeber zu reagieren.',
      aboutLink: 'Über uns',
      servicesLink: 'Alle Leistungen',
    },
    fleet: {
      title: 'Fahrzeugpark',
      intro: 'Bitte rufen Sie vorher an: Wir sagen Ihnen, welches Fahrzeug frei ist und was hineinpasst.',
      pallets: 'Europaletten', load: 'Ladefähigkeit',
      list: [
        { id: 'panel', name: 'Kleinbus', pallets: '6–7', kg: '1.350 kg' },
        { id: 'tarp', name: 'Kleinbus mit Pritsche und Plane', pallets: '8', kg: '1.350 kg' },
        { id: 'van', name: 'Van', pallets: '2', kg: '700 kg' },
      ],
      gap: 'Fotos der Fahrzeuge und die Innenmaße des Laderaums.',
    },
    partial: {
      title: 'Teilladungen',
      short: 'Ihre Ware belegt nur einen Teil des Fahrzeugs, unabhängig von Gewicht oder Volumen.',
      text: 'Wir organisieren Teilladungen für Güter, unabhängig von deren Gewicht oder Volumen. Aufgrund der hohen Frequenz der Fahrten sind wir in der Lage, eine reduzierte Transitzeit zu gewährleisten, sodass Ihre Ware rechtzeitig am Ziel ankommt.',
    },
    full: {
      title: 'Vollladungen',
      short: 'Güter aus Rumänien in andere Länder Europas und aus Europa nach Rumänien.',
      text: 'Wir organisieren Vollladungen für Güter aus Rumänien in andere Länder Europas und aus Europa nach Rumänien. Die Erfahrung und das Engagement unseres Teams sorgen dafür, dass Ihre Ware pünktlich und sicher ihr Ziel erreicht.',
    },
    services: {
      title: 'Leistungen', description: 'Der Fahrzeugpark von MG TRANS: Kleinbusse für 6–8 Europaletten und 1.350 kg, Vans für 2 Europaletten und 700 kg. Teil- und Vollladungen in ganz Europa.',
      lead: 'Teil- und Vollladungen mit Kleinbussen von 3,5\u00a0Tonnen, in Rumänien und in ganz Europa.',
      insuredTitle: 'Versicherte Ware', insured: 'Ihre Ware ist während des gesamten Transports versichert. Fragen Sie zusammen mit dem Angebot nach den Versicherungsbedingungen.',
      partnersTitle: 'Partner in Europa', partners: 'Wir besitzen ein umfangreiches Netzwerk von Partnern auf europäischer Ebene, sodass wir den Transport Ihrer Ware ordnungsgemäß arrangieren können.',
    },
    about: {
      title: 'Über uns', description: 'MG TRANS bietet seit 2006 Express- und Exklusivtransporte im internationalen und nationalen Verkehr, mit Kleinbussen von 3,5\u00a0Tonnen.',
      lead: 'MG TRANS bietet Dienstleistungen im Bereich der Express- oder Exklusivtransporte, im internationalen und nationalen Verkehr, mit der geringsten Transitzeit.',
      paras: [
        'Wir sind seit 2006 auf dem Transportmarkt präsent.',
        'Gegenwärtig sind wir in der Lage, Transporte in ganz Europa innerhalb kürzester Zeit durchzuführen. Wir bieten Kleinbusse von 3,5\u00a0Tonnen für Voll- und Teilladungen.',
        'Die von uns angebotenen Lösungen sind in Übereinstimmung mit den Kundenanforderungen und entsprechen internationalen Standards in diesem Bereich.',
      ],
      teamTitle: 'Unser Team',
      team: [
        'Bei einem Dienstleistungsunternehmen ist das Personal der Schlüssel zum Erfolg. Daher überwachen wir ständig dessen Qualifikation und Professionalität.',
        'Wir bilden ein dynamisches Team, das in der Lage ist, schnell auf alle Anforderungen der Auftraggeber zu reagieren.',
      ],
      factsTitle: 'Kurz gefasst',
      facts: [['2006', 'seit diesem Jahr auf dem Markt'], ['3,5\u00a0t', 'Kleinbusse für Voll- und Teilladungen'], ['Europa', 'nationaler und internationaler Verkehr']],
    },
    contact: {
      title: 'Kontakt', description: 'MG TRANS, Str. Livezii nr.\u00a048, Sibiu, Rumänien. Handy +40 741 514 141 und +40 788 610 571, E-Mail office@mgtrans.ro.',
      lead: 'Für ein Angebot oder einen Expresstransport rufen Sie am besten an.',
      gapHours: 'die Zeiten, zu denen Sie telefonisch erreichbar sind.', gapLegal: 'Steuernummer und Handelsregisternummer.',
    },
    offer: { title: 'Angebot anfordern', text: 'Sagen Sie uns, wo wir laden, wohin wir liefern, wie viele Paletten es sind und was sie wiegen.' },
  },
}
