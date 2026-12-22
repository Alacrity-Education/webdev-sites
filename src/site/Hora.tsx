import React from 'react'

/** The motif: the „Hora de la Berești” vessel, which is also in the museum's coat of arms. */
const HORA_PATH =
  'M60 3L5 3C1 3 1 8 4 10C12 17 23 23 25 33C24 38 13 42 13 49C13 57 18 62 17 72C16 82 10 90 9 101C24 107 42 108 60 108C78 108 96 107 111 101C110 90 104 82 103 72C102 62 107 57 107 49C107 42 96 38 95 33C97 23 108 17 116 10C119 8 119 3 115 3L60 3ZM27 44L31 51C34 49 34 43 41 41C44 48 45 53 44 60C43 68 41 79 33 79C25 79 23 70 23 62C23 55 24 48 27 44ZM93 44L89 51C86 49 86 43 79 41C76 48 75 53 76 60C77 68 79 79 87 79C95 79 97 70 97 62C97 55 96 48 93 44Z'
export const Hora = () => (
  <svg className="hora" viewBox="0 0 120 111" width="120" height="111" aria-hidden="true">
    <path fill="currentColor" fillRule="evenodd" d={HORA_PATH} />
  </svg>
)
