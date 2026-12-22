import React from 'react'
import { joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import { Section, type SectionProps } from './Section'

type Swatch = { name: string; colour: string }
type Chart = { image: string; swatches: Swatch[] }
type Palette = Record<string, Chart[]>

/** The company shows its colours as pictures with a sample every 65 px. Each sample here is that part of the
 *  picture, linked from nokiplast.ro, over a flat colour measured from it for when the picture does not load. */
const Sample: React.FC<{ chart: Chart; n: number }> = ({ chart, n }) => (
  <span
    className="sample"
    style={{ backgroundColor: chart.swatches[n]!.colour, backgroundImage: `url("${chart.image}")`, backgroundPosition: `0 -${9 + n * 65}px` }}
  />
)

export async function Colours({ sets, ...section }: SectionProps & { sets: { title: string; text?: string; palette: string }[] }) {
  const palette = await getGlobal<Palette>('colours')
  return (
    <Section {...section}>
      {sets.map((s) => (
        <div className="set" key={s.palette}>
          <h2>{s.title}</h2>
          {s.text && <p>{joined(s.text)}</p>}
          <ul className="swatches">
            {palette[s.palette]!.flatMap((chart) =>
              chart.swatches.map((w, n) => (
                <li key={w.name}>
                  <Sample chart={chart} n={n} />
                  <span lang="en">{w.name}</span>
                </li>
              )),
            )}
          </ul>
        </div>
      ))}
    </Section>
  )
}

/** A row of samples under a short text, leading to the whole palette. `only` shows one kind, all of it. */
export async function ColourStrip({ only, ...section }: SectionProps & { only?: string }) {
  const palette = await getGlobal<Palette>('colours')
  const pick: [string, number, number[]][] = [
    ['acryl', 0, [1, 2, 3]],
    ['standard', 0, [1]],
    ['standard', 1, [0]],
    ['other', 0, [4, 9, 10]],
    ['other', 1, [6, 8, 9, 19]],
  ]
  const shown = only ? palette[only]!.map((c, i): (typeof pick)[number] => [only, i, c.swatches.map((_, n) => n)]) : pick
  return (
    <Section {...section}>
      <div aria-hidden="true" className={only ? 'strip strip-8' : 'strip'}>
        {shown.flatMap(([key, c, ns]) => ns.map((n) => <Sample chart={palette[key]![c]!} key={`${key}${c}-${n}`} n={n} />))}
      </div>
    </Section>
  )
}
