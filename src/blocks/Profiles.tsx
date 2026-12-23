import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Profile = { label: string; w: number; h: number }

const WOOD = ['#e3b071', '#cf924b', '#dba45f']
const BOX = { w: 116, h: 142 }

/** The published cross-sections drawn at one scale, in glued layers with their end grain. */
export const Profiles: React.FC<SectionProps & { items: Profile[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="profiles">
      {items.map(({ label, w, h }, n) => {
        const [x, y, layer] = [4, BOX.h - 22 - h, w / 3]
        return (
          <li key={label}>
            <svg aria-hidden="true" viewBox={`0 0 ${BOX.w} ${BOX.h}`}>
              {WOOD.map((fill, i) => {
                const left = x + i * layer
                // Neighbouring layers have their rings turned the other way.
                const cy = i % 2 ? y - 14 : y + h + 14
                return (
                  <g key={i}>
                    <clipPath id={`p${n}${i}`}>
                      <rect height={h} width={layer} x={left} y={y} />
                    </clipPath>
                    <rect fill={fill} height={h} width={layer} x={left} y={y} />
                    <g clipPath={`url(#p${n}${i})`} fill="none" stroke="#8a5420" strokeOpacity=".45" strokeWidth=".7">
                      {Array.from({ length: Math.ceil((h + 20) / 7) }, (_, r) => (
                        <ellipse cx={left + layer * (i === 1 ? 0.6 : 0.35)} cy={cy} key={r} rx={10 + r * 3.4} ry={18 + r * 7} />
                      ))}
                    </g>
                  </g>
                )
              })}
              <path d={`M${x + layer} ${y}v${h}M${x + 2 * layer} ${y}v${h}`} stroke="#7a4715" strokeWidth=".9" />
              <g stroke="#212125" strokeWidth=".8">
                <path d={`M${x} ${y + h + 7}h${w}M${x} ${y + h + 4}v6M${x + w} ${y + h + 4}v6`} />
                <path d={`M${x + w + 7} ${y}v${h}M${x + w + 4} ${y}h6M${x + w + 4} ${y + h}h6`} />
              </g>
              <text textAnchor="middle" x={x + w / 2} y={y + h + 19}>
                {w}
              </text>
              <text x={x + w + 12} y={y + h / 2 + 4}>
                {h}
              </text>
            </svg>
            <h3>{joined(label)}</h3>
            <p>
              {w} × {h} mm
            </p>
          </li>
        )
      })}
    </ul>
  </Section>
)
