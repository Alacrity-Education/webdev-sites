import React from 'react'
import { pageMeta } from '@/site/meta'
import { Docs, Ext, PageHead, Section } from '@/site/parts'

export const metadata = pageMeta(
  '/financiar',
  'Financiar',
  'Buget, rapoarte de activitate, achiziții publice, funcții și documente de integritate ale Teatrului „Vasilache” din Botoșani.',
)

export default function Finance() {
  return (
    <>
      <PageHead title="Financiar">
        <p>
          Documentele se deschid de pe <Ext href="https://teatrulvasilache.ro/financiar.html">site-{'\u2060'}ul oficial</Ext>,
          unde se găsesc și declarațiile de avere și de interese.
        </p>
      </PageHead>
      <Section>
        <div className="two">
          <div>
            <h2>Buget și cheltuieli</h2>
            <Docs
              items={[
                ['Buget 2026', 'images/2026/bvc2026.pdf'],
                ['Modul de utilizare a sumelor primite în 2025', 'images/2026/Adresa.pdf'],
                ['Cheltuieli publice, pe site-\u2060ul Primăriei Botoșani', 'https://www.primariabt.ro/ch_publice/t-vasilache.html'],
                ['Execuție bugetară 2010', 'resurse/executie_buget2010.pdf'],
                ['Performanțe financiare ale spectacolelor', 'resurse/performante_financiare_spectacole.pdf'],
                ['Declarația 205', 'resurse/Declaratie_205.pdf'],
              ]}
            />
            <h2>Achiziții publice</h2>
            <Docs
              items={[
                ['Achizițiile directe 2026', 'images/2026/Anexă privind achizițiile directe 2026.pdf'],
                ['Strategia anuală de achiziții 2024', 'anunturi/2024/strategie.pdf'],
                ['Contract de editare și tipărire albume, 2024', 'anunturi/2024/Contract de editare şi tipărire albume.pdf'],
                ['Proiect de program al achizițiilor 2022', 'anunturi/2022/PAAP 2022.pdf'],
              ]}
            />
            <h2>Funcții și salarii</h2>
            <Docs
              items={[
                ['Lista funcțiilor la 30 septembrie 2026', 'anunturi/2026/lista functii teatru conform art 33 din legea salarizarii_30_09_2026.pdf'],
                ['Lista funcțiilor la 30 martie 2026', 'anunturi/2026/lista functii teatru conform art 33 din legea salarizarii_30_03_2026.pdf'],
                ['Lista funcțiilor la 30 septembrie 2025', 'anunturi/2025/Lista functiilor_30.09.2025.pdf'],
              ]}
            />
          </div>
          <div>
            <h2>Organizare și rapoarte</h2>
            <Docs
              items={[
                ['Regulament de organizare și funcționare', 'images/financiar/2022/regulament2025.pdf'],
                ['Raport de activitate 2025', 'anunturi/2025/Raport2025.pdf'],
                ['Raport de activitate 2021–2024', 'anunturi/2025/Teatrul pentru Copii si Tineret Vasilache_Raport de activitate_2021_2024 final.pdf'],
                ['Raport de activitate 2017–2021', 'images/financiar/2022/Raport de activitate_2021.pdf'],
                ['Raport de activitate și management, mai 2017 – aprilie 2020', 'images/financiar/2022/Teatrul Vasilache_raport activitate_ 01.05.2017_ 30.04.2020.pdf'],
                ['Plan de management 2021–2024', 'images/financiar/2022/Plan management_2021_2024.pdf'],
                ['Raport de evaluare, Legea 544/2001, pentru 2025', 'images/2026/Raport de evaluare a implementarii Legii nr. 544 2001 în anul 2025.pdf'],
                ['Raport de evaluare, Legea 544/2001, anterior', 'anunturi/2025/raport evaluare in aplicarea Legii 544.pdf'],
              ]}
            />
            <h2>Integritate</h2>
            <Docs
              items={[
                ['Codul de conduită etică a personalului', 'images/financiar/codetic.doc'],
                ['Planul de integritate', 'images/financiar/2022/Plan de integritate 2022.pdf'],
                ['Asumarea agendei de integritate, SNA 2021–2025', 'anunturi/2022/Declaraţie asumarea unei agende de integritate organizatitionala SNA 2021-2025.pdf'],
                ['Declarația de aderare la SNA 2016–2020', 'images/financiar/declaratie1.pdf'],
                ['Decizia de aprobare a declarației de aderare', 'images/financiar/decizie.pdf'],
              ]}
            />
          </div>
        </div>
      </Section>
    </>
  )
}
