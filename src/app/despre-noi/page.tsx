import { Docs, Ext, PageHead, Todo } from '@/site/components/ui'
import { OFFICIAL, REGULATIONS } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/despre-noi',
  'Despre noi',
  'Centrul „Tradiții Clujene” cercetează, conservă și promovează cultura tradițională din județul Cluj. Misiune, structură și personal.',
)

export default function About() {
  return (
    <>
      <PageHead
        lead="Instituție publică de cultură din subordinea Consiliului Județean Cluj, dedicată promovării și conservării patrimoniului cultural imaterial."
        title="Despre noi"
      />
      <div className="wrap band with-side">
        <div className="prose">
          <h2>Ce facem</h2>
          <p>
            Cunoaștem tradiția prin cercetare, o păstrăm prin conservare și o punem în valoare prin spectacole,
            publicații și educație. Lucrăm cu patrimoniul culturii și artei tradiționale de pe teritoriul județului Cluj.
          </p>
          <p>
            Metoda noastră de lucru se sprijină pe trei idei: tradiție (datină), autenticitate și valoare spirituală.
            Îmbinăm cercetarea de tip academic cu păstrarea științifică a patrimoniului și cu valorificarea lui prin
            educație și divertisment.
          </p>
          <p>
            Până în 2025, instituția s-⁠a numit Centrul Județean pentru Conservarea și Promovarea Culturii Tradiționale
            Cluj. Numele vechi apare încă pe cărți, albume și documente.
          </p>
          <h2>Misiunea</h2>
          <ul>
            <li>producem, promovăm și conservăm spectacolul tradițional, prin folclor autentic;</li>
            <li>contribuim la păstrarea identității naționale;</li>
            <li>salvgardăm patrimoniul cultural imaterial, potrivit legii și prevederilor UNESCO;</li>
            <li>punem în valoare cultura tradițională în context internațional.</li>
          </ul>
          <h2 id="personal">Personal</h2>
          <dl className="steps">
            <div>
              <dt>Manager</dt>
              <dd>Adriana Irimieș</dd>
            </div>
            <div>
              <dt>Contabil-șef</dt>
              <dd>Camelia Chira</dd>
            </div>
            <div>
              <dt>Dirijor</dt>
              <dd>Tudor Căucean, Orchestra „Cununa Transilvană”</dd>
            </div>
          </dl>
          <p>
            <Todo>lista actualizată a personalului, după concursurile din 2026</Todo>
          </p>
          <p>
            <Ext href={`${OFFICIAL}/despre-noi/personal/`}>Echipa, așa cum apare pe site-⁠ul oficial</Ext>
          </p>
        </div>
        <aside>
          <h2>Structura</h2>
          <ul className="plain">
            <li>Compartimentul Proiecte Culturale și Cercetare „Tradiții Clujene”</li>
            <li>
              <a href="/orchestra">Orchestra „Cununa Transilvană”</a>
            </li>
            <li>Compartimentul Administrativ</li>
          </ul>
          <p>Managerul este sprijinit de un consiliu administrativ și de un consiliu artistic.</p>
          <h2>Documente</h2>
          <Docs items={[...REGULATIONS.slice(0, 3), { label: 'Raport de activitate 2025', href: `${OFFICIAL}/raport-de-activitate-2025/`, note: '24 martie 2026' }]} />
          <p className="more">
            <a href="/informatii-publice">Toate informațiile publice</a>
          </p>
        </aside>
      </div>
    </>
  )
}
