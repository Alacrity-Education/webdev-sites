import React from 'react'

/** The company's "i5f" mark, redrawn as vectors from its website. */
export const Mark: React.FC = () => (
  <>
    <ellipse cx="231" cy="160" rx="68" ry="53" transform="rotate(-10 231 160)" />
    <path d="M136 256H252L166 462H352C300 515 240 552 165 552C90 552 52 512 62 450C66 420 76 400 84 380Z" />
    <path d="M316 168H616L577 266H396L367 338C480 336 538 375 538 462C538 580 450 658 300 658H104L146 562H290C360 562 400 530 400 485C400 455 380 440 345 440H196Z" />
    <path
      d="M706 168H820L648 576H850C810 620 770 645 722 660C722 780 660 868 565 868C470 868 425 820 443 760C450 735 470 690 490 640ZM625 620C570 710 552 750 552 785C552 800 560 808 572 808C610 808 645 720 625 620Z"
      fillRule="evenodd"
    />
  </>
)

/** White mark on the navy tile, with the name beside it, as on the company's own material. */
export const Logo: React.FC = () => (
  <span className="logo">
    <svg aria-hidden="true" height="52" viewBox="-38 -6 986 986" width="52">
      <path className="logo-tile" d="M-38-6h986v986h-986z" />
      <g fill="#fff">
        <Mark />
      </g>
    </svg>
    <span className="logo-name">
      Instal&nbsp;5F <span>Construct</span>
    </span>
  </span>
)
