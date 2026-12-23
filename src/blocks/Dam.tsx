import React from 'react'
import { UI } from '@/i18n'
import type { Lang } from '@/types'

/**
 * Section through a dam with a radial gate, like the one in the firm's logo. Water, ground and
 * tailwater run past the edges of the drawing, so the section around it cuts them at the screen.
 * Heights that globals.css repeats: water at 150, ground at 560, of 575.
 */
export const Dam: React.FC<{ lang: Lang }> = ({ lang }) => {
  const t = UI[lang].dam
  return (
    <svg aria-label={t.title} className="dam" role="img" viewBox="0 0 720 575">
      <g aria-hidden="true">
        {/* behind the section: pier and deck */}
        <path className="pier" d="M285 108H682V330L650 372V560H285z" />
        <path className="deck" d="M250 96H700V112H250z" />
        <path className="rail" d="M364 96V72H690V96M405 72V96M446 72V96M487 72V96M528 72V96M569 72V96" />
        {/* water, held on the left */}
        <path className="tail" d="M480 470H3400V570H480z" />
        <path className="water" d="M-3000 150H364A240 240 0 0 0 350 362V570H-3000z" />
        <path className="slot" d="M296 150V360M316 150V360" />
        <path className="level" d="M20 134H42L31 150zM692 454H714L703 470z" />
        {/* the cut concrete, with the bottom outlet and its chamber */}
        <path
          className="concrete"
          d="M280 360H350C418 362 456 424 500 482C536 528 580 546 660 548H3400V570H280z"
        />
        <path className="ground" d="M-3000 560H3400V660H-3000z" />
        <path className="pipe" d="M280 494H404V520H280z" />
        <path className="pipe-dry" d="M404 494H509L532 520H404z" />
        <path className="chamber" d="M382 452H426V494H382z" />
        {/* the equipment */}
        <g className="steel">
          <path d="M572 270L343 200M572 270L343 336" />
          <path d="M430 227L424 312M500 248L498 291" />
          <path className="skin" d="M369 143A240 240 0 0 0 350 362" />
          <circle cx="572" cy="270" r="15" />
          <circle cx="348" cy="326" r="10" />
          <path className="thin" d="M404 446V500M390 446H418" />
          <path className="blade" d="M404 490V524" />
          <path className="thin" d="M262 96V26H350V96M306 26V48" />
          <path className="block" d="M294 48H318V66H294zM294 69H318V87H294z" />
          <path className="rod" d="M480 158L348 326" />
          <path className="cylinder" d="M532 98L456 185" />
          <path className="block" d="M610 46H650V96H610z" />
        </g>
        <path className="panel" d="M618 56H642M618 66H642M618 76H634" />
        {/* names */}
        <text textAnchor="end" x="246" y="78">
          {t.stoplog}
        </text>
        <text className="on-water" textAnchor="end" x="272" y="266">
          {t.gate}
        </text>
        <path className="lead on-water" d="M280 258H330" />
        <text x="540" y="160">
          {t.gear.map((l, i) => (
            <tspan dy={i ? '1.1em' : 0} key={l} x="540">
              {l}
            </tspan>
          ))}
        </text>
        <text className="on-water" textAnchor="end" x="262" y="450">
          {t.valve}
        </text>
        <path className="lead on-water" d="M270 442H280" />
        <path className="lead" d="M280 442H372L394 462" />
        <text textAnchor="end" x="700" y="32">
          {t.control}
        </text>
      </g>
    </svg>
  )
}
