import React from 'react'
import { TrailExplorer } from '@/components/TrailExplorer.client'
import { getTrailMap, getTrails } from '@/data/site'

export const TrailsBlock: React.FC<{ title: string; text: string }> = async ({ title, text }) => {
  const [trails, { village: _village, ...map }] = await Promise.all([getTrails(), getTrailMap()])
  return (
    <section className="band" id="lista">
      <div className="wrap">
        <div className="section-head section-head-row">
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <TrailExplorer
          map={map}
          trails={trails.map(({ number, title, area, from, to, waymark, difficulty, summer, winter, winterKind, lengthKm, ascent, path, label }) => ({ number, title, area, from, to, waymark, difficulty, summer, winter, winterKind, lengthKm, ascent, path, label }))}
        />
      </div>
    </section>
  )
}
