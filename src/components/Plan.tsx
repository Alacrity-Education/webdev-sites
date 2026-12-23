import React from 'react'
import { Sign, type SignName } from './Sign'

const DEVICES: [SignName, number, number][] = [
  ['electrice', 115, 62], ['ventilare', 115, 150],
  ['sonorizare', 340, 62], ['electrice', 340, 150],
  ['retele', 640, 158],
  ['incendiu', 60, 250], ['antiefractie', 430, 250],
  ['electrice', 60, 345], ['electrice', 160, 345], ['electrice', 260, 345], ['electrice', 360, 345],
  ['incendiu', 160, 440], ['ventilare', 260, 440], ['antiefractie', 360, 440],
  ['electrice', 545, 335], ['interfoane', 640, 420],
]

/** The front page's drawing: the company's emblem as a building plan. The arrow is the supply line: it enters the
 *  distribution board, and the circuits lead from there to every device. The outer walls are the borders of the box
 *  around it (.plan-frame); 1 unit = var(--u), so walls and drawing always meet. */
export const Plan: React.FC = () => (
  <svg aria-label="Plan de clădire: racordul electric intră în tablou, iar de acolo circuitele duc la corpuri de iluminat, rețea de date, camere video, detectoare de incendiu, difuzoare, interfon și ventilație." className="plan" role="img" viewBox="0 0 680 500">
    <path className="wall wall-room" d="M0 0V219.5M0 280.5V500" />
    <path className="wall" d="M0 215H155M205 215H250M300 215H470M520 215H680M230 0V215M455 0V215M0 285H310M390 285H455V500" />
    <path className="door" d="M155 215V165A50 50 0 0 1 205 215M250 215V165A50 50 0 0 1 300 215M520 215V165A50 50 0 0 0 470 215M310 285V325A40 40 0 0 0 350 285A40 40 0 0 0 390 325V285" />
    <path className="gap" d="M500 508H570" />
    <path className="door" d="M500 500V430A70 70 0 0 1 570 500" />
    <path className="circuit" d="M550 130V250H60M115 250V62M340 250V62M640 158V250H550M210 250V345M60 345H360M160 345V440M260 345V440M360 345V440M545 250V335M640 250V420" />
    <path className="board" d="M522 112H578V150H522z" />
    <path className="breakers" d="M534 123V139M545 123V139M556 123V139M567 123V139" />
    <path className="bolt" d="M669-95 676-88 590-16H696L680 0 599 69 608 98H556L578 44 590 59 659 0H556L566-9z" />
    {DEVICES.map(([name, x, y]) => (
      <Sign key={`${x},${y}`} name={name} x={x} y={y} />
    ))}
  </svg>
)
