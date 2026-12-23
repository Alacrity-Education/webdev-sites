import React from 'react'

const A = 'M389 319 482 64 531 57 618 319H571L541 232H443L413 319ZM492 106 457 209H529Z'

/** The company's lettering, redrawn from its website header. Takes the text colour. */
export const Logo: React.FC<{ alt?: string }> = ({ alt }) => (
  <svg aria-hidden={alt ? undefined : true} aria-label={alt} className="logo" fill="currentColor" fillRule="evenodd" role={alt ? 'img' : undefined} viewBox="54 57 1339 263">
    <path d="M78 62H126L212 238 291 62H336L361 319H314L294 130 206 319H190L99 130 80 319H54Z" />
    <path d={A} />
    <path d="M652 63H700V172L796 72Q808 62 832 62H853V74Q838 74 822 88L755 160Q770 195 812 255 838 294 876 303L870 319H825Q806 318 796 304C770 270 750 240 727 205Q718 196 710 205L700 218V319H652Z" />
    <path d={A} transform="translate(480)" />
    <path d="M1132 64C1160 62 1180 60 1205 60 1262 60 1290 84 1290 118 1290 148 1278 168 1252 180 1284 192 1302 216 1302 250 1302 296 1268 320 1205 320H1132ZM1180 88V170C1222 170 1241 156 1241 124 1241 98 1226 86 1198 86 1190 86 1185 86 1180 88ZM1180 194V296H1212C1240 296 1253 282 1253 252 1253 218 1234 196 1180 194Z" />
    <path d="M1345 63H1393V319H1345Z" />
  </svg>
)
