import type { ReactNode } from 'react'

/**
 * One drawing for each service, all standing on the same ground line (y = 150).
 * The black container is the customer's goods: the same one in every drawing.
 */
const INK = '#1f2225'
const MID = '#a6a8ab'
const PALE = '#d5d7da'

const Box = ({ x, y, w = 72, h = 30, fill = INK }: { x: number; y: number; w?: number; h?: number; fill?: string }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} fill={fill} />
    {fill === INK && <path d={Array.from({ length: Math.floor(w / 9) - 1 }, (_, i) => `M${x + (i + 1) * 9} ${y + 5}v${h - 10}`).join('')} stroke="#6d7178" strokeWidth="1.5" />}
  </g>
)
const Wheel = ({ x }: { x: number }) => (<><circle cx={x} cy="141" r="9" fill={INK} /><circle cx={x} cy="141" r="3.5" fill={PALE} /></>)
const Frame = ({ children }: { children: ReactNode }) => (
  <svg className="drawing" viewBox="0 0 280 152" aria-hidden="true">{children}</svg>
)

export const Storage = () => (
  <Frame>
    <path d="M30 150V62L140 26l110 36v88h-12V70L140 38 42 70v80z" fill={MID} />
    <path d="M60 150V80h4v70zM138 150V80h4v70zM216 150V80h4v70zM60 112h160v4H60z" fill={MID} />
    <Box x={67} y={86} w={32} h={26} fill={PALE} /><Box x={102} y={86} w={32} h={26} fill={PALE} />
    <Box x={145} y={82} w={68} h={30} />
    <Box x={67} y={122} w={68} h={28} fill={PALE} /><Box x={145} y={122} w={32} h={28} fill={PALE} /><Box x={181} y={122} w={32} h={28} fill={PALE} />
  </Frame>
)

export const Sea = () => (
  <Frame>
    <Box x={78} y={78} w={52} h={20} fill={PALE} /><Box x={78} y={56} w={52} h={20} fill={PALE} />
    <Box x={133} y={78} w={52} h={20} fill={PALE} /><Box x={133} y={46} w={63} h={30} />
    <Box x={188} y={78} w={52} h={20} fill={PALE} />
    <path d="M30 100V44h34v56zM38 44V30h12v14z" fill={MID} />
    <path d="M36 52h22v7H36zM36 65h22v7H36z" fill="#fff" />
    <path d="M14 102h254l-22 48H28z" fill={MID} />
    <path d="M23 128h233l-10 22H28z" fill="#7d8187" />
  </Frame>
)

export const Road = () => (
  <Frame>
    <path d="M18 122h178v8H18z" fill={MID} />
    <Box x={20} y={62} w={164} h={58} />
    <path d="M200 134V74h34c5 0 8 2 10 6l12 26c2 3 2 5 2 8v20z" fill={MID} />
    <path d="M216 82h17c3 0 5 1 6 4l9 20h-32z" fill="#fff" />
    <path d="M184 126h76v10h-76z" fill="#7d8187" />
    <Wheel x={42} /><Wheel x={64} /><Wheel x={86} /><Wheel x={200} /><Wheel x={240} />
  </Frame>
)

export const Air = () => (
  <Frame>
    <path d="M22 26h20l30 44H32z" fill={MID} />
    <path d="M20 84c0-9 6-16 16-16h182c24 0 44 12 46 26 1 12-16 20-42 20H66c-26 0-46-14-46-30z" fill={PALE} />
    <path d="M226 74c14 3 24 8 30 15h-34z" fill="#fff" />
    <path d="M10 78l44 4v8H26z" fill="#7d8187" />
    <Box x={62} y={76} w={72} h={30} />
    <path d="M160 100h58l-64 30h-22z" fill={MID} />
    <path d="M164 116h34c5 0 8 4 8 8s-3 8-8 8h-34z" fill="#7d8187" />
    <path d="M226 110h4v30h-4zM90 112h4v28h-4z" fill="#7d8187" />
    <circle cx="228" cy="143" r="7" fill={INK} /><circle cx="84" cy="143" r="7" fill={INK} /><circle cx="100" cy="143" r="7" fill={INK} />
  </Frame>
)
