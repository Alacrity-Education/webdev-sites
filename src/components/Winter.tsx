import React from 'react'

const Fir = ({ x, y, s }: { x: number; y: number; s: number }) => (
  <path d="M0-60 20-30H12L28-6H-28L-12-30H-20Z M-4-6H4V4H-4Z" fill="#2c3a22" transform={`translate(${x} ${y}) scale(${s})`} />
)

/** Snowy ridges, firs and a snowmobile track: stands where a photo of the tours is still missing. */
export const Winter: React.FC<{ label: string; className?: string }> = ({ label, className }) => (
  <svg aria-label={label} className={className} preserveAspectRatio="xMidYMax slice" role="img" viewBox="0 0 800 600">
    <path d="M0 0H800V600H0Z" fill="#dfe6e8" />
    <path d="M0 330 130 220 210 275 350 130 455 245 540 185 690 300 800 235V600H0Z" fill="#b6c2c4" />
    <path d="M350 130 455 245 420 262 385 225 350 258 318 215 280 236 268 214Z M130 220 210 275 170 280 140 262 96 280 74 268Z M540 185 640 262 596 268 548 236 510 258 484 226Z" fill="#fff" />
    <path d="M0 400C140 330 260 380 400 400S680 350 800 380V600H0Z" fill="#eef2f2" />
    <Fir s={0.9} x={70} y={398} />
    <Fir s={1.25} x={122} y={412} />
    <Fir s={0.8} x={176} y={396} />
    <Fir s={1} x={640} y={398} />
    <Fir s={1.5} x={706} y={424} />
    <Fir s={0.95} x={762} y={404} />
    <path d="M0 470C200 410 420 480 800 440V600H0Z" fill="#f6f8f8" />
    <path d="M250 600C300 540 420 520 440 490S400 452 430 428" fill="none" stroke="#b6c2c4" strokeWidth="9" />
    <path d="M330 600C370 550 470 530 484 494S432 454 446 429" fill="none" stroke="#b6c2c4" strokeWidth="9" />
  </svg>
)
