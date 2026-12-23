import Link from 'next/link'
import React from 'react'
import type { SceneLink } from '@/types'

/*
 * The landscape on the home page: six drawings that meet edge to edge, in any order and in rows of
 * any length. At both edges of each one the far ridge stands at 112, the near hill at 160 and the
 * road at 200, so every drawing has to start and end there. Each layer runs a little further over
 * the edge than the one behind it, or a pale line shows where two drawings meet.
 */
const FIR = [[0, 0], [0.17, 0.3], [0.09, 0.3], [0.27, 0.54], [0.15, 0.54], [0.36, 0.77], [0.2, 0.77], [0.44, 1]] as const

const Fir: React.FC<{ x: number; h: number; base?: number; back?: boolean }> = ({ x, h, base = 200, back }) => {
  const top = base - h
  const foot = h * 0.9
  const at = (s: number) => FIR.map(([a, b]) => `${(x + s * a * h).toFixed(1)},${(top + b * foot).toFixed(1)}`)
  return (
    <>
      <rect className="ink" height={h * 0.12} width={h * 0.07} x={x - h * 0.035} y={base - h * 0.11} />
      <polygon className={back ? 'mid' : 'green'} points={[...at(1), ...at(-1).reverse()].join(' ')} />
    </>
  )
}

const Log: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <>
    <circle className="ink" cx={x} cy={y} r="10" />
    <circle className="light" cx={x} cy={y} r="7" />
    <circle className="grey" cx={x} cy={y} r="2.5" />
  </>
)

const Wheel: React.FC<{ x: number }> = ({ x }) => (
  <>
    <circle className="ink" cx={x} cy="191" r="9.5" stroke="#fff" strokeWidth="1.5" />
    <circle className="light" cx={x} cy="191" r="3.5" />
  </>
)

