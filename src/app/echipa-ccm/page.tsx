import { Ext, PageHead, Pic } from '@/site/components/ui'
import { photo } from '@/site/content'
import { FID } from '@/site/facts'
import { pageMeta } from '@/site/meta'
import { MANAGER_CV, TEAM } from '@/site/team'

export const metadata = pageMeta(
  '/echipa-ccm',
  'Echipa CCM',
  'Conducerea, personalul artistic și compartimentele Centrului Cultural Municipal Râmnicu Vâlcea.',
)

export default async function Team() {
  const all = await photo(8)
  return (
    <>
      <PageHead lead="Conducere, compartimente și personal artistic." title="Echipa CCM" />
      <Pic className="wide" photo={all} sizes="(max-width: 700px) 1050px, 100vw" />
      <div className="wrap band teams">
        {TEAM.map((g) => (
          <section id={g.id} key={g.id}>
            <h2>{g.title}</h2>
            <ul>
              {g.people.map(([role, name]) => (
                <li key={name}>
                  <strong>{name}</strong>
                  <span>{role}</span>
                  {role === 'Manager' && <Ext href={MANAGER_CV}>CV (PDF)</Ext>}
                </li>
              ))}
            </ul>
            {g.id === 'artistic' && (
              <p>
                <Ext href={`${FID}/membrii-orchestrei-simfonice/`}>Membrii orchestrei</Ext>
                <br />
                <Ext href={`${FID}/corul-euphonia/`}>Membrii Corului Euphonia</Ext>
                <br />
                <span className="todo">De completat: actorii Teatrului Ariel</span>
              </p>
            )}
          </section>
        ))}
      </div>
    </>
  )
}
