import React from 'react'

/** The company's mark, redrawn from its logo: ten red plates, four of them with a cut corner. */
export const Mark: React.FC = () => (
  <path d="M0 0h72v54H0zM82 0h18l34 34v20H82zM198 0h-18l-34 34v20h52zM210 0h64v54h-64zM82 65h52v55H82zM146 65h52v55h-52zM0 136h72v53H0zM82 189h18l34-34v-19H82zM198 189h-18l-34-34v-19h52zM210 136h64v53h-64z" />
)

export const Logo: React.FC = () => (
  <svg aria-label="Data Consult" className="logo" role="img" viewBox="55 56 1538 189">
    <g fill="#f00" transform="translate(55 56)">
      <Mark />
    </g>
    <path
      d="M393 80h55a72 72 0 0 1 0 144h-55zM432 112v80h12a40 40 0 0 0 0-80zM513 224l57-144h37l53 144h-43l-8-24h-47l-8 24zM574 170h26l-13-40zM640 80h95v32h-27v112h-40V112h-28zM715 224l56-144h37l54 144h-44l-8-24h-46l-8 24zM776 170h26l-13-40z"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="M967 99a65 65 0 1 0 0 106M1107 152a65 65 0 1 0-130 0a65 65 0 1 0 130 0zM1128 224V98l110 108V80M1332 104c-8-12-20-17-34-17-22 0-34 14-34 30 0 21 20 27 34 32 20 7 35 16 35 35 0 20-17 33-37 33-20 0-34-12-39-29M1358 80v95a41 42 0 0 0 82 0V80M1473 80v137h54M1505 87h87M1551 87v137"
      fill="none"
      stroke="currentColor"
      strokeMiterlimit="8"
      strokeWidth="14"
    />
  </svg>
)