const SCENES: Record<string, { far: string; near: string; ground?: string; art: React.ReactNode }> = {
  forest: {
    far: 'M-.5 112 40 70 78 104 128 48 190 108 214 92 240.5 112',
    near: 'M-1.5 160 60 132 130 158 196 138 241.5 160',
    art: (
      <>
        <Fir back h={88} x={62} />
        <Fir back h={74} x={128} />
        <Fir h={128} x={34} />
        <Fir h={148} x={96} />
        <Fir h={74} x={206} />
        <Log x={138} y={190} />
        <Log x={158} y={190} />
        <Log x={178} y={190} />
        <Log x={148} y={172.7} />
        <Log x={168} y={172.7} />
        <Log x={158} y={155.4} />
      </>
    ),
  },
  quarry: {
    far: 'M-.5 112 34 90 70 116 140 62 240.5 112',
    near: 'M-1.5 160 40 146 241.5 160',
    art: (
      <>
        <path className="grey" d="M58 200V172H92V142H126V110H162V78H198L241 160V200Z" />
        <path className="line" d="M92 172H70M126 142H104M162 110H138M112 172V160M150 142V126M184 110V94M176 158V140M206 180V160M206 132V118" />
        <path className="ink" d="M100 200 138 158 176 200Z" />
        <path className="stone" d="M156 200 188 166 220 200Z" />
        <path className="inkline" d="M22 194 134 152" strokeWidth="7" />
        <path className="inkline" d="M52 184V200M92 168 82 200M92 168 102 200" strokeWidth="3" />
        <path className="green" d="M8 172H42L34 190H16Z" />
        <path className="ink" d="M14 190H36V200H14Z" />
      </>
    ),
  },
  concrete: {
    far: 'M-.5 112 56 86 110 114 176 76 240.5 112',
    near: 'M-1.5 160 70 142 160 156 200 146 241.5 160',
    art: (
      <>
        <path className="inkline" d="M124 58 226 190" strokeWidth="8" />
        <path className="inkline" d="M166 114V200M196 154V200" strokeWidth="3.5" />
        <path className="light" d="M84 38H130V80H84Z" />
        <path className="line2" d="M93 38V80M102 38V80M112 38V80M121 38V80" />
        <path className="ink" d="M82 33H132V39H82Z" />
        <path className="grey" d="M76 80H138V97L124 114H90L76 97Z" />
        <path className="ink" d="M118 46H140V64H118Z" />
        <path className="green" d="M80 114H134V170H80Z" />
        <path className="light" d="M85 122H104V131H85ZM109 122H129V131H109ZM85 146H104V155H85ZM109 146H129V155H109Z" />
        <path className="inkline" d="M84 170V200M130 170V200M84 172 130 198M130 172 84 198" strokeWidth="3.5" />
        <path className="grey" d="M46 82H68V152L60 166H54L46 152Z" />
        <path className="ink" d="M44 78H70V84H44Z" />
        <path className="inkline" d="M48 156V200M66 156V200" strokeWidth="3.5" />
      </>
    ),
  },
  bridge: {
    far: 'M-.5 112 48 60 96 110 150 70 200 104 240.5 112',
    near: 'M-1.5 160 50 138 96 176 146 178 200 142 241.5 160',
    ground: 'M-3 200H44L70 241H170L196 200H243V241H-3Z',
    art: (
      <>
        <path className="water" d="M66 234H174L170 241H70Z" />
        <path className="stone" d="M44 200H196V212H180A28 26 0 0 0 126 236V241H114V236A28 26 0 0 0 60 212H44Z" />
        <path className="ink" d="M36 194H204V204H36Z" />
        <path className="inkline" d="M40 184H200M44 184V196M70 184V196M96 184V196M120 184V196M144 184V196M170 184V196M196 184V196" strokeWidth="2.5" />
        <Fir h={62} x={22} />
        <Fir h={56} x={214} />
      </>
    ),
  },
  machines: {
    far: 'M-.5 112 60 78 116 108 180 64 240.5 112',
    near: 'M-1.5 160 80 146 150 162 210 144 241.5 160',
    art: (
      <>
        <path className="grey" d="M26 150Q48 128 70 140 84 132 96 150Z" />
        <path className="green" d="M12 146H108L101 181H22Z" />
        <path className="line" d="M36 147 38 180M60 147V180M84 147 82 180" />
        <path className="ink" d="M16 180H146V187H16ZM112 184V146H130L143 164 146 184Z" />
        <path className="light" d="M119 152H128L136 164H119Z" />
        <Wheel x={32} />
        <Wheel x={54} />
        <Wheel x={106} />
        <Wheel x={132} />
        <path className="inkline" d="M200 168 172 104 128 112" strokeWidth="8" />
        <path className="ink" d="M136 108 116 106 112 128 130 132Z" />
        <path className="green" d="M176 164H226V184H176Z" />
        <path className="green" d="M178 142H200V166H178Z" />
        <path className="light" d="M182 147H195V158H182Z" />
        <rect className="ink" height="15" rx="7.5" width="62" x="170" y="185" />
      </>
    ),
  },
  guesthouse: {
    far: 'M-.5 112 44 64 84 92 134 36 184 90 206 74 240.5 112',
    near: 'M-1.5 160 66 136 140 154 204 134 241.5 160',
    art: (
      <>
        <Fir back h={82} x={204} />
        <path className="inkline" d="M160 62 156 74 163 86 160 98" strokeWidth="4" />
        <path className="ink" d="M152 102H168V136H152Z" />
        <path className="light" d="M62 150H178V200H62Z" />
        <path className="ink" d="M120 84 196 158H184L120 98 56 158H44Z" />
        <path className="green" d="M120 97 180 154H60Z" />
        <path className="light" d="M108 126H132V146H108Z" />
        <path className="line2" d="M120 126V146" />
        <path className="ink" d="M58 154H182V160H58ZM110 172H130V200H110ZM72 170H96V186H72ZM144 170H168V186H144Z" />
        <path className="line" d="M84 170V186M156 170V186" />
        <Fir h={112} x={26} />
      </>
    ),
  },
}

const Scene: React.FC<{ name: string }> = ({ name }) => {
  const s = SCENES[name]
  if (!s) throw new Error(`content/pages: unknown scene "${name}"`)
  return (
    <svg aria-hidden="true" className="scene" height="240" viewBox="0 0 240 240" width="240">
      <path className="far" d={`${s.far}V201H-.5Z`} />
      <path className="near" d={`${s.near}V${s.ground ? 241 : 201}H-1.5Z`} />
      <path className="green" d={s.ground ?? 'M-3 200H243V241H-3Z'} />
      <path className="ink" d={s.ground ? 'M-3 198H40V204H-3ZM200 198H243V204H200Z' : 'M-3 198H243V204H-3Z'} />
      {s.art}
    </svg>
  )
}

/** The six activities as one landscape; each stretch links to its page. */
export const Landscape: React.FC<{ scenes: SceneLink[] }> = ({ scenes }) => (
  <ul className="landscape">
    {scenes.map((s) => (
      <li key={s.scene}>
        <Link href={s.href}>
          <Scene name={s.scene} />
          <span className="scene-text">
            <strong>{s.title}</strong>
            <span>{s.text}</span>
          </span>
        </Link>
      </li>
    ))}
  </ul>
)
