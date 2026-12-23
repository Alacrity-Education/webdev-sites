import type { Metadata } from 'next'

import { BRAD, CUI, REG } from '@content/company'
import { photos } from '@content/photos'
import { PageHead, Picture } from '@/components/Bits'
import { Routes } from '@/components/Routes'

export const metadata: Metadata = {
  title: 'Despre noi',
  description: 'Kargo Express, firmă de transport din Brad: transport rutier de mărfuri din 2004 și transport de persoane din 2006.',
}

export default function About() {
  return (
    <>
      <PageHead title="Despre noi" lead={<>„Connecting Europe” este deviza după care <span className="nb">ne-am</span> ghidat.</>} />
      <div className="wrap section about">
        <div className="text">
          <p>S.C. Kargo Express S.R.L. este o companie cu capital integral privat. Activăm în transportul rutier de mărfuri din 2004, în paralel cu activități comerciale.</p>
          <p>Căutăm soluții optime de transport și logistică și modelăm oferta după necesarul fiecărui client. Oferim sprijin colegilor transportatori și suport logistic firmelor partenere.</p>
          <p>Numele nostru se leagă de curieratul rapid, intern și internațional, și de transporturile de mic tonaj, până la 3,5 t.</p>
          <p>Din 2006 transportăm și persoane, cu microbuze și autocare, pe diferite rute și prin convenții cu firme.</p>
        </div>
        <Picture photo={photos.convoyFront} eager />
      </div>
      <div className="wrap section-tail">
        <dl className="years">
          <div><dt>2004</dt><dd>Începem transportul rutier de mărfuri</dd></div>
          <div><dt>2006</dt><dd>Începem transportul de persoane</dd></div>
          <div><dt>2010</dt><dd>Peste 200 de clienți activi la sfârșitul anului</dd></div>
        </dl>
      </div>
      <div className="band"><div className="wrap section"><Routes /></div></div>
      <section className="wrap section">
        <h2>Datele firmei</h2>
        <dl className="facts">
          <div><dt>Denumire</dt><dd>S.C. Kargo Express S.R.L.</dd></div>
          <div><dt>Registrul Comerțului</dt><dd>{REG}</dd></div>
          <div><dt>CUI</dt><dd>{CUI}</dd></div>
          <div><dt>Sediul central</dt><dd>{BRAD.street}, {BRAD.town}</dd></div>
        </dl>
      </section>
    </>
  )
}
