'use client'
import React, { useEffect, useRef, useState } from 'react'

/**
 * The first screen: a signalled crossing with a push button, drawn after the company's photos from
 * Sibiu and Târgu Mureș. Nothing moves until the visitor presses the button; one press runs one cycle.
 */
type Phase = 'idle' | 'wait' | 'amber' | 'clear' | 'walk' | 'blink' | 'stop' | 'ready'
const CYCLE: [Phase, number][] = [
  ['wait', 1500],
  ['amber', 1700],
  ['clear', 900],
  ['walk', 6000],
  ['blink', 2400],
  ['stop', 1000],
  ['ready', 1000],
]
const SAY: Partial<Record<Phase, string>> = { wait: 'Așteptați.', walk: 'Verde pentru pietoni.', stop: 'Roșu pentru pietoni.' }

const Lamp: React.FC<{ x: number; y: number; colour: string; on: boolean; blink?: boolean; children?: React.ReactNode }> = ({ x, y, colour, on, blink, children }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle className="cr-door" r="45" />
    <g className={`cr-lamp cr-${colour}${on ? ' on' : ''}${blink ? ' blink' : ''}`}>
      <circle r="36" />
      {children}
    </g>
    <path className="cr-visor" d="M-45 4A45 45 0 0 1 45 4L37 4A37 37 0 0 0 -37 4Z" />
  </g>
)

const Standing = () => <path className="cr-man" d="M0-20V6M-5 6V26M5 6V26M-10-9V8M10-9V8M-5-12H5" />
const Walking = () => <path className="cr-man" d="M1-20L0 4L-10 26M0 4L8 14L10 26M1-12L-10-4L-12 4M1-12L10-3L15-6" />

export const Crossing: React.FC = () => {
  const [phase, setPhase] = useState<Phase>('idle')
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])

  const run = (i: number) => {
    const step = CYCLE[i]
    setPhase(step ? step[0] : 'idle')
    if (step) timer.current = setTimeout(() => run(i + 1), step[1])
  }
  const is = (...p: Phase[]) => p.includes(phase)
  const walk = is('walk', 'blink')

  return (
    <div className="crossing">
      <svg aria-hidden="true" viewBox="0 0 460 640">
        <rect className="cr-pole" height="634" rx="5" width="24" x="218" y="6" />
        <path className="cr-arm" d="M190 70H270M190 300H230M230 200H270" />
        <rect className="cr-head" height="318" rx="16" width="114" x="86" y="24" />
        <Lamp colour="red" on={is('clear', 'walk', 'blink', 'stop', 'ready')} x={143} y={81} />
        <Lamp colour="amber" on={is('amber', 'ready')} x={143} y={183} />
        <Lamp colour="green" on={is('idle', 'wait')} x={143} y={285} />
        <rect className="cr-head" height="216" rx="16" width="114" x="260" y="24" />
        <Lamp colour="red" on={!walk} x={317} y={81}>
          <circle className="cr-face" cy="-26" r="5.5" />
          <Standing />
        </Lamp>
        <Lamp blink={is('blink')} colour="green" on={walk} x={317} y={183}>
          <circle className="cr-face" cx="2" cy="-26" r="5.5" />
          <Walking />
        </Lamp>
        <rect className="cr-plate" height="148" rx="8" width="340" x="60" y="364" />
        <g className="cr-text">
          <text className="cr-title" x="80" y="396">Dacă doriți să traversați:</text>
          <circle cx="88" cy="421" fill="#d93522" r="6" />
          <text className={is('idle') ? 'now' : undefined} x="104" y="428">apăsați butonul</text>
          <circle cx="88" cy="454" fill="#e79a00" r="6" />
          <text className={is('wait', 'amber', 'clear') ? 'now' : undefined} x="104" y="461">așteptați culoarea verde</text>
          <circle cx="88" cy="487" fill="#0f8f63" r="6" />
          <text className={is('walk') ? 'now' : undefined} x="104" y="494">la semnalul verde, traversați</text>
        </g>
        <rect className="cr-box" height="104" rx="10" width="132" x="164" y="526" />
        <rect className="cr-screen" height="30" rx="4" width="112" x="174" y="536" />
        <text className={`cr-wait${is('wait', 'amber', 'clear') ? ' on' : ''}`} textAnchor="middle" x="230" y="557">AȘTEPTAȚI</text>
        <circle className="cr-push" cx="230" cy="598" r="23" />
      </svg>
      <button aria-disabled={!is('idle')} onClick={() => is('idle') && run(0)} type="button">
        <span className="sr">Buton pietonal: cereți verde în desen</span>
      </button>
      <p aria-live="polite" className="sr">
        {SAY[phase]}
      </p>
    </div>
  )
}
