import type { Metadata } from 'next'

import { depts } from '@content/company'
import { photos } from '@content/photos'
import { Gap, Head, Reach, Shots } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Construcții și închirieri de utilaje',
  description: 'Construcții Labirint Com, județul Suceava: case la roșu și la cheie, hale industriale, drumuri și poduri, materiale, închirieri de utilaje.',
}

export default function Page() {
  return (
    <>
      <Head title="Construcții" lead="Case, hale, drumuri și poduri. Avem materiale de construcții și închiriem utilaje." aside={<Reach dept={depts.office} />}>
        <p className="jump"><a href="#civile">Civile</a><a href="#industriale">Industriale</a><a href="#drumuri-poduri">Drumuri și poduri</a><a href="#materiale">Materiale</a><a href="#utilaje">Utilaje</a></p>
      </Head>

      <section className="wrap section" id="civile">
        <h2>Construcții civile</h2>
        <div className="two">
          <div className="prose">
            <h3>Case la roșu</h3>
            <p>Construim fundația, pereții și structura acoperișului. Finisajele, învelitoarea (țiglă sau tablă) și instalațiile se adaugă ulterior.</p>
          </div>
          <div className="prose">
            <h3>Case la cheie</h3>
            <p>Clădiri complet finisate, la interior și la exterior. Sunt incluse instalațiile electrice și utilitățile, faianța, pardoselile și vopseaua.</p>
          </div>
          <div className="prose">
            <h3>Finisaje exterioare</h3>
            <ul><li>termoizolare</li><li>amenajări</li><li>placări</li><li>tencuieli</li><li>împrejmuiri</li><li>zugrăveli</li><li>alte lucrări exterioare</li></ul>
          </div>
          <div className="prose">
            <h3>Finisaje interioare</h3>
            <ul><li>tencuieli mecanizate sau clasice</li><li>placare cu rigips</li><li>șape, gresie și faianță</li><li>zugrăveli decorative</li><li>podele laminate</li></ul>
          </div>
        </div>
        <p className="note">La cerere, asigurăm și echipa pentru instalații electrice, sanitare și de încălzire.</p>
        <Shots items={[{ photo: photos.drywall }, { photo: photos.tiling }]} />
      </section>

      <section className="tint" id="industriale">
        <div className="wrap section prose">
          <h2>Construcții industriale</h2>
          <p>Realizăm la cheie spații industriale, hale de producție, parcuri logistice, showroomuri, supermarketuri și hipermarketuri.</p>
          <p>Serviciul cuprinde proiectarea, furnizarea și montajul structurii metalice, apoi panourile termoizolante și elementele de tinichigerie.</p>
        </div>
      </section>

      <section className="wrap section" id="drumuri-poduri">
        <div className="prose">
          <h2>Drumuri și poduri</h2>
          <p>Betonăm și reabilităm drumuri, construim poduri și podețe.</p>
        </div>
        <Shots kind="shots-large" items={[{ photo: photos.dozer }, { photo: photos.trench }]} />
      </section>

      <section className="tint" id="materiale">
        <div className="wrap section">
          <h2>Materiale pentru construcții</h2>
          <Shots kind="shots-tall" items={[{ photo: photos.sorting, caption: 'Stație de sortare' }, { photo: photos.concrete, caption: 'Stație de betoane' }, { photo: photos.steel, caption: 'Materiale de construcții' }]} />
        </div>
      </section>

      <section className="wrap section" id="utilaje">
        <div className="prose">
          <h2>Închirieri de utilaje</h2>
          <ul className="cols"><li>excavatoare</li><li>buldoexcavatoare</li><li>încărcătoare frontale</li><li>mini-încărcătoare</li><li>compactoare</li><li>vibrocompactoare</li><li>motocompresoare</li><li>grupuri electrogene</li><li>mașini de sudat polietilenă</li><li>buldozere</li><li>repartizatoare de mixturi</li><li>macarale</li><li>automacarale</li></ul>
          <p>Sunați înainte, ca să aflați ce utilaje sunt disponibile și la ce tarif.</p>
          <Gap>telefonul pentru construcții și pentru închirieri. Numărul din pagină este al administrației.</Gap>
        </div>
        <Shots items={[photos.roller, photos.backhoe, photos.loader, photos.excavator, photos.redBackhoe, photos.mini].map((photo) => ({ photo }))} />
      </section>
    </>
  )
}
