import React from 'react'
import { pageMeta } from '@/site/meta'
import { doc, EMAIL, OFFICIAL, PHONE, READ } from '@/site/nav'
import { Docs, Ext, PageHead, Section, Todo } from '@/site/parts'

export const metadata = pageMeta(
  '/transparenta',
  'Transparență',
  'Documentele publice ale Teatrului „Tudor Vianu” din Giurgiu: organizare, buget, rapoarte, achiziții, declarații și formulare.',
)
const d = (items: [string, string][]): [string, string][] => items.map(([l, id]) => [l, doc(id)])
const just = (p: string) => `https://legislatie.just.ro/${p}`

export default function Page() {
  return (
    <>
      <PageHead title="Transparență">
        <p>Informații de interes public. Fișierele se deschid de pe site-{'\u2060'}ul oficial, citit la {READ}.</p>
        <p className="jump">
          <a href="#organizare">Organizare</a>
          <a href="#buget">Buget și rapoarte</a>
          <a href="#achizitii">Achiziții</a>
          <a href="#declaratii">Declarații de avere și interese</a>
          <a href="#formulare">Formulare</a>
          <a href="#management">Management</a>
          <a href="#legislatie">Legislație</a>
          <a href="#arhiva">Arhivă</a>
          <a href="/posturi-vacante">Posturi vacante</a>
        </p>
      </PageHead>
      <Section>
        <div className="two">
          <div>
            <h2 id="organizare">Structura organizatorică</h2>
            <Docs
              items={d([
                ['Regulamentul de ordine interioară', '3ee3519e50be424da44f8736cd88eda2'],
                ['Regulamentul de organizare și funcționare', '9c183b8873564dcc9bc5b351135c6e23'],
                ['Organigrama', 'fde08a7cfe5a477d85ed859e6c89ff6f'],
                ['Codul etic', 'b17fc4ee12104213898395df6053abf7'],
                ['Fișe de post', '2aeac38de8704405bf01c326340b9fe0'],
                ['Stat de funcții, septembrie 2026', '8871fbda741e4d66bf14518128accd9c'],
                ['Stat de funcții, martie 2026', 'd0a20a3ce4c644b6ba27f8c1156d70e8'],
              ])}
            />
            <h2 id="achizitii">Achiziții publice</h2>
            <Docs items={d([['Programul anual al achizițiilor publice, 2026', '4c36bb6c2bf748a1a66626138aaa9f7b']])} />
            <Todo>centralizatorul achizițiilor și contractele de peste 5.000 de euro. Pagina oficială are titlurile, fără fișiere.</Todo>
          </div>
          <div>
            <h2 id="buget">Buget și rapoarte</h2>
            <Docs
              items={d([
                ['Bugetul creditelor interne, 2026', '70cc6235b71d4e0d96ff8014d790a63f'],
                ['Bugetul din subvenții, 2026, cu estimări 2027–2029', '3e374a64683846d4a7dfe60f048e73d6'],
                ['Rectificarea bugetului din subvenții, 2026', 'e5eb8856a94e46cdac3c8d408e38801b'],
                ['Rectificarea bugetului, iulie 2025', 'b3e9440220ce442290a491b541096b49'],
                ['Bugetul pe 2025', 'b89d068c24924d69b4998bc42179463a'],
                ['Raport de activitate, 2024', '59e71d55ea794d18a12d1c04bbf8e418'],
                ['Raport privind Legea 544/2001, 2025', '9b739091d29749cfa202e28fc25086b0'],
                ['Lista prețurilor biletelor', '9c8cad8f12db42a2b4b0179bf3f26776'],
              ])}
            />
          </div>
        </div>
      </Section>
      <Section title="Declarații de avere și de interese" id="declaratii" tint>
        <Docs
          items={d([
            ['Ana Sivu-Daponte, manager: declarație de avere, iunie 2026', 'f3f7d660e59c41a594364a8cb08165c4'],
            ['Ana Sivu-Daponte, manager: declarație de interese, iunie 2026', 'aad981c18c254bc4a72c62c004e3053f'],
            ['Daniela Drăgan, contabil-șef: declarație de avere, iunie 2026', '36110ed796834175a83301e1f244c1a2'],
            ['Daniela Drăgan, contabil-șef: declarație de interese, iunie 2026', 'b1d6d737551d41578bf942e781c8e5ac'],
            ['Consiliul de administrație: declarații de avere, iunie 2026', 'a238a1f0de1049e981c833f2814bd711'],
          ])}
        />
        <p>
          <Ext href={`${OFFICIAL}/transparenta/arhiva-documente`}>Declarațiile din 2022–2025</Ext>
        </p>
      </Section>
      <Section title="Solicită informații publice" id="formulare">
        <p>
          Trimite cererea scrisă la <a href={`mailto:${EMAIL}`}>{EMAIL}</a> sau depune-{'\u2060'}o la sediul teatrului. Telefon:{' '}
          <a href={PHONE.href}>{PHONE.label}</a>.
        </p>
        <Docs
          items={d([
            ['Formular de solicitare în baza Legii 544/2001', 'aaeea2c76f6e406392d57e452bfeb7b2'],
            ['Formular de reclamație administrativă', 'affa0b4d0252495b8ef864291d94031f'],
            ['Formular pentru opinii, propuneri și recomandări', 'b7884c14eabf42e291cfad6fd37aea3e'],
          ])}
        />
      </Section>
      <Section title="Management, 2026" id="management" tint>
        <Docs
          items={d([
            ['Anunț public', '3fcbd276bff14a1aa475d3f1c42c6b9f'],
            ['Caiet de obiective', 'c6b2e448a2ad4ee78e6fae7a90f87794'],
            ['Anexa 1: organigrama', 'f68c17fc0c474eca8449aa99c2e29511'],
            ['Anexa 2: stat de funcții', '4e74421234dc4b21b86a9ebedd1c6204'],
            ['Anexa 3: bugete', 'e2380fa3c12242919fa7bc56c20af2cc'],
            ['Regulament', '6b25871880714eb38a3f56028683ef04'],
            ['Anunț: susținerea proiectului', '89f4da4734834a2da2f1ea566338df89'],
            ['Anunț: nota la etapa a doua', 'bb81623ee21a480cad7fe76ce665acd2'],
            ['Rezultat final, august 2026', 'b6e958165fe44a9bbad2860c43210b8d'],
          ])}
        />
        <p>
          <Ext href={`${OFFICIAL}/posturi-vacante`}>Concursul de proiecte de management: toate documentele și modelele</Ext>
        </p>
      </Section>
      <Section title="Legislație" id="legislatie">
        <Docs
          items={[
            ['OUG 21/2007, instituțiile de spectacole și concerte', just('public/detaliidocument/79172')],
            ['OUG 189/2008, managementul instituțiilor publice de cultură', just('Public/DetaliiDocument/99863')],
            ['Legea 544/2001, accesul la informațiile de interes public', just('public/detaliidocument/31413')],
            ['Legea 52/2003, transparența decizională', just('public/detaliidocument/41571')],
            ['Legea 8/1996, dreptul de autor', just('public/detaliidocument/7816')],
            ['Legea 98/2016, achizițiile publice', just('public/detaliidocument/178667')],
          ]}
        />
        <p>
          <Ext href={`${OFFICIAL}/general-5`}>Lista completă a actelor normative</Ext>
        </p>
      </Section>
      <Section title="Arhivă și alte documente" id="arhiva" tint>
        <Docs
          items={[
            ['Anunțuri, comunicate și alte documente', `${OFFICIAL}/transparenta/documente`],
            ['Arhiva documentelor', `${OFFICIAL}/transparenta/arhiva-documente`],
            ['Pagina „Transparență” a teatrului', `${OFFICIAL}/transparenta`],
          ]}
        />
        <Todo>
          proiectele de acte normative în consultare, actele adoptate și registrul propunerilor. Pagina oficială are doar
          titlurile.
        </Todo>
      </Section>
    </>
  )
}
