import React from 'react'
import { C, Door, Gable, Posts, Rail, Roof, Spruce, Wall, Window } from './parts'

/** The front page drawing: a log house among spruces. The ground runs far past the sides, for wide screens. */
export const HeroScene: React.FC = () => (
  <div className="hero-art">
    <svg aria-hidden="true" preserveAspectRatio="xMaxYMax slice" viewBox="0 0 1200 560">
      <path d="M20 500C190 420 340 385 520 420S1010 340 1190 500z" fill={C.hill} />
      <path d="M-3000 500h7200v60h-7200z" fill={C.tree} />
      <Spruce h={190} x={420} y={500} />
      <Spruce h={260} x={500} y={500} />
      <Spruce h={400} x={584} y={500} />
      <Spruce h={300} x={1130} y={500} />
      <Spruce h={210} x={1180} y={500} />
      {/* wing with a covered terrace */}
      <Wall ends="none" h={136} s={17} w={112} x={890} y={364} />
      <path d="M1002 364h96v136h-96z" fill={C.night} />
      <Rail gap={13} h={36} w={92} x={1004} y={456} />
      <Posts h={136} t={12} xs={[1090]} y={364} />
      <Roof h={96} s={19} w={250} x={874} y={274} />
      <Window h={52} shutters w={46} x={938} y={404} />
      {/* main body */}
      <Wall h={150} s={17} w={258} x={640} y={350} />
      <Gable over={34} rise={176} s={17} t={18} w={258} x={640} y={350} />
      <Window h={54} w={42} x={694} y={278} />
      <Door glass h={74} w={44} x={748} y={274} />
      <Window h={54} w={42} x={804} y={278} />
      <path d="M646 348h246v11h-246z" fill={C.dark} />
      <Rail gap={13} h={34} w={234} x={652} y={314} />
      <Posts h={141} t={12} xs={[646, 880]} y={359} />
      <Door glass h={104} w={56} x={690} y={396} />
      <Window h={56} shutters w={54} x={800} y={404} />
      <path d="M676 500h84v-8h-84z" fill={C.dark} />
    </svg>
  </div>
)
