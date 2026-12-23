import React from 'react'

/** The company's wordmark, redrawn from its banner: slanted letters joined by a shaft,
 *  a square red dot and the long bar of the T. Letters take the text colour. */
export const Logo: React.FC = () => (
  <svg aria-label="Presint" className="logo" role="img" viewBox="-12 0 1322 309">
    <g transform="translate(61.2) skewX(-11.2)">
      <path
        d="M0 309V102H122Q193 102 193 170T122 240H82V309zM80 150V188H100Q117 188 117 169T100 150zM211 309V102H332Q398 102 398 164Q398 207 362 224L403 309H318L290 240V309zM289 150V184H304Q321 184 321 167T304 150zM430 309V102H583V150H508V181H568V228H508V261H585V309zM783 309V102H861V309zM898 309V102H972L1026 212V102H1105V309H1032L976 196V309zM1145 309V64H896V0H1305V64H1223V309zM-9 196H1232V215H-9z"
        fill="currentColor"
        fillRule="nonzero"
      />
      <path d="M752 153C738 133 712 128 686 130C652 133 634 150 638 172C642 194 668 199 694 205C722 211 738 222 734 246C729 274 700 283 670 281C642 279 622 266 610 244" fill="none" stroke="currentColor" strokeWidth="58" />
      <path className="logo-dot" d="M778 0H860V64H778z" />
    </g>
  </svg>
)
