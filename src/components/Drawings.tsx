/** The road of the company's logo, redrawn large. It leaves the picture at the bottom, into the dark band. */
export const Road = () => (
  <svg className="road" viewBox="0 0 900 640" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
    <path fill="var(--road)" d="M462 0C486 190 372 500 0 640H792C880 520 900 410 862 290C828 180 762 80 664 0Z" />
    <path fill="none" stroke="var(--red)" strokeWidth="9" d="M462 -4C486 190 372 500 -6 644M660 -4C762 80 828 180 862 290C900 410 880 520 789 644" />
    <path fill="#fff" d="M558 0H569L586 44L574 46ZM588 88L602 84L620 142L604 146ZM613 194L631 190L640 264L619 266ZM618 322L642 322L634 408L604 402ZM592 464L624 474L588 566L550 550ZM524 612L564 628L557 640H508Z" />
  </svg>
)

const Wheel = ({ x }: { x: number }) => (
  <>
    <circle cx={x} cy="134" r="15" fill="#151515" />
    <circle cx={x} cy="134" r="7" fill="#c9cccd" />
  </>
)
const Cab = () => (
  <>
    <path fill="#fff" d="M236 134V56q0-6 6-6h24q8 0 12 8l14 28 14 7q6 3 6 10v25q0 6-6 6Z" />
    <path fill="#4b5a63" d="M247 60h17q4 0 6 4l11 23h-34Z" />
    <path fill="#c9cccd" d="M247 96h12v4h-12Z" />
    <path fill="#ffd9a0" d="M304 102h8v10h-8Z" />
  </>
)
const kinds = {
  duba: (
    <>
      <path fill="#fff" d="M8 134V36q0-10 10-10h210q16 0 26 14l28 44 24 10q6 3 6 10v24q0 6-6 6Z" />
      <path fill="#4b5a63" d="M226 44h8q6 0 10 6l22 36h-40Z" />
      <path fill="none" stroke="#c9cccd" strokeWidth="2.500" d="M216 36V128M144 36V128M144 84H216" />
      <path fill="#c9cccd" d="M150 90h12v4h-12ZM226 98h12v4h-12Z" />
      <path fill="#ffd9a0" d="M304 102h8v10h-8Z" />
    </>
  ),
  prelata: (
    <>
      <path fill="#c9cccd" d="M8 122H240V132H8Z" />
      <path fill="#fff" d="M8 20H230V118H8Z" />
      <path fill="#c9cccd" d="M8 20H230V28H8Z" />
      <path fill="none" stroke="#a9aeb0" strokeWidth="2.500" d="M36 28V120M68 28V120M100 28V120M132 28V120M164 28V120M196 28V120" />
      <Cab />
    </>
  ),
  frigorifica: (
    <>
      <path fill="#c9cccd" d="M8 122H240V132H8Z" />
      <path fill="#fff" d="M8 24q0-6 6-6H224q6 0 6 6V118H8Z" />
      <path fill="#c9cccd" d="M230 22h20q6 0 6 6v16h-26Z" />
      <path fill="none" stroke="#2f7fa8" strokeWidth="5" strokeLinecap="round" d="M119 44V94M97.300 56.500L140.700 81.500M140.700 56.500L97.300 81.500" />
      <Cab />
    </>
  ),
}

/** Side view of one vehicle type of the fleet. A drawing, not a picture of the company's own vehicles. */
export const Vehicle = ({ kind }: { kind: keyof typeof kinds }) => (
  <svg className="vehicle" viewBox="0 0 320 152" aria-hidden="true">
    {kinds[kind]}
    <path fill="var(--red)" d="M8 100h5v14H8Z" />
    <Wheel x={62} /><Wheel x={268} />
  </svg>
)
