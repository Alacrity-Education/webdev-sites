import React from 'react'
import { pageMeta } from '@/site/meta'
import { EMAIL, OFFICIAL, PHONE, PUBLIC_INFO } from '@/site/nav'
import { Docs, Ext, PageHead, Section, Todo } from '@/site/parts'

export const metadata = pageMeta(
  '/informatii-publice',
  'Informații de interes public',
  'Documentele publice ale Teatrului „Alexandru Davila” Pitești: organizare, rapoarte, buget, achiziții, carieră și integritate.',
)

const law = (n: string) => `https://legislatie.just.ro/Public/DetaliiDocument/${n}`

export default function Page() {
  return (
    <>
      <PageHead title="Informații de interes public">
        <p>Documentele se deschid de pe site-{'\u2060'}ul oficial al teatrului.</p>
        <nav className="jump" aria-label="Pe această pagină">
          {PUBLIC_INFO.map((l) => (
            <a key={l.href} href={l.href.replace('/informatii-publice', '')}>
              {l.label}
            </a>
          ))}
        </nav>
      </PageHead>
      <Section id="solicitare" title="Solicitare informații de interes public">
        <p>
          Orice persoană poate cere informații de interes public, în baza Legii nr.&nbsp;544/2001. Răspunsul vine în 10 zile sau,
          după caz, în cel mult 30 de zile de la înregistrare. Responsabil este Marian Jinga:{' '}
          <a href={PHONE.href}>{PHONE.label}</a>, <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
        </p>
        <Docs
          items={[
            ['Model de cerere (DOCX)', '2023/04/Formular-solicitare-in-baza-legii-544-2001.docx'],
            ['Model de reclamație: răspuns negativ (DOC)', '2025/03/2_Formular_reclamatie_administrativa_raspuns_negativ.doc'],
            ['Model de reclamație: răspuns neprimit la termen (DOC)', '2025/03/3_Formular_reclamatie_neprimire_in_termen.doc'],
            ['Buletin informativ, martie 2025 (PDF)', '2025/03/buletin-informativ.pdf'],
            ['Lista documentelor și cum contești un refuz', `${OFFICIAL}/solicitare-informatii-de-interes-public/`],
          ]}
        />
      </Section>
      <Section id="organizare" title="Organizare" tint>
        <Docs
          items={[
            ['Regulamentul de organizare și funcționare (PDF)', '2025/02/ROF-modificat-la-13.11.2023.pdf'],
            ['Regulamentul de ordine interioară (PDF)', '2025/03/REGULAMNET-DE-ORDINE-INTERIOARA-ROI-mic2.pdf'],
            ['Organigrama (PDF)', '2023/12/Anexa-nr.-1-la-HCJ-Arges-nr.-334-din-28.11.2023.pdf'],
          ]}
        />
        <p>
          <a href="/echipa#conducerea">Conducerea teatrului</a>
        </p>
      </Section>
      <Section id="cariera" title="Carieră">
        <p>Concursuri, promovări și rezultate, din 2023 până în 2026.</p>
        <Docs
          items={[
            ['Anunț de promovare pentru actori, mai 2026 (PDF)', '2026/05/3.-Anunt-demarare-promovare-actori-2026-.pdf'],
            ['Toate anunțurile de carieră', `${OFFICIAL}/cariera/`],
          ]}
        />
      </Section>
      <Section id="rapoarte" title="Rapoarte și studii" tint>
        <Docs
          items={[
            ['Raport de activitate pe anul 2025 (PDF)', '2026/11/Raport-de-activitate-2025.pdf'],
            ['Raport de activitate pe anul 2024 (PDF)', '2025/02/Raport-de-activitate-PRESEDINTE-TAD-pe-anul-2024.pdf'],
            ['Raport de activitate pe anul 2023 (PDF)', '2025/02/Raport-de-activitate-PRESEDINTE-TAD-pe-anul-2023.pdf'],
            ['Raport de activitate pe anul 2022 (PDF)', '2025/02/Raport-de-activitate-PRESEDINTE-TAD-pe-anul-2022.pdf'],
            ['Rezultatul evaluării managerului, martie 2026 (PDF)', '2026/03/20260316095216224.pdf'],
            ['Rezultatul evaluării managerului, martie 2024 (PDF)', '2024/04/rezultat_evaluare_management_teatru_2024.pdf'],
            ['Toate rapoartele', `${OFFICIAL}/rapoarte-de-activitate/`],
          ]}
        />
        <Todo>documentele pentru „Transparența decizională” și „Programe și strategii”.</Todo>
      </Section>
      <Section id="buget" title="Buget și bilanțuri contabile">
        <Docs
          items={[
            ['Bilanț, decembrie 2025 (PDF)', '2026/03/bilant.pdf'],
            ['Raport de utilizare a sumelor din alocări de 2%, 2025 (PDF)', '2026/02/Raport-utilizare-sume-din-alocari-2.pdf'],
            ['Toate bilanțurile contabile', `${OFFICIAL}/bilanturi-contabile/`],
          ]}
        />
        <Todo>bugetul de venituri și cheltuieli.</Todo>
      </Section>
      <Section id="achizitii" title="Achiziții publice" tint>
        <Docs
          items={[
            ['Programul anual, rectificare de buget, decembrie 2026 (PDF)', '2026/12/Documente-PAAP-dec-2026.pdf'],
            ['Anexa programului anual, decembrie 2026 (PDF)', '2026/12/Documente-PAAP-2.pdf'],
            ['Toate documentele de achiziții', `${OFFICIAL}/achizitii-publice/`],
          ]}
        />
      </Section>
      <Section id="declaratii" title="Declarații de avere și de interese">
        <Docs items={[['Declarațiile persoanelor din conducere', `${OFFICIAL}/declaratii-de-avere-si-de-interese/`]]} />
      </Section>
      <Section id="integritate" title="Integritate instituțională" tint>
        <p>
          Încălcările legii se pot raporta la <a href="mailto:avertizor.tad@teatruldavila.ro">avertizor.tad@teatruldavila.ro</a>{' '}
          sau prin poștă, la adresa teatrului. Consilier de avertizare este Aurora Sărărescu, <a href={PHONE.href}>{PHONE.label}</a>.
        </p>
        <Docs
          items={[
            ['Formular de raportare (DOCX)', '2025/03/Formular_raportare_avertizor.docx'],
            ['Codul etic (PDF)', '2025/03/COD-CONDUITA-ETICA.pdf'],
            ['Planul de integritate (PDF)', '2025/02/OB4-Plan-de-integritate-TAD.pdf'],
            ['Declarația de asumare a agendei de integritate 2021–2025 (PDF)', '2025/02/OB3-Declaratie-asumare-Agenda-SNA-2021-2025.pdf'],
            ['Canalele de raportare, listele de cadouri și rapoartele anuale', `${OFFICIAL}/integritatea-institutionala/`],
          ]}
        />
      </Section>
      <Section id="date-personale" title="Protecția datelor cu caracter personal">
        <p>
          Pentru datele tale personale, scrie la <a href={`mailto:${EMAIL}`}>{EMAIL}</a> sau la adresa teatrului, în atenția
          responsabilului cu protecția datelor.
        </p>
        <Docs
          items={[['Politica de protecție a datelor', `${OFFICIAL}/protectia-datelor-cu-caracter-personal/`]]}
        />
        <Todo>termenii și condițiile, politica de confidențialitate și politica de cookie.</Todo>
      </Section>
      <Section id="legislatie" title="Legislație" tint>
        <Docs
          items={[
            ['Legea nr. 544/2001 privind liberul acces la informațiile de interes public', law('31413')],
            ['Normele metodologice de aplicare a Legii nr. 544/2001', law('34417')],
            ['Ordonanța Guvernului nr. 21/2007 privind instituțiile și companiile de spectacole sau concerte', law('79172')],
            ['Ordonanța de urgență nr. 189/2008 privind managementul instituțiilor publice de cultură', law('99863')],
            ['Legea nr. 8/1996 privind dreptul de autor și drepturile conexe', law('7816')],
            ['Legea nr. 361/2022 privind protecția avertizorilor în interes public', law('262872')],
          ]}
        />
        <p>
          <Ext href={`${OFFICIAL}/legislatie/`}>Lista întreagă</Ext>
        </p>
      </Section>
    </>
  )
}
