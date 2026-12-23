import type { Lang } from '@/site/pages'

/** The two dictionary pages of the company's website. */
export type ImoClass = { n: string; name: string; text?: string; parts?: [string, string][] }
export const imo: Record<Lang, ImoClass[]> = {
  ro: [
    {
      n: '1', name: 'Explozivi', parts: [
        ['1.1', 'Substanțele și articolele care prezintă riscul exploziei în masă.'],
        ['1.2', 'Substanțele și articolele care prezintă riscul de proiecție, dar fără risc de explozie în masă.'],
        ['1.3', 'Substanțele și articolele care prezintă riscul de incendiu sau de suflu minor și/sau riscul de proiecție, dar fără riscul de explozie în masă.'],
        ['1.4', 'Substanțe și articole care nu prezintă niciun pericol semnificativ în cazul inițierii unui incendiu. Un incendiu extern nu este capabil să producă o explozie instantanee. Substanțele și articolele din această diviziune sunt ambalate sau proiectate astfel încât orice efect periculos care ar apărea din activarea accidentală să fie limitat la interiorul ambalajului. Dacă ambalajul a fost deteriorat de foc, efectul de suflu sau proiecție este limitat la suprafață.'],
        ['1.5', 'Substanțele foarte insensibile, caracterizate de riscul exploziei în masă.'],
        ['1.6', 'Articole extrem de insensibile, care nu sunt caracterizate de riscul exploziei în masă.'],
      ],
    },
    { n: '2', name: 'Gaze', parts: [['2.1', 'Gaze inflamabile.'], ['2.2', 'Gaze neinflamabile.'], ['2.3', 'Gaze toxice.']] },
    { n: '3', name: 'Lichide inflamabile' },
    {
      n: '4', name: 'Solide sau substanțe inflamabile', parts: [
        ['4.1', 'Substanțe care se aprind ușor de la surse externe (scântei, flăcări), ard cu ușurință și sunt susceptibile de a produce incendii prin frecare.'],
        ['4.2', 'Solide susceptibile de încălzire și aprindere spontană.'],
        ['4.3', 'Substanțe care, în contact cu apa, emană gaze inflamabile, susceptibile de aprindere de la surse exterioare.'],
      ],
    },
    {
      n: '5', name: 'Substanțe oxidante și peroxizi organici', parts: [
        ['5.1', 'Agenți oxidanți ce emană oxigen când sunt implicați într-⁠un incendiu, expuși la temperatură ridicată, supuși frecării ori impactului.'],
        ['5.2', 'Peroxizi organici ce pot acționa ca agenți oxidanți, foarte sensibili la căldură, fricțiune sau impact și susceptibili la descompunere explozivă.'],
      ],
    },
    {
      n: '6', name: 'Otrăvuri și substanțe infecțioase', parts: [
        ['6.1', 'Otrăvuri: substanțele ce pot cauza moartea sau vătămarea gravă a sănătății dacă sunt înghițite, inhalate sau vin în contact cu pielea.'],
        ['6.2', 'Substanțe infecțioase: substanțele care conțin microorganisme generatoare de boli.'],
      ],
    },
    { n: '7', name: 'Substanțe radioactive' },
    { n: '8', name: 'Corozivi' },
    { n: '9', name: 'Alte substanțe periculoase' },
  ],
  en: [
    {
      n: '1', name: 'Explosives', parts: [
        ['1.1', 'Substances and articles which have a mass explosion hazard.'],
        ['1.2', 'Substances and articles which have a projection hazard but not a mass explosion hazard.'],
        ['1.3', 'Substances and articles which have a fire hazard and either a minor blast hazard or a minor projection hazard or both, but not a mass explosion hazard.'],
        ['1.4', 'Substances and articles which present no significant hazard.'],
        ['1.5', 'Very insensitive substances which have a mass explosion hazard.'],
        ['1.6', 'Extremely insensitive articles which do not have a mass explosion hazard.'],
      ],
    },
    { n: '2', name: 'Gases', text: 'Compressed, liquefied or dissolved under pressure.', parts: [['2.1', 'Flammable gases.'], ['2.2', 'Non-flammable gases.'], ['2.3', 'Toxic gases.']] },
    { n: '3', name: 'Flammable liquids' },
    {
      n: '4', name: 'Flammable solids or substances', parts: [
        ['4.1', 'Flammable solids.'],
        ['4.2', 'Substances liable to spontaneous combustion.'],
        ['4.3', 'Substances which, in contact with water, emit flammable gases.'],
      ],
    },
    {
      n: '5', name: 'Oxidising substances (agents) and organic peroxides', parts: [
        ['5.1', 'Oxidising substances (agents): by yielding oxygen they increase the risk and intensity of fire.'],
        ['5.2', 'Organic peroxides: most will burn rapidly and are sensitive to impact or friction.'],
      ],
    },
    { n: '6', name: 'Toxic and infectious substances', parts: [['6.1', 'Toxic substances.'], ['6.2', 'Infectious substances.']] },
    { n: '7', name: 'Radioactive substances' },
    { n: '8', name: 'Corrosives' },
    { n: '9', name: 'Miscellaneous dangerous substances and articles', text: 'Marine pollutants which are not of an otherwise dangerous nature are listed in class 9.' },
    { n: 'MHB', name: 'Materials hazardous only in bulk', text: 'The regulations for materials hazardous only in bulk are not applicable to these materials when they are carried in closed freight containers; however, many precautions may have to be observed.' },
  ],
}

