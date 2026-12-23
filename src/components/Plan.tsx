import React from 'react'
import { A, joined } from '@/components/Md'

export type PlanItem = { label: string; href: string }

/** Where each number sits on the plan, in the order of `items`. */
const DOTS = [
  [524, 414],
  [118, 118],
  [402, 160],
  [371, 484],
  [250, 38],
  [596, 530],
] as const

/**
 * First screen: the plan of a house and its yard, as an installer would mark it.
 * The areas the devices watch have the shape of the fins in the company's mark.
 */
export const Plan: React.FC<{ items: PlanItem[] }> = ({ items }) => (
  <div className="plan">
    <svg aria-hidden="true" viewBox="0 0 700 560">
      {/* yard, paths, trees */}
      <path className="plan-yard" d="M30 30h640v500H30z" />

      <path className="plan-path" d="M300 414h42v116h-42zM546 300h104v230H546z" />
      {[
        [610, 110, 34],
        [632, 200, 20],
        [440, 474, 22],
        [92, 474, 26],
      ].map(([x, y, r]) => (
        <circle className="plan-tree" cx={x} cy={y} key={x} r={r} />
      ))}

      {/* 5 perimeter beams, along the back and one side */}
      <g className="dev dev-5">
        <path className="plan-beam" d="M46 38h608M46 46h608M38 46v468" />
        <path className="plan-dot" d="M30 30h16v16H30zM654 30h16v16h-16zM30 514h16v16H30z" />
      </g>

      {/* rooms */}
      <path className="plan-floor" d="M90 90h420v320H90z" />

      {/* 2 motion detector: a quarter circle from the corner of the living room */}
      <g className="dev dev-2">
        <path className="plan-watch" d="M95 95h178a178 178 0 0 1-178 178z" />
      </g>
      {/* 3 smoke detector */}
      <g className="dev dev-3">
        <circle className="plan-ring" cx="402" cy="160" r="62" />
        <circle className="plan-ring" cx="402" cy="160" r="40" />
      </g>

      {/* walls, doors, windows */}
      <path className="plan-wall" d="M300 410H90V90h420v320H360M300 95v90M300 240v40H95M300 280h70M425 280h85" />
      <path className="plan-door" d="M300 410v-60a60 60 0 0 1 60 60M300 185a55 55 0 0 1 55 55h-55M370 280v55a55 55 0 0 0 55-55" />
      <path className="plan-window" d="M150 90h90M360 90h90M90 320v60M510 130v80M510 310v60M150 410h90" />
      {/* furniture, thin lines */}
      <path className="plan-thin" d="M200 236h84v30h-84zM210 226h64v10h-64zM440 300h56v90h-56zM440 322h56M110 300h70v44h-70zM110 390h80v-26h-80zM470 108h26v110h-26z" />
      <path className="plan-car" d="M572 322q26-12 52 0v84q-26 10-52 0zM578 344q20-8 40 0v14h-40zM580 386h36v10h-36z" />

      {/* 1 camera under the eaves, watching the drive */}
      <g className="dev dev-1">
        <path className="plan-watch plan-watch-red" d="M515 408h140q-6 112-140 116z" />
      </g>
      {/* fence, with the gates left open */}
      <path className="plan-fence" d="M300 530H30V30h640v500h-20M342 530h204" />
      {/* 6 sliding gate, 4 intercom beside the small gate */}
      <g className="dev dev-6">
        <path className="plan-gate" d="M546 530h104" />
        <path className="plan-dot" d="M534 520h14v20h-14zM648 520h14v20h-14z" />
      </g>
      <g className="dev dev-4">
        <path className="plan-gate" d="M300 530l42-42" />
        <path className="plan-dot" d="M364 516h14v26h-14z" />
      </g>

      {DOTS.map(([x, y], i) => (
        <g className={`plan-no dev dev-${i + 1}`} key={i}>
          <circle cx={x} cy={y} r="17" />
          <text dy=".36em" x={x} y={y}>
            {i + 1}
          </text>
        </g>
      ))}
    </svg>
    <ol>
      {items.map((i, n) => (
        <li key={i.href}>
          <span aria-hidden="true">{n + 1}</span>
          <A className={`to-${n + 1}`} href={i.href}>
            {joined(i.label)}
          </A>
        </li>
      ))}
    </ol>
  </div>
)
