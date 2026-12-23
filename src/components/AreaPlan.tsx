import React from 'react'

/** The junction beside the office, redrawn from the plan on the company's contact page. Not to scale. */
export const AreaPlan: React.FC = () => (
  <figure className="area-plan">
    <svg
      aria-label="Plan: biroul Topgaz este lângă blocul 71, pe latura dinspre strada Republicii, la intersecția dintre strada Republicii, Bulevardul Unirii și Bulevardul Independenței. Peste Bulevardul Unirii este Ceasul Rău."
      role="img"
      viewBox="60 60 880 660"
    >
      <path d="M0 0H1000V754H0Z" fill="#fff" />
      <g className="ap-land">
        <path d="M0 0H466L456 250Q448 350 408 364L125 428Q100 432 80 412L0 306Z" />
        <path d="M612 0L634 140Q660 250 790 286L1000 306V0Z" />
        <path d="M0 572L500 452Q545 446 562 484L662 754H0Z" />
        <path d="M730 424L1000 392V754H744L716 640Q680 560 680 484Q684 430 730 424Z" />
      </g>
      <path className="ap-block" d="M403 522L525 478L622 754H530L487 615L395 646L360 557L408 543Z" />
      <circle className="ap-block" cx="762" cy="480" r="26" />
      <path className="ap-us" d="M314 527L381 505L394 548L327 570Z" />
      <text textAnchor="middle" transform="translate(546 250) rotate(-90)">Bd. Independenței</text>
      <text textAnchor="middle" transform="translate(235 455) rotate(-13)">Str. Republicii</text>
      <text textAnchor="middle" transform="translate(796 362) rotate(-6)">Str. Republicii</text>
      <text textAnchor="middle" transform="translate(640 590) rotate(71)">Bd. Unirii</text>
      <text textAnchor="middle" x="462" y="585">bl. 71</text>
      <text x="722" y="550">Ceasul Rău</text>
      <text className="ap-name" textAnchor="end" x="300" y="585">Topgaz</text>
    </svg>
    <figcaption>Schiță după planul firmei; nu este la scară.</figcaption>
  </figure>
)
