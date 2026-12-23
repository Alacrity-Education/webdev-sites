import React from 'react'

/** The company's logo, redrawn from the published one. `full` adds the line under the name, which is
 *  too small to read in the bar. The thin tilted frame is the motif of the site (see .frame). */
export const Logo: React.FC<{ alt?: string; full?: boolean }> = ({ alt, full }) => {
  const h = full ? 53 : 39
  return (
    <svg aria-hidden={alt ? undefined : true} aria-label={alt} className="logo" role={alt ? 'img' : undefined} viewBox={`0 0 216 ${h + 8}`}>
      <path d={`M4 4H212V${4 + h}H4Z`} fill="#00aeef" />
      <path d={`M11 8.5 202.5 .8 204.5 ${h - 0.5} 13.5 ${h + 7}Z`} fill="none" stroke="#231f20" strokeWidth=".8" />
      <g transform="translate(-4 -5)">
        <path d="M29.5 17H46.5Q50 17 50 20.5V25.6L46 22.4V20.2H29.9V36.8H46V31L50 34.2V36.5Q50 40 46.5 40H29.5Q26 40 26 36.5V20.5Q26 17 29.5 17Z" fill="#fff" />
        <g fill="#231f20">
          <path d="M60 17H63.9V36.8H81V17H84.9V36.5Q84.9 40 81.4 40H63.5Q60 40 60 36.5Z" />
          <path d="M100.5 17H116.5Q120 17 120 20.5V23.2H116.6V20.2H100.6V26.4H116.5Q120 26.4 120 29.9V36.5Q120 40 116.5 40H99.6Q96 40 96 36.5V33H99.6V36.8H116.5V29.8H100.5Q97 29.8 97 26.3V20.5Q97 17 100.5 17Z" />
          <path d="M135.5 17H152.5Q156 17 156 20.5V25.6L152 22.4V20.2H135.9V36.8H152V31L156 34.2V36.5Q156 40 152.5 40H135.5Q132 40 132 36.5V20.5Q132 17 135.5 17Z" />
          <path d="M169.5 17H189.5Q193 17 193 20.5V36.5Q193 40 189.5 40H169.5Q166 40 166 36.5V20.5Q166 17 169.5 17ZM169.8 20.2V36.8H189.2V20.2Z" fillRule="evenodd" />
          {full && (
            <text fontSize="7.4" fontWeight="600" textLength="166" x="26.5" y="53.5">
              CONSTRUCȚII METALICE PROFESIONISTE
            </text>
          )}
        </g>
      </g>
    </svg>
  )
}

/** The logo's thin tilted frame, drawn over its parent. */
export const Frame: React.FC = () => (
  <svg aria-hidden="true" className="frame" preserveAspectRatio="none" viewBox="0 0 100 100">
    <path d="M1.5 5 98 0 98.8 95 2.5 100Z" fill="none" stroke="currentColor" vectorEffect="non-scaling-stroke" />
  </svg>
)
