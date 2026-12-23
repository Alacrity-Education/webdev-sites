import { photos, type Photo } from '@content/photos'
import { Inner, Pic } from '@/components/Bits'
import { paths, tr, type Lang } from '@/site/lang'

export function Gallery({ lang }: { lang: Lang }) {
  const t = tr(lang)
  const p = photos
  const groups: { title: string; text: string; href: string; link: string; list: Photo[] }[] = [
    { title: t('Service-ul', 'The workshop'), text: t('Aici tehnicienii găsesc și rezolvă problemele camioanelor.', 'Here our technicians find and solve truck problems.'), href: paths.service[lang], link: t('Ce lucrări facem', 'What we do'),
      list: [p.hala, p.cabina, p.electric, p.diagnoza, p.motor, p.tablou, p.clima, p.manometre, p.curte1, p.curte2, p.curte3] },
    { title: t('Flota', 'The fleet'), text: t('Camioanele noastre, conduse de șoferi profesioniști.', 'Our trucks, driven by professional drivers.'), href: paths.transport[lang], link: t('Despre transport', 'About transportation'), list: [p.trei, p.profil, p.flota] },
    { title: t('Sediul', 'The building'), text: t('Showroomul și recepția din Arad.', 'The showroom and reception in Arad.'), href: paths.about[lang], link: t('Despre noi', 'About us'), list: [p.hol, p.receptie] },
  ]
  return (
    <Inner lang={lang} title={t('Galerie foto', 'Photo gallery')} lead={t('Un tur în imagini al companiei: service-ul, flota și sediul din Arad.', 'A tour of the company in pictures: the workshop, the fleet and the building in Arad.')}>
      {groups.map((g) => (
        <section key={g.title}>
          <h2>{g.title}</h2>
          <p>{g.text} <a href={g.href}>{g.link}</a></p>
          <div className="gallery">{g.list.map((x) => <Pic key={x.url} photo={x} lang={lang} />)}</div>
        </section>
      ))}
    </Inner>
  )
}
