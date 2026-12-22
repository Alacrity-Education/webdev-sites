import React from 'react'

/**
 * First screen of the home page: the bow of a ship at the waterline. Its plates show the work on the
 * services list: weld seams, one plate of bare steel, one freshly painted. The hull and the water run
 * far past the viewBox, so the drawing reaches both edges of any screen (see .hull in globals.css).
 */
export const HullDrawing: React.FC = () => (
  <svg aria-hidden="true" className="hull" viewBox="0 0 800 640">
    <defs>
      <clipPath id="corp">
        <path d="M22 96 C300 150 620 168 1000 168 H3200 V612 H250 C190 612 176 596 170 580 C120 588 78 566 78 536 C78 508 118 494 166 498 C164 478 149 461 142 440 C104 326 60 214 22 96Z" />
      </clipPath>
    </defs>
    <rect fill="#dcd6d4" height="800" width="7000" x="-3000" y="470" />
    <g clipPath="url(#corp)">
      <rect fill="#211f20" height="640" width="3400" />
      {/* bare steel, then fresh paint */}
      <path d="M340 232 H560 V322 H340Z" fill="#c9c3c1" />
      <path d="M560 232 H780 V322 H560Z" fill="#b03d1b" />
      <rect fill="#b03d1b" height="240" width="3400" y="424" />
      <rect fill="#f4efee" height="10" width="3400" y="414" />
      <g fill="none" stroke="#5a5557" strokeWidth="3">
        <path d="M0 232 H340 M780 232 H3200 M0 322 H340 M780 322 H3200" />
        <path d="M230 100 V232 M450 100 V232 M670 100 V232 M890 100 V232 M1110 100 V232 M1330 100 V232 M1550 100 V232 M1770 100 V232" />
        <path d="M1000 232 V322 M1220 232 V322 M1440 232 V322 M1660 232 V322 M1880 232 V322" />
        <path d="M230 322 V414 M450 322 V414 M670 322 V414 M890 322 V414 M1110 322 V414 M1330 322 V414 M1550 322 V414 M1770 322 V414" />
      </g>
      <path d="M340 232 H780 M340 322 H780 M340 232 V322 M560 232 V322 M780 232 V322" fill="none" stroke="#f4efee" strokeDasharray="0 4.5" strokeLinecap="round" strokeWidth="7" />
      <path d="M0 516 H3200 M340 424 V516 M560 424 V516 M780 424 V516 M1000 424 V516 M1220 424 V516 M1440 424 V516 M1660 424 V516 M450 516 V640 M670 516 V640 M890 516 V640 M1110 516 V640 M1330 516 V640 M1550 516 V640" fill="none" stroke="#852e16" strokeWidth="3" />
      {/* water in front of the hull */}
      <rect fill="#211f20" height="200" opacity=".22" width="3400" y="470" />
    </g>
    {/* bulwark rail and hawse pipe */}
    <path d="M22 96 C300 150 620 168 1000 168 H3200" fill="none" stroke="#b03d1b" strokeWidth="10" />
    <circle cx="164" cy="186" fill="#f4efee" r="13" />
    <circle cx="164" cy="186" fill="#5a5557" r="7" />
    <path d="M-3000 470 H3400" stroke="#fff" strokeWidth="4" />
  </svg>
)
