import React from 'react'
import { pageMeta } from '@/site/meta'
import { EMAIL } from '@/site/nav'
import { Docs, PageHead, Section, Todo } from '@/site/parts'

export const metadata = pageMeta(
  '/buletin-informativ',
  'Buletin informativ',
  'Informații de interes public ale Teatrului „Vasilache” din Botoșani, comunicate din oficiu potrivit Legii nr. 544/2001.',
)

export default function Bulletin() {
  return (
    <>
      <PageHead title="Buletin informativ">
        <p>
          Informații de interes public comunicate din oficiu, potrivit art. 5 alin. 1 din Legea
          nr.&nbsp;544/2001 privind liberul acces la informațiile de interes public.
        </p>
      </PageHead>
      <Section title="Cum ceri o informație">
        <p>
          Informațiile de interes public se comunică din oficiu sau la cerere. Pentru cele care nu sunt aici,
          trimite formularul la <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. Petițiile se trimit la aceeași adresă.
        </p>
        <Docs
          items={[
            ['Cerere de informații de interes public (DOCX)', 'Buletininformativ/Formular tip cerere de informatii de interes public.docx'],
            ['Reclamație administrativă pentru întârzierea răspunsului (DOCX)', 'Buletininformativ/Model reclamatie administrativa  întârziere răspuns.docx'],
            ['Reclamație administrativă pentru răspuns negativ (DOCX)', 'Buletininformativ/Model reclamatie administrativa răspuns negativ.docx'],
          ]}
        />
      </Section>
      <Section title="Conducerea și persoanele desemnate" tint>
        <dl className="credits">
          <div>
            <dt>Manager</dt>
            <dd>Marius-Petru Rogojinschi</dd>
          </div>
          <div>
            <dt>Contabil-șef</dt>
            <dd>Nicoleta Macsim</dd>
          </div>
          <div>
            <dt>Șef serviciu tehnic, administrativ, resurse umane</dt>
            <dd>Daniela Rădulescu</dd>
          </div>
          <div>
            <dt>Acces la informații publice, Legea 544/2001</dt>
            <dd>Mariana Bucataru, secretar PR</dd>
          </div>
          <div>
            <dt>Relația cu societatea civilă, Legea 52/2003</dt>
            <dd>Mariana Bucataru, secretar PR</dd>
          </div>
          <div>
            <dt>Raportări privind încălcări ale legii, Legea 361/2022</dt>
            <dd>Aurel Achiței, recuziter</dd>
          </div>
        </dl>
        <p>
          Pentru toate, adresa este <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
        </p>
      </Section>
      <Section title="Organizare și program">
        <ul className="list">
          <li>
            Decizia 153/1953 a Comitetului Executiv al Sfatului Popular al Orașului Botoșani, privind
            înființarea și funcționarea Teatrului de Stat de Păpuși.
          </li>
          <li>
            HCL 144 din 3 aprilie 2008, prin care Teatrul de păpuși „Vasilache” devine Teatrul pentru Copii și
            Tineret „Vasilache”.
          </li>
          <li>
            Programul teatrului urmează programul artistic. Agenția teatrală este deschisă de marți până
            vineri, între 10:30 și 12:30.
          </li>
        </ul>
        <Docs
          items={[
            ['Regulament de organizare și funcționare, cu organigrama (PDF)', 'Buletininformativ/regulament.pdf'],
          ]}
        />
        <Todo>programul de audiențe, programele și planul strategic, lista documentelor de interes public.</Todo>
      </Section>
      <Section title="Buget și bilanț" tint>
        <Docs
          items={[
            ['Bugetul și sursele financiare (PDF, 23.12.2024)', 'Buletininformativ/buget 23.12.2024.pdf'],
            ['Bilanț contabil (XLS)', 'Buletininformativ/Anexa1.xls'],
            ['Contul de rezultat patrimonial (XLS)', 'Buletininformativ/Anexa2 (1)fin.xls'],
          ]}
        />
        <p>
          Bugetul pe 2026 și rapoartele sunt la <a href="/financiar">Financiar</a>.
        </p>
      </Section>
      <Section title="Legislație">
        <Docs
          items={[
            ['Legea nr. 544/2001', 'https://legislatie.just.ro/Public/DetaliiDocument/31413'],
            ['Normele de aplicare a Legii nr. 544/2001', 'https://legislatie.just.ro/Public/DetaliiDocumentAfis/179996'],
          ]}
        />
      </Section>
    </>
  )
}
