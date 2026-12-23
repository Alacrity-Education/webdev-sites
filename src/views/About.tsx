import { OfferPanel, PageHead } from '@/components/Bits'
import { label, type Lang, type PageId, servicePages, tr, url } from '@/site/pages'

export const About = ({ l }: { l: Lang }) => (
  <>
    <PageHead
      title={label('about', l)}
      lead={tr(l, 'Orion Logistics a fost înființată în anul 2007 în Constanța, principal port la Marea Neagră. Activitățile de bază sunt serviciile de logistică și transport, intern și internațional.', 'Orion Logistics was established in 2007 in Constanța, the main Black Sea port. Our core activities are logistics and transport services, domestic and international.')}
    />
    <div className="wrap split tail">
      <div className="text">
        <section>
          <h2>{tr(l, 'Cine suntem', 'Who we are')}</h2>
          <p>{tr(l, 'Echipa noastră este formată din oameni cu experiență, pasionați și dedicați activității lor. Eficiența și buna gospodărire a timpului ne permit să oferim servicii de calitate.', 'Our team is made up of experienced, passionate and dedicated people who love their job. Our efficiency and good time management allow us to provide quality services.')}</p>
        </section>
        <section>
          <h2>{tr(l, 'Ce facem', 'What we do')}</h2>
          <p>{tr(l, 'Serviciile noastre susțin toate operațiunile necesare unei livrări door to door, de la fabrica furnizorului până la depozitul clientului final. În majoritatea cazurilor, transportul este multimodal.', 'Our services support all operations required for door to door delivery, from the supplier’s factory to the beneficiary’s warehouse. Most of the time, the transport is multimodal.')}</p>
          <ul className="cols">
            {(servicePages.filter((id) => id !== 'services' && id !== 'related') as PageId[]).map((id) => <li key={id}><a href={url(id, l)}>{label(id, l)}</a></li>)}
            {tr(l,
              ['transport mărfuri periculoase (IMO/ADR)', 'transport mărfuri agabaritice', 'formalități vamale', 'manipulare marfă', 'depozitare marfă', 'inspecție marfă', 'asigurare marfă', 'navlosire și agenturare nave'],
              ['dangerous goods transport (IMO/ADR)', 'oversized cargo transport', 'customs formalities', 'cargo handling', 'storage', 'survey services', 'insurance services', 'chartering and ship agency'],
            ).map((x) => <li key={x}>{x}</li>)}
          </ul>
        </section>
        <section>
          <h2>{tr(l, 'De ce să apelați la noi', 'Why us')}</h2>
          <ul>
            {tr(l, [
              'Oferim soluții viabile, personalizate, care să optimizeze rutele de transport, să micșoreze costurile și să mărească eficacitatea serviciilor logistice.',
              'Printr-⁠o rețea internațională de agenți corespondenți, marfa dumneavoastră poate fi transportată între mai mult de 300 de porturi din Europa, Orientul Mijlociu, subcontinentul indian, Orientul Îndepărtat, Africa, Australia și Americi.',
              'Colaborăm cu parteneri de încredere, pentru livrarea mărfii în timp util.',
              'Vă informăm despre toate procedurile, manipulările și formalitățile prin care trece marfa, de la locul de încărcare până la destinația finală.',
              'Vă avizăm regulat asupra situației transportului, a poziției mărfii și a datei de sosire la destinație.',
              'Menținem o relație excelentă cu autoritățile locale și regionale, cu furnizorii și partenerii naționali și internaționali.',
            ], [
              'We offer viable, customised solutions that optimise routes, reduce costs and increase the efficiency of logistics services.',
              'Through an international network of correspondent agents, your cargo can be carried between more than 300 ports in Europe, the Middle East, the Indian subcontinent, the Far East, Africa, Australia and the Americas.',
              'We work with reliable partners, for timely delivery of the cargo.',
              'We advise you about all procedures, handling and formalities on the way of your cargo from the loading place to the final destination.',
              'We regularly inform you of the transport situation, the position of the cargo and its date of arrival.',
              'We maintain an excellent relationship with local and regional authorities, and with domestic and international suppliers and partners.',
            ]).map((x) => <li key={x}>{x}</li>)}
          </ul>
        </section>
        <section>
          <h2>{tr(l, 'Afilieri, licențe și asigurare', 'Memberships, licences and insurance')}</h2>
          <ul>
            {tr(l, [
              'Membră a Uniunii Societăților de Expediții din România (USER)',
              'Membră a Camerei de Comerț, Industrie, Navigație și Agricultură Constanța (CCINA)',
              'Licență de lucru în zona liberă Constanța, emisă de Compania Națională Administrația Porturilor Maritime Constanța (CNAPM)',
              'Licență pentru intermedierea operațiunilor de transport rutier, emisă de Autoritatea Rutieră Română (ARR)',
              'Asigurare de răspundere civilă a caselor de expediții, în valoare de 50.000 de euro',
            ], [
              'Member of the Association of Romanian Forwarding Companies (USER)',
              'Member of the Constanța Chamber of Commerce, Industry, Navigation and Agriculture (CCINA)',
              'Licence to work in the Constanța free zone, issued by the National Company Maritime Ports Administration Constanța (CNAPM)',
              'Licence for intermediating road transport operations, issued by the Romanian Road Authority (ARR)',
              'Forwarding liability insurance of 50,000 euro',
            ]).map((x) => <li key={x}>{x}</li>)}
          </ul>
          <p>{tr(l, 'Cereți-⁠ne documentele valabile acum, împreună cu oferta.', 'Ask us for the documents valid now together with your quote.')}</p>
        </section>
      </div>
      <OfferPanel l={l} />
    </div>
  </>
)
