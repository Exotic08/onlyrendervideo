import type {ReactNode} from 'react';

const spark = 'M0-43 10-14 41-14 17 6 26 37 0 19-26 37-17 6-41-14-10-14Z';
const blade = <path d="M-5 28-12-37 0-62 12-37 5 28 0 40Z" fill="#9ef4ff" stroke="#edfcff" strokeWidth="4" />;
const banner = (
  <path
    d="M-35 47V-53M-33-49Q2-64 42-41L23-20 42 0Q9-16-33-3Z"
    fill="#ec3445"
    stroke="#ffde80"
    strokeWidth="6"
  />
);
const wand = (
  <>
    <path d="M-20 51 9-19" strokeWidth="9" stroke="#fff2ae" />
    <path d={spark} transform="translate(10 -23) scale(.66)" fill="#ffbe39" />
  </>
);
const scroll = (
  <>
    <path d="M-29-41H29V41H-29Z" fill="#fff4ce" />
    <path d="M-36-41H36M-36 41H36" stroke="#ce7621" strokeWidth="10" />
    <path d="M-16-21H16M-16-7H7M-16 7H16M-16 21H1" stroke="#904920" strokeWidth="4" />
  </>
);
const wrench = (
  <path
    d="M-36 32-2-8A24 24 0 0 1 19-47L4-28 20-14 39-34A24 24 0 0 1 9-1L-21 44A10 10 0 0 1-36 32Z"
    fill="#f0b551"
  />
);
const crystal = (
  <>
    <path d="M-37-25-12-43 26-37 43-11 10 44-32 17Z" fill="#5393fe" />
    <path d="M-37-25 8-16 26-37M10 44 8-16 43-11" fill="#96ebff" />
  </>
);
const goggles = (
  <>
    <rect x="-46" y="-29" width="92" height="58" rx="21" fill="#06274b" />
    <path d="M-22-9V9M22-9V9" strokeWidth="11" stroke="#3deaff" />
    <path d="M0-29V-47M-14-47H14" stroke="#63f3ff" />
  </>
);
const glove = <path d="M-28 44-36 8Q-48-27-15-38Q24-55 29-13Q51-20 39 9L25 27V44Z" fill="#e64449" />;
const burst = <path d={spark} fill="#ffe358" />;
const shield = (
  <>
    <path d="M0-47 39-31 32 15Q27 28 0 47Q-27 28-32 15L-39-31Z" fill="#277ecc" />
    <path d={spark} transform="scale(.54)" fill="#fff2a2" />
  </>
);
const props: Record<string, ReactNode> = {
  math_hologram: (
    <>
      <path d="M-44 22H44M0-44V44M-38-29Q0 70 38-29" stroke="#8efaff" />
      <circle cy="21" r="6" fill="white" />
    </>
  ),
  twin_spark: (
    <>
      <path d={spark} transform="translate(-14 -10) scale(.72)" fill="#ff6177" />
      <path d={spark} transform="translate(21 15) scale(.54)" fill="#ffdd46" />
    </>
  ),
  snow_mallet: (
    <>
      <path d="M0 46V-23" stroke="#eeb65b" strokeWidth="13" />
      <rect x="-41" y="-43" width="82" height="39" rx="9" fill="#85e4ff" />
      <path d="M-23-41V-5M23-41V-5" />
    </>
  ),
  balance_orb: (
    <>
      <circle r="40" fill="#162249" />
      <path d="M0-40A40 40 0 0 0 0 40Q-40 20 0 0T0-40" fill="white" />
      <circle cy="-20" r="6" fill="#162249" stroke="none" />
      <circle cy="20" r="6" fill="#fff" />
    </>
  ),
  ice_kunai: (
    <>
      <g transform="rotate(34)">
        {blade}
        <circle cy="41" r="10" fill="#143864" />
      </g>
    </>
  ),
  speed_aura: <path d="M-37-33-5 0-37 33M0-33 32 0 0 33" stroke="#eeff9e" strokeWidth="13" />,
  leader_banner: banner,
  sound_blade: (
    <g transform="rotate(25)">
      {blade}
      <path d="M-23 23H23M0 24V51" stroke="#fbd660" strokeWidth="10" />
    </g>
  ),
  light_wand: wand,
  aegis_shield: shield,
  heavy_gloves: glove,
  crystal_breaker: crystal,
  mega_snowball: (
    <>
      <circle r="43" fill="#bdeeff" />
      <path d="M-35 4Q-30-36 3-33" strokeWidth="9" />
      <circle cx="14" cy="10" r="5" fill="#5196c8" />
    </>
  ),
  mirror_rune: (
    <>
      <path d="M0-47 37-23 37 23 0 47-37 23-37-23Z" fill="#75b9eb" />
      <path d="M-23 8 9-24M-9 20 23-12" strokeWidth="7" />
    </>
  ),
  dodge_trail: <path d="M-42-28H14L-6-4H41L-34 38-9 10H-43L-22-12Z" fill="#ffda53" />,
  party_popper: (
    <>
      <path d="M-40 43-22-18 22 23Z" fill="#ff455d" />
      <path d="M-32 11-12 31M-25-8 4 20" stroke="#ffeb64" strokeWidth="8" />
      <path d="M-7-23 0-43M13-10 36-33M27 5 46 2" stroke="#77efff" strokeWidth="7" />
    </>
  ),
  barrier_pillar: (
    <>
      <path d="M-25-31H25V35H-25Z" fill="#5ab8ed" />
      <path d="M-36-37H36M-36 37H36" strokeWidth="13" />
      <path d="M-9-18V21M9-18V21" />
    </>
  ),
  warm_lantern: (
    <>
      <path d="M-18-25Q0-70 18-25M-29-25H29L23 35H-23Z" fill="#fc932a" />
      <path d="M-33-28H33M-29 36H29" stroke="#f9e78a" strokeWidth="9" />
      <ellipse rx="11" ry="19" cy="5" fill="#fff7a1" />
    </>
  ),
  boost_star: burst,
  sky_glider: <path d="M-50 32 0-42 50 32 0 10ZM0-42V10" fill="#40d2f1" />,
  frost_blade: (
    <>
      <g transform="rotate(33)">{blade}</g>
      <g transform="rotate(-33)">{blade}</g>
    </>
  ),
  snowboard: (
    <g transform="rotate(-40)">
      <rect x="-57" y="-17" width="114" height="34" rx="17" fill="#624ceb" />
      <path d="M-23-12V12M23-12V12M0-12V12" stroke="#5df4ff" strokeWidth="7" />
    </g>
  ),
  scanner_glint: (
    <>
      <circle r="32" stroke="#6fffea" />
      <circle r="9" fill="#45ecff" />
      <path d="M-48 0H-24M24 0H48M0-48V-24M0 24V48" />
    </>
  ),
  tactical_holo: <path d="M-42-20-19 1 0-36 19 1 42-20 32 28H-32ZM-31 38H31" fill="#ffc443" />,
  gravity_rings: (
    <>
      <circle r="15" fill="#deafff" />
      {[0, 60, 120].map((a) => (
        <ellipse key={a} transform={`rotate(${a})`} rx="47" ry="19" />
      ))}
    </>
  ),
  glow_quill: (
    <>
      <path d="M-34 49Q-1-32 35-52Q48-23 25-7L37-7Q31 17-13 20Z" fill="#ffca5e" />
      <path d="M-33 48 20-25" stroke="#883d23" />
    </>
  ),
  ai_terminal_drones: goggles,
  clock_wrench: wrench,
  gear_formula: (
    <>
      <circle r="37" strokeWidth="10" />
      <path d="M16-20H-16L1 0-16 20H16" stroke="#ffe480" strokeWidth="7" />
    </>
  ),
  sixpack_aura: (
    <path
      d="M-27 36Q-50 17-25-22L-17-4Q3-25 1-52Q47-10 31 24Q25 44 0 43Q17 23 0 6Q-5 28-27 36Z"
      fill="#ffb42d"
    />
  ),
  golden_scroll: scroll,
  golden_bell: (
    <>
      <path d="M-42 24Q-32 13-30-16Q0-55 30-16Q32 13 42 24Z" fill="#ffbc34" />
      <circle cy="33" r="9" fill="#ffdc67" />
      <path d="M-37 14H37M0-34V-43" />
    </>
  ),
  time_lever: (
    <>
      <path d="M-25 30 19-22" strokeWidth="16" stroke="#ffe7a3" />
      <circle cx="21" cy="-26" r="16" fill="#f03f57" />
      <path d="M-46 39H24L9 18H-32Z" fill="#598bca" />
    </>
  ),
};
export const Signature = ({name, f}: {name: string; f: number}) => {
  if (!props[name]) throw new Error('Unknown character prop ' + name);
  return (
    <g
      transform={`translate(432 ${410 + Math.sin(f * 0.16) * 9}) rotate(${Math.sin(f * 0.13) * 8})`}
      stroke="#f5ffff"
      fill="none"
      strokeLinejoin="round"
      strokeLinecap="round"
      strokeWidth="4"
    >
      <circle r="74" fill="url(#prop-glow)" stroke="none" />
      <circle r="57" fill="#09294c" fillOpacity=".82" stroke="#abf7ff" strokeWidth="2.5" />
      <circle
        r="64"
        stroke="#fff9c9"
        strokeWidth="3"
        strokeDasharray="23 98 12 68"
        strokeDashoffset={-2 * f}
      />
      <g transform="scale(.86)">{props[name]}</g>
    </g>
  );
};