type Who = 's' | 'b'
export type Term = {
  code: string
  name: string
  /** Who pays the main carriage, the export and the import customs formalities; insurance only where the term sets it. */
  carriage: Who
  exp: Who
  imp: Who
  insured?: boolean
  text: Record<Lang, string[]>
}
export const incoterms: { id: 'any' | 'water'; terms: Term[] }[] = [
  {
    id: 'any',
    terms: [
      {
        code: 'EXW', name: 'Ex Works', carriage: 'b', exp: 'b', imp: 'b', text: {
          ro: ['Franco fabrică. Presupune obligații minime pentru vânzător, care trebuie să pună marfa la dispoziția cumpărătorului la sediul său, fără a răspunde de încărcarea mărfii în mijlocul de transport al cumpărătorului. Cumpărătorul suportă toate riscurile pe care le comportă preluarea mărfii și transportarea acesteia la destinație.'],
          en: ['The seller delivers when he places the goods at the disposal of the buyer at the seller’s premises or another named place (works, factory, warehouse etc.), not cleared for export and not loaded on any collecting vehicle. This is the minimum obligation for the seller: the buyer bears all costs and risks involved in taking the goods from the seller’s premises.', 'If the parties wish the seller to be responsible for loading, this should be stated explicitly in the contract of sale. The term should not be used when the buyer cannot carry out the export formalities directly or indirectly; in such cases FCA should be used, provided the seller agrees to load at his cost and risk.'],
        },
      },
      {
        code: 'FCA', name: 'Free Carrier', carriage: 'b', exp: 's', imp: 'b', text: {
          ro: ['Franco transportator. Marfa este predată de exportator primului cărăuș, numit de cumpărător, la locul convenit. Este indicat să se stipuleze în contract obligația vânzătorului de a încărca și stivui marfa în mijlocul de transport pe cheltuiala sa, rămânând în sarcina cumpărătorului cheltuielile cu transportul și de descărcare.'],
          en: ['The seller delivers the goods, cleared for export, to the carrier nominated by the buyer at the named place. If delivery occurs at the seller’s premises, the seller is responsible for loading. If delivery occurs at any other place, the seller is not responsible for unloading.', 'If the buyer nominates a person other than a carrier to receive the goods, the seller has fulfilled his obligation when the goods are delivered to that person.'],
        },
      },
      {
        code: 'CPT', name: 'Carriage Paid To', carriage: 's', exp: 's', imp: 'b', text: {
          ro: ['Transport plătit până la. Vânzătorul plătește pentru transportul mărfii la destinația convenită. Riscurile de pierdere sau de deteriorare a mărfii, precum și orice alte cheltuieli suplimentare cauzate de evenimente care au avut loc după ce marfa a fost predată cărăușului trec de la vânzător la cumpărător în momentul predării acesteia către cărăuș. Dacă se folosesc cărăuși succesivi, riscurile trec în momentul în care marfa a fost predată primului cărăuș.', 'Termenul CPT implică obligația vânzătorului de vămuire a mărfii pentru export.'],
          en: ['The seller delivers the goods to the carrier nominated by him and must in addition pay the cost of carriage necessary to bring the goods to the named destination. The buyer bears all risks and any other costs occurring after the goods have been so delivered. If subsequent carriers are used, the risk passes when the goods have been delivered to the first carrier.', 'The CPT term requires the seller to clear the goods for export.'],
        },
      },
      {
        code: 'CIP', name: 'Carriage and Insurance Paid', carriage: 's', exp: 's', imp: 'b', insured: true, text: {
          ro: ['Transport și asigurare plătite până la. Vânzătorul are aceleași obligații ca la termenul CPT, dar suplimentar trebuie să efectueze și asigurarea pentru acoperirea riscului de pierdere sau deteriorare a mărfii pe timpul transportului. Vânzătorul încheie contractul și plătește prima de asigurare.', 'Termenul CIP implică obligația vânzătorului de vămuire a mărfii pentru export.'],
          en: ['The seller has the same obligations as under CPT, but also has to procure insurance against the buyer’s risk of loss of or damage to the goods during the carriage. The seller contracts for insurance and pays the premium.', 'The seller is required to obtain insurance only on minimum cover. If the buyer wishes greater cover, he needs to agree this expressly with the seller or make his own extra insurance arrangements. The CIP term requires the seller to clear the goods for export.'],
        },
      },
      {
        code: 'DAT', name: 'Delivered at Terminal', carriage: 's', exp: 's', imp: 'b', text: {
          ro: ['Vânzătorul livrează și descarcă din mijlocul de transport la terminalul (din portul sau locul) stabilit cu cumpărătorul. Terminal înseamnă orice loc, cum ar fi: cheu, depozit, stradă, terminal de containere, terminal feroviar. Vânzătorul acoperă toate costurile pentru livrarea și descărcarea mărfurilor la terminalul stabilit. Este recomandat ca noțiunea de terminal să fie foarte bine precizată.', 'DAT acoperă formalitățile de vămuire la export, dar nu include costul formalităților de vămuire la import.'],
          en: ['The seller delivers when the goods, once unloaded from the arriving means of transport, are placed at the disposal of the buyer at a named terminal at the named port or place of destination. “Terminal” includes quay, warehouse, container yard or road, rail or air terminal. Both parties should agree the terminal and, if possible, a point within the terminal where the risks transfer from the seller to the buyer.', 'The seller is responsible for the export clearance; the importer clears the goods for import and pays the import duty.'],
        },
      },
      {
        code: 'DAP', name: 'Delivered at Place', carriage: 's', exp: 's', imp: 'b', text: {
          ro: ['Vânzătorul livrează mărfurile în mijloacele de transport adecvate la locul stabilit cu cumpărătorul și acoperă toate costurile pentru livrare. Dacă vânzătorul suportă costuri legate de descărcarea bunurilor la destinație, nu are dreptul să refactureze aceste costuri cumpărătorului. Este recomandat ca noțiunea de loc să fie foarte bine precizată.', 'DAP acoperă formalitățile de vămuire la export, dar nu include costul formalităților de vămuire la import.'],
          en: ['The seller delivers the goods when they are placed at the disposal of the buyer on the arriving means of transport, ready for unloading at the named place of destination. The parties are advised to specify the point as clearly as possible, because risks transfer there from seller to buyer. If the seller incurs unloading costs at the place of destination, he is not entitled to recover them unless previously agreed.', 'The seller clears the goods for export; the importer is responsible for customs clearance at destination and pays any customs duties.'],
        },
      },
      {
        code: 'DDP', name: 'Delivered Duty Paid', carriage: 's', exp: 's', imp: 's', text: {
          ro: ['Vânzătorul își îndeplinește obligația de livrare în momentul în care marfa a fost pusă la dispoziția cumpărătorului, la locul convenit din țara importatoare. Vânzătorul trebuie să suporte toate cheltuielile și riscurile legate de aducerea mărfii în acest loc, inclusiv taxele vamale, alte taxe și speze oficiale care se plătesc la import, precum și costurile și riscurile de îndeplinire a formalităților vamale.', 'Acest termen poate fi folosit indiferent de modalitatea de transport.'],
          en: ['The seller delivers the goods to the buyer, cleared for import and not unloaded from any arriving means of transport, at the named place of destination. The seller bears all the costs and risks involved in bringing the goods there, including customs formalities, duties, taxes and other charges for import. While EXW represents the minimum obligation for the seller, DDP represents the maximum.', 'This term should not be used if the seller is unable, directly or indirectly, to obtain the import licence. If the parties wish to exclude some of the import costs (such as VAT) from the seller’s obligations, this should be stated explicitly in the contract of sale.'],
        },
      },
    ],
  },
  {
    id: 'water',
    terms: [
      {
        code: 'FAS', name: 'Free Alongside Ship', carriage: 'b', exp: 's', imp: 'b', text: {
          ro: ['Vânzătorul își îndeplinește obligația de livrare în momentul în care marfa a fost pusă de-a lungul vasului pe cheu, în portul de încărcare convenit. Toate costurile și riscurile de pierdere sau deteriorare a mărfii sunt suportate din acel moment de cumpărător.', 'Termenul FAS impune vânzătorului obligația de vămuire a mărfii pentru export. Dacă părțile doresc ca vămuirea pentru export să fie în contul cumpărătorului, acest lucru trebuie menționat în contractul de vânzare/cumpărare.'],
          en: ['The seller delivers when the goods are placed alongside the vessel at the named port of shipment. The buyer bears all costs and risks of loss of or damage to the goods from that moment.', 'The FAS term requires the seller to clear the goods for export. If the parties wish the buyer to do so, this should be stated explicitly in the contract of sale.'],
        },
      },
      {
        code: 'FOB', name: 'Free on Board', carriage: 'b', exp: 's', imp: 'b', text: {
          ro: ['Vânzătorul își îndeplinește obligația de livrare în momentul în care marfa a fost livrată la bordul navei, în portul de încărcare convenit. Costurile și riscurile de pierdere și deteriorare a mărfii sunt suportate din acel moment de cumpărător.', 'Termenul FOB implică obligația vânzătorului de vămuire a mărfii pentru export.'],
          en: ['The seller delivers when the goods have been delivered on board the vessel at the named port of shipment. The buyer bears all costs and risks of loss of or damage to the goods from that moment.', 'The FOB term requires the seller to clear the goods for export.'],
        },
      },
      {
        code: 'CFR', name: 'Cost and Freight', carriage: 's', exp: 's', imp: 'b', text: {
          ro: ['Vânzătorul trebuie să plătească navlul și costurile necesare pentru aducerea mărfii în portul de destinație convenit, dar riscul de pierdere sau deteriorare a mărfii, precum și orice costuri suplimentare cauzate de evenimente care au avut loc după livrarea mărfii la bordul navei în portul de încărcare sunt în contul cumpărătorului.', 'Termenul CFR implică obligația vânzătorului de vămuire a mărfii pentru export.'],
          en: ['The seller must pay the costs and freight necessary to bring the goods to the named port of destination, but the risk of loss of or damage to the goods, as well as any additional costs due to events occurring after the goods have been delivered on board in the port of shipment, are borne by the buyer.', 'The CFR term requires the seller to clear the goods for export.'],
        },
      },
      {
        code: 'CIF', name: 'Cost, Insurance and Freight', carriage: 's', exp: 's', imp: 'b', insured: true, text: {
          ro: ['Vânzătorul are aceleași obligații ca în cazul termenului CFR, dar suplimentar trebuie să efectueze asigurarea maritimă care să acopere riscul cumpărătorului de pierdere sau deteriorare a mărfii în timpul transportului maritim. Vânzătorul încheie contractul și plătește prima de asigurare.', 'Termenul CIF implică obligația vânzătorului de vămuire a mărfii pentru export.'],
          en: ['The seller has the same obligations as under CFR, but also has to procure marine insurance against the buyer’s risk of loss of or damage to the goods during the carriage. The seller contracts for insurance and pays the premium.', 'The seller is required to obtain insurance only on minimum cover. If the buyer wishes greater cover, he needs to agree this expressly with the seller or make his own extra insurance arrangements. The CIF term requires the seller to clear the goods for export.'],
        },
      },
    ],
  },
]
