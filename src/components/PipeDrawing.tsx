import React from 'react'

const GROUND = 560

/** A pair of flanges across the pipe. `v`: the pipe is vertical at this point. */
const Flange: React.FC<{ x: number; y: number; v?: boolean }> = ({ x, y, v }) => (
  <path d={v ? `M${x - 36} ${y - 14}h72v11h-72zM${x - 36} ${y + 3}h72v11h-72z` : `M${x - 14} ${y - 36}h11v72h-11zM${x + 3} ${y - 36}h11v72h-11z`} />
)

/** One gas pipe: built and painted yellow on the left, thin lines on paper on the right (design).
 *  The shapes are drawn the other way round and mirrored as one group; the two words stay outside it.
 *  Lines and ground run past the drawing to the edges of the screen. */
export const PipeDrawing: React.FC = () => (
  <svg
    aria-label="Desen: o conductă de gaze este schițată pe plan în dreapta și apare montată, vopsită în galben, în stânga, până la un dulap de gaze."
    className="pipe-drawing"
    role="img"
    viewBox="0 0 1440 660"
  >    <g transform="matrix(-1 0 0 1 1440 0)">
    {/* Built */}
    <path className="pd-navy" d="M860-400h3000v1400H860z" />
    <path className="pd-ground" d={`M860 ${GROUND}h3000v440H860z`} />
    <path className="pd-pipe" d="M860 470H940Q1000 470 1000 410V210Q1000 150 1060 150H1180Q1240 150 1240 210V300" />
    <path className="pd-pipe" d="M1360 384H3860" />
    <g className="pd-steel">
      <Flange v x={1000} y={372} />
      <Flange v x={1000} y={248} />
      <Flange x={1110} y={150} />
      {/* valve body, stem and handwheel */}
      <path d="M974 262h52l-10 48 10 48h-52l10-48z" />
      <path d="M912 304h74v12h-74z" />
      <path d="M900 262h14v96h-14z" />
      {/* cabinet */}
      <path d="M1130 296h232v178h-232z" />
      <path d={`M1142 474h12v${GROUND - 474}h-12zM1338 474h12v${GROUND - 474}h-12z`} />
    </g>
    <path className="pd-seam" d="M1246 296v178M1160 326h36M1160 338h36M1276 326h36M1276 338h36M1232 372v28M1260 372v28" />

    {/* Designed */}
    <g className="pd-plan">
      <path d="M-2400 448H860M-2400 492H860" />
      <path className="pd-axis" d="M-2400 470H860" />
      {/* valve and flanges, as thin lines */}
      <path className="pd-paper" d="M584 434h11v72h-11zM601 434h11v72h-11zM708 434h11v72h-11zM725 434h11v72h-11zM612 444l48 10 48-10v52l-48-10-48 10z" />
      <path className="pd-paper" d="M654 410h12v44h-12zM612 396h96v14h-96z" />
      <path className="pd-paper" d="M226 434h11v72h-11zM243 434h11v72h-11z" />
      {/* dimension lines */}
      <path d="M240 516v58M660 516v58M860 516v58M240 560H860M233 567l14-14M653 567l14-14M853 567l14-14" />
    </g>
    </g>
    <text className="pd-t1" textAnchor="middle" x="680" y="604">
      Proiect
    </text>
    <text className="pd-t2" textAnchor="middle" x="440" y="604">
      Execuție
    </text>
  </svg>
)
