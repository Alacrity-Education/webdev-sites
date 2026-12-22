import { Ext, PageHead, Photo } from '@/components/Parts'
import { getPhoto } from '@/site/data'
import { pageMeta } from '@/site/meta'

export const generateMetadata = () => pageMeta('victor-gorduza')

export default async function Page() {
  const portrait = await getPhoto(20)
  return (
    <>
      <PageHead title="Victor Gorduza" lead="Fondatorul muzeului și primul lui director." />
      <div className="wrap reading">
        <article className="prose">
          <p>Victor Gorduza s-a născut la Cetatea Albă, la 27 aprilie 1942. Doi ani mai târziu, familia s-a refugiat în România și, după război, s-a stabilit la Baia Mare.</p>
          <p>A absolvit Colegiul Național „Gheorghe Șincai” în 1960, apoi specialitatea Geografie la Universitatea „Babeș-Bolyai” din Cluj-Napoca. A predat geografia trei ani la Dumbrăvița, iar în 1966 s-a angajat îndrumător la Muzeul Județean Maramureș.</p>
          <h2>Lada cu 1.502 eșantioane</h2>
          <p>Într-un depozit al muzeului a găsit o ladă uitată, cu 1.502 eșantioane minerale. De aici a pornit dorința de a face la Baia Mare o expoziție permanentă de flori de mină.</p>
          <p>În 1973, a reprezentat muzeul, cu drept de veto, în comisiile care hotărau ce flori de mină pot părăsi zona. Astfel a contribuit la oprirea exodului lor spre piețele din vestul Europei.</p>
          <h2>De la o expoziție la un muzeu</h2>
          <p>În 1974 a organizat prima expoziție de flori de mină la Baia Mare și prima din țară, la Bacău. Între 1982 și 1986 a dus florile de mină în mai multe orașe din Austria.</p>
          <p>În 1988 a convins autoritățile județene să dea muzeului clădirea din B-dul Traian nr. 8. Expoziția s-a deschis la 6 noiembrie 1989. Trei ani mai târziu, Muzeul de Mineralogie a devenit instituție de sine stătătoare, cu Victor Gorduza director.</p>
          <p>A realizat 33 de expoziții în Europa și peste 25 de expoziții temporare în România.</p>
          <h2>Recunoaștere</h2>
          <dl className="facts">
            <div><dt>2001</dt><dd>Premiul „Grigore Antipa” al Ministerului Culturii și Cultelor, pentru muzeu</dd></div>
            <div><dt>2004</dt><dd>Ordinul „Meritul Cultural” în grad de Cavaler</dd></div>
            <div><dt>2009</dt><dd>Diploma de Excelență a Consiliului Județean Maramureș</dd></div>
            <div><dt>2014</dt><dd>După moartea sa, la 11 august, muzeul îi poartă numele, iar Consiliul Local îl face cetățean de onoare al municipiului Baia Mare</dd></div>
          </dl>
          <p className="muted source">Sursa: <Ext href="https://www.muzeuminbm.ro/victorgorduza/">pagina oficială</Ext></p>
        </article>
        <aside>
          <figure className="portrait"><Photo img={portrait} /><figcaption>Victor Gorduza (1942–2014)</figcaption></figure>
          <p><a href="/istoric">Istoricul muzeului</a></p>
        </aside>
      </div>
    </>
  )
}
