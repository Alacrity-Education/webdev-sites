import React from 'react'
import type { Action } from '@/types'

// The product groups written along the curve of the company's own header, in the same order.
// `shift` moves a long label along itself, off the slope of the thread.
const STOPS: (Action & { x: number; y: number; shift?: string })[] = [
  { label: 'implanturi', href: '/produse/implanturi', x: 5.2, y: 79 },
  { label: 'bisturie', href: '/produse/cutite', x: 14.2, y: 129 },
  { label: 'suturi', href: '/produse/suturi-neabsorbabile', x: 25.7, y: 182 },
  { label: 'substanțe de contrast', href: '/produse/solutii#coloranti', x: 34.7, y: 212, shift: '-12%' },
  { label: 'instrumentar titaniu și inox', href: '/produse/pense', x: 45.5, y: 235 },
  { label: 'soluții vâscoelastice', href: '/produse/solutii#ovd', x: 59.7, y: 240 },
  { label: 'teste diagnostice', href: '/produse/teste', x: 69.4, y: 231 },
  { label: 'câmpuri', href: '/produse/campuri', x: 78.1, y: 213 },
]
const NEEDLE =
  'M1205.7 198.9L1210.9 197.4L1216.1 195.7L1221.1 193.6L1226.6 192.6L1231.4 189.9L1236 186.9L1240.5 183.6L1244.7 180.1L1248.8 176.4L1252.5 172.4L1256.1 168.2L1259.4 163.8L1262.4 159.2L1265.2 154.4L1267.6 149.5L1269.8 144.4L1271.7 139.3L1273.2 134L1274.4 128.6L1275.4 123.2L1275.9 117.7L1276.2 112.2L1276.1 106.7L1275.7 101.2L1275 95.8L1274 90.4L1272.6 85L1270.9 79.8L1268.9 74.7L1266.6 69.7L1263.8 64.9L1260.8 60.4L1257.4 56.1L1253.8 52L1250 48.1L1246 44.5L1241.8 41.1L1237.4 38L1232.8 35.2L1228 32.7L1223.2 30.5L1218.2 28.6L1213.1 27.1L1208 26L1212.8 28.1L1217.5 30.4L1222 32.8L1226.4 35.6L1230.6 38.5L1234.6 41.7L1238.5 45L1242.1 48.6L1245.4 52.4L1248.6 56.4L1251.5 60.5L1254.1 64.7L1256.5 69.1L1258.6 73.6L1260.7 78.2L1262.4 82.8L1264 87.5L1265.2 92.3L1266.1 97.2L1266.8 102.1L1267.1 107.1L1267.2 112.1L1267 117L1266.4 122L1265.6 126.9L1264.5 131.7L1263.1 136.5L1261.4 141.2L1259.5 145.7L1257.2 150.2L1254.8 154.5L1252 158.6L1249.1 162.6L1245.9 166.4L1242.4 170L1238.8 173.4L1235 176.5L1231 179.5L1226.8 182.2L1222.4 184.6L1218.6 188.1L1213.9 190.1L1209.1 191.7L1204.3 193.1Z'

/** A suture thread with its curved needle, across the first screen. */
export const Thread: React.FC = () => (
  <div className="thread">
    <svg aria-hidden="true" viewBox="0 0 1440 300">
      <path className="thread-line" d="M-20 40C240 150 480 236 760 240C960 243 1100 222 1205 196" />
      {STOPS.map((s) => (
        <circle className="thread-knot" cx={s.x * 14.4} cy={s.y} key={s.label} r="6" />
      ))}
      <path className="thread-needle" d={NEEDLE} />
    </svg>
    <ul>
      {STOPS.map((s, i) => (
        <li data-above={i % 2 || undefined} key={s.label} style={{ left: `${s.x}%`, top: `${(s.y / 300) * 100}%`, '--shift': s.shift } as React.CSSProperties}>
          <a href={s.href}>{s.label}</a>
        </li>
      ))}
    </ul>
  </div>
)
