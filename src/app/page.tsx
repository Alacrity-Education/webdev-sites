import type { Metadata } from 'next'

import anunturi from '../../content/anunturi.json'
import hotarari from '../../content/hotarari.json'
import { dataRo } from '@/site/data'
import { Rand } from '@/site/ListaTrasee'
import { TRASEE } from '@/site/trasee'
import { EMAIL, Ext, Lipsa, Nota, Tel, meta, of } from '@/site/ui'

export const metadata: Metadata = {
  ...meta('Prima pagină', 'Trasee, reguli de vizitare, tarife, avize și anunțuri publice ale Administrației Parcului Natural Porțile de Fier, Orșova.'),
  title: 'Parcul Natural Porțile de Fier',
}

const ALESE = ['cazanele-mici', 'cazanele-mari', 'alion', 'trescovat']

export default function Acasa() {
  const h = hotarari[0]!
  return (
    <main id="continut">
      <section className="erou">
        <img
          className="erou-foto"
          src="/images/cazanele-dunarii-1696.webp"
          srcSet="/images/cazanele-dunarii-900.webp 900w, /images/cazanele-dunarii-1696.webp 1696w"
          sizes="(max-width: 760px) 150vw, 100vw"
          width="1696" height="1170" fetchPriority="high"
          alt="Dunărea trece printre pereții de calcar ai Cazanelor, văzută de sus, vara"
        />
        <div className="erou-panou">
          <h1>Parcul Natural Porțile de Fier</h1>
          <p>Defileul Dunării, de la Baziaș la Gura Văii: 15 trasee marcate și 18 rezervații.</p>
          <div className="butoane">
            <a className="buton buton-galben" href="/trasee">Trasee turistice</a>
            <a className="buton buton-contur" href="/reguli-de-vizitare">Reguli de vizitare</a>
          </div>
        </div>
      </section>

      <section className="banda cadru doua doua-larg">
        <div>
          <h2>Înainte de drum</h2>
          <ul className="linkuri" style={{ marginTop: '1.25rem' }}>
            <li><h3><a href="/restrictii-si-avertizari">Luați actul de identitate</a></h3><p>Tot parcul se află în regim de frontieră.</p></li>
            <li><h3><a href="/restrictii-si-avertizari#vipera">Atenție la vipera cu corn</a></h3><p>Purtați bocanci și priviți unde puneți piciorul și mâna.</p></li>
            <li><h3><a href="/reguli-de-vizitare">Rămâneți pe traseul marcat</a></h3><p>Accesul în parc este liber. Pentru zonele de protecție integrală, întrebați întâi administrația: poate fi nevoie de însoțitor sau de permis de acces.</p></li>
            <li><h3><a href="/tarife">Tarife de vizitare și ghidaj</a></h3><p>Tarife din 2013 și 2022, publicate de administrație.</p></li>
            <li><h3><a href="/avize">Cerere de aviz</a></h3><p>Pentru construcții, proiecte, cercetare și activități organizate.</p></li>
          </ul>
        </div>
        <div>
          <Nota titlu="Puncte de informare">
            <p><strong>Centrul de Vizitare Orșova</strong><br />Centru Civic nr. 2, 08:00–16:30, tot anul</p>
            <p><strong>Dubova, Mraconia și Coronini</strong><br />1 mai – 30 septembrie, 08:00–16:30</p>
            <p><strong>Starea traseelor</strong><br /><Tel /> sau <a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
          </Nota>
          <div style={{ marginTop: '1.25rem' }}>
            <Lipsa>starea la zi a traseelor (deschis, închis, porțiuni avariate) și zilele de deschidere și adresa confirmată ale Centrului de Vizitare. <a href="/contact#centrul-de-vizitare">Cele două adrese publicate</a>.</Lipsa>
          </div>
        </div>
      </section>

      <section className="banda banda-gri">
        <div className="cadru">
          <div className="cap">
            <h2>Trasee marcate</h2>
            <a href="/trasee">Toate cele 15 trasee</a>
          </div>
          <ul className="lista-trasee">
            {ALESE.map((s) => <Rand key={s} t={TRASEE.find((t) => t.slug === s)!} />)}
          </ul>
        </div>
      </section>

      <section className="banda cadru">
        <div className="cap">
          <h2>Anunțuri și informații publice</h2>
          <a href="/anunturi">Toate anunțurile</a>
        </div>
        <ul className="linkuri">
          {anunturi.slice(0, 2).map((a) => (
            <li key={a.data}>
              <p className="data">{dataRo(a.data)}</p>
              <h3><a href={`/anunturi#a-${a.data}`}>{a.titlu}</a></h3>
              <p>{a.stare}</p>
            </li>
          ))}
          <li>
            <p className="data">{dataRo(h.data)}</p>
            <h3><Ext href={h.url}>{`Hotărârea Comitetului Director nr. ${h.nr}`}</Ext></h3>
            <p><a href="/informare-publica#comitet-director">Toate hotărârile din 2025 și 2026</a></p>
          </li>
          <li>
            <p className="data">11 februarie 2026</p>
            <h3><a href="/plan-de-management">Planul de management a fost aprobat</a></h3>
            <p>Ordinul 244/2026, Monitorul Oficial nr. 112 bis</p>
          </li>
        </ul>
      </section>

      <section className="banda banda-gri">
        <div className="cadru doua">
          <div>
            <h2>O arie protejată locuită</h2>
            <p style={{ marginTop: '1rem' }}>Parcul se întinde pe malul românesc al Dunării, peste munții Locvei și Almăjului și o parte din munții și podișul Mehedinți. Aici cresc laleaua de Cazane și pinul negru de Banat și trăiesc vipera cu corn și țestoasa lui Hermann.</p>
            <p style={{ marginTop: '0.9rem' }}>Este parc natural, categoria V IUCN: protejează un peisaj format de oameni și natură împreună. Lucrează cu Parcul Național Djerdap, de pe malul sârbesc.</p>
            <p style={{ marginTop: '1.25rem' }}><a href="/informatii-generale">Informații generale</a></p>
          </div>
          <img src={of('poze_fl/Tulipa%20hungarica.jpg')} width="800" height="599" loading="lazy" alt="Două lalele galbene de Cazane, înflorite lângă stâncă" style={{ borderRadius: 4, width: '100%' }} />
        </div>
        <div className="cadru">
          <dl className="cifre">
            <div><dt>128.196 ha</dt><dd>suprafața reglementată de planul de management<small>Planul de management, 2026</small></dd></div>
            <div><dt>18</dt><dd>rezervații naturale<small>Site-ul administrației</small></dd></div>
            <div><dt>3</dt><dd>situri Natura 2000<small>Site-ul administrației</small></dd></div>
            <div><dt>Ramsar</dt><dd>zonă umedă de importanță internațională, din 2009<small>Monografia parcului, 2021</small></dd></div>
          </dl>
        </div>
      </section>
    </main>
  )
}
