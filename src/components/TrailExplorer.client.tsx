'use client'
import Link from 'next/link'
import React, { useMemo, useState } from 'react'
import type { Trail, TrailMapData } from '@/types'
import { TrailMap } from './TrailMap'
import { Waymark, waymarkName } from './Waymark'

export const km = (n: number) => `${n.toLocaleString('ro-RO', { maximumFractionDigits: 1 })} km`
const winterNote = (t: Pick<Trail, 'winter' | 'winterKind'>) =>
  t.winterKind === 'ok' ? t.winter : t.winterKind === 'partial' ? 'închis sau nerecomandat pe o porțiune' : 'interzis sau nerecomandat'

type Row = Pick<Trail, 'number' | 'title' | 'area' | 'from' | 'to' | 'waymark' | 'difficulty' | 'summer' | 'winter' | 'winterKind' | 'lengthKm' | 'ascent' | 'path' | 'label'>

/** The map and the list of trails: filters narrow both, and pointing at a row lifts its line on the map. */
export const TrailExplorer: React.FC<{ trails: Row[]; map: Pick<TrailMapData, 'viewBox' | 'unitsPerKm' | 'places'> }> = ({ trails, map }) => {
  const [area, setArea] = useState('')
  const [winter, setWinter] = useState(false)
  const [active, setActive] = useState<number | null>(null)
  const areas = useMemo(() => [...new Set(trails.map((t) => t.area))].sort((a, b) => Number(a.startsWith('Din')) - Number(b.startsWith('Din'))), [trails])
  const rows = trails.filter((t) => (!area || t.area === area) && (!winter || t.winterKind === 'ok'))
  return (
    <div className="explorer">
      <div className="explorer-map">
        <TrailMap map={map} trails={trails} active={active} visible={rows.map((r) => r.number)} title="Harta schematică a celor 19 trasee marcate; lista de alături le descrie pe fiecare" />
        <p className="note">Hartă schematică, desenată după tracklogurile GPS publicate de asociație. Nu înlocuiește harta turistică.</p>
      </div>
      <div className="explorer-list">
        <div className="filters">
          <fieldset>
            <legend>De unde pleci</legend>
            {['', ...areas].map((a) => (
              <label key={a} className="chip">
                <input type="radio" name="zona" checked={area === a} onChange={() => setArea(a)} />
                <span>{a || 'Oriunde'}</span>
              </label>
            ))}
          </fieldset>
          <fieldset>
            <legend>Iarna</legend>
            <label className="chip">
              <input type="checkbox" checked={winter} onChange={(e) => setWinter(e.target.checked)} />
              <span>Doar cele practicabile iarna</span>
            </label>
          </fieldset>
        </div>
        <p role="status" className="count">
          {rows.length === 0 ? 'Niciun traseu nu se potrivește. Alege alt punct de plecare.' : rows.length === 1 ? 'Un traseu' : `${rows.length} trasee`}
        </p>
        <ol className="trail-rows">
          {rows.map((t) => (
            <li key={t.number} onPointerEnter={() => setActive(t.number)} onPointerLeave={() => setActive(null)} onFocus={() => setActive(t.number)} onBlur={() => setActive(null)}>
              <Link href={`/trasee/${t.number}`}>
                <Waymark mark={t.waymark} label={false} />
                <span className="trail-rows-name">
                  <span className="trail-rows-no">
                    Traseul {t.number}, {waymarkName(t.waymark)}
                  </span>
                  <strong>
                    {t.from} – {t.to}
                  </strong>
                </span>
                <span className="trail-rows-data">
                  <span>{km(t.lengthKm)}</span>
                  <span>+{t.ascent} m</span>
                  <span>{t.summer}</span>
                  <span>{t.difficulty}</span>
                </span>
                <span className={`winter winter-${t.winterKind}`}>Iarna: {winterNote(t)}</span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
