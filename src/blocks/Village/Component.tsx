import React from 'react'
import { Paragraphs } from '@/components/Md'
import { VillageMap } from '@/components/TrailMap'
import { getTrailMap } from '@/data/site'

export const VillageBlock: React.FC<{ title: string; id?: string; text: string[]; rows: { culme: string; semn: string; usoare: string; medii: string }[]; note: string }> = async ({ title, id, text, rows, note }) => {
  const { village } = await getTrailMap()
  return (
    <section className="band tone-mint" id={id}>
      <div className="wrap village">
        <div>
          <h2>{title}</h2>
          <Paragraphs text={text} />
          <table>
            <thead>
              <tr>
                <th scope="col">Culmea</th>
                <th scope="col">Semnul</th>
                <th scope="col">Ușoare</th>
                <th scope="col">Medii</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.culme}>
                  <th scope="row">{r.culme}</th>
                  <td>{r.semn}</td>
                  <td>{r.usoare}</td>
                  <td>{r.medii}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="note">{note}</p>
        </div>
        <VillageMap map={village} title="Harta schematică a celor zece circuite din Costești: ghinda la vest, mărul la mijloc, bufnița la est" />
      </div>
    </section>
  )
}
