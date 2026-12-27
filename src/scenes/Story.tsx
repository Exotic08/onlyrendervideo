import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {Air, clamp, cue, Cutout, enter, Glint, Glow, progress, Shot} from "./Stage";
import {Arc, Burst, Clock, Echo, Firework, Flash, Volley} from "./Effects";
import {Squad, Title} from "./Lettering";
import {Aurora, Flag} from "./Motifs";

// Scene IDs follow the voice track. Art IDs follow the supplied plates, which
// are in a different order (notably the aurora is S16 and the reunion is S14).
export const S01 = () => {
  const f = useCurrentFrame();
  const cold = enter(f, 125, 79);
  return <>
    <Shot scene="S01" art="S01" keys={[[0,1.17,365,197],[119,1.045,384,217],[169,1.1,381,211],[299,1.21,368,201]]}>
      <Echo x={960} y={121} at={cue(1)} radius={300}/>
      <Glint x={960} y={121} radius={84 + 23*Math.cos(f/12)} warm strength={0.9}/>
      {[[880,458],[1042,567],[962,734],[826,787],[970,322],[525,818],[1565,672]].map(([x,y],i) =>
        <Glint key={i} x={x} y={y} warm radius={40} strength={0.42 + 0.41 * Math.sin(f/7 + i * 2)}/>)}
    </Shot>
    <Air warm wind={0.45}/>
    <AbsoluteFill style={{background: "linear-gradient(#04346584, #14567528 60%, #168ac6aa)", opacity: cold}}/>
    <Cutout kind="ice" x={-330 + 379*cold} y={975} size={982} angle={-8 + f * 0.035} opacity={cold}/>
    <Cutout kind="ice" x={2275 - 378*cold} y={1003} size={1100} angle={63 - f * 0.038} opacity={cold}/>
    <Title />
  </>;
};

export const S02 = () => {
  const f = useCurrentFrame();
  return <>
    <Shot scene="S02" art="S03" end={121} keys={[[0,1.12,355,207],[31,1.31,299,206],[120,1.69,231,181]]} jolts={[[cue(2),13]]}>
      <Burst x={580} y={622} at={cue(2)} power={0.7}/>
      <Glow x={564} y={736} radius={395} strength={0.43 + 0.14 * Math.sin(f/8)}/>
      <Glint x={578} y={186} radius={63} strength={0.86}/>
    </Shot>
    <Shot scene="S02" art="S02" start={121} end={253}
      keys={[[121,1.54,377,156,-2],[178,1.34,380,168,-0.8],[252,1.07,384,211,0.4]]}>
      <Clock x={927} y={396} radius={155} at={127}/>
      <Arc d="M1492 0L1350 121 1230 129 1205 179 999 310" at={147} span={7} cold/>
      <Glint x={929} y={398} radius={75} strength={0.54 + Math.cos(f * 0.21) * 0.31} warm/>
    </Shot>
    <Shot scene="S02" art="S03" start={253} keys={[[253,1.33,461,204],[268,1.54,503,185],[299,1.62,524,177]]} jolts={[[cue(3),10]]}>
      <Glow x={1115} y={408} radius={310} strength={enter(f,253,20) * 0.81}/>
    </Shot>
    <Air speed={2.4} wind={-2.7}/>
    <Flash at={cue(2)}/>
    <Flash at={253} opacity={0.33} color="#001631"/>
  </>;
};

export const S03 = () => {
  const f = useCurrentFrame();
  const pass = progress(f, 143, 50);
  return <>
    <Shot scene="S03" art="S04" end={169} keys={[[0,1.07,371,222],[74,1.22,398,204],[168,1.33,415,188]]}/>
    {f < 169 && <Flag/>}
    <Shot scene="S03" art="S06" start={169} keys={[[169,1.46,450,196,-1.7],[239,1.17,376,209,-0.6]]}/>
    <Cutout kind="scarf" x={-1100 + 4130*pass} y={758 - 326*pass}
      size={2100*Math.sin(Math.PI*pass)} angle={-23 + 71*pass} pitch={53 - pass*67} yaw={-23}/>
    <Air wind={3.1} speed={1.74} warm/>
    <Flash at={cue(4)} color="#ffdc90" opacity={0.22}/>
  </>;
};

export const S04 = () => {
  const f = useCurrentFrame();
  return <>
    <Shot scene="S04" art="S06" end={153} keys={[[0,1.45,288,211,1.7],[67,1.3,315,208,0.4],[152,1.09,368,214,-0.6]]}
      jolts={[[cue(5),14]]}>
      <Burst at={cue(5)} x={522} y={421} power={0.83} warm/>
      <Glow x={530} y={427} radius={248} strength={0.65 + 0.2 * Math.sin(f/7)} warm/>
    </Shot>
    <Shot scene="S04" art="S07" start={153} keys={[[153,1.18,342,196],[205,1.44,284,225],[262,1.28,337,203,-1.1],[359,1.11,382,200]]}>
      <Arc d="M419 605 Q700 137 985 549" at={154} span={42}/>
      <Cutout kind="seal" x={973} y={558} size={342 + 63 * enter(f,153,42)} yaw={-39}
        angle={-0.48 * f} opacity={0.65 * enter(f,153,15) * (1-progress(f,212,35))}/>
      <Arc d="M390 639 Q611 556 979 552" at={220} span={23}/>
      <Glint x={972} y={551} radius={164 + 45 * Math.sin(f/15)} warm strength={enter(f,188,50)}/>
    </Shot>
    <Air wind={-2.5} speed={1.8}/>
    <Squad id={1}/>
  </>;
};

export const S05 = () => {
  const f = useCurrentFrame();
  return <>
    <Shot scene="S05" art="S07" end={105} keys={[[0,1.49,475,236,1.5],[38,1.7,392,216],[45,1.26,385,214],[104,1.05,383,216]]}
      jolts={[[cue(6),23]]}>
      <Glow x={962} y={551} radius={410} warm strength={enter(f,3,40)}/>
      <Burst at={cue(6)} x={963} y={552} ice warm power={1.46}/>
    </Shot>
    <Shot scene="S05" art="S05" start={105} keys={[[105,1.38,443,258,-1.6],[170,1.17,420,239,-0.6],[239,1.08,384,216]]}>
      <Glint x={630} y={334} radius={122} strength={0.42 + 0.29*Math.cos(f/7)} warm/>
    </Shot>
    <Air wind={-1.6} speed={2.75}/>
    <Flash at={cue(6)} opacity={0.66} color="#fff5cf"/>
    <Flash at={105} opacity={0.36}/>
  </>;
};

export const S06 = () => {
  const f = useCurrentFrame();
  const shield = enter(f,78,88);
  return <>
    <Shot scene="S06" art="S05"
      keys={[[0,1.28,402,183,-1.1],[81,1.16,410,206],[158,1.07,379,220],[175,1.18,349,211],[213,1.29,338,206],[299,1.49,311,194]]}
      jolts={[[cue(7),13],[74,7],[cue(8),16]]}>
      <Volley at={cue(7)} x={542} y={490}/>
      <Cutout kind="shield" x={889} y={493} size={1100 + 300 * shield} angle={-9} yaw={180}
        opacity={shield * (0.33 - 0.29 * progress(f,185,58))}/>
      <Burst x={601} y={343} at={cue(8)} warm/>
      <Echo x={601} y={343} at={cue(8)} radius={680}/>
      <Glint x={515} y={685} radius={98} strength={0.52 + Math.cos(f/7) * 0.28} warm/>
    </Shot>
    <Air speed={2.7} wind={2.3}/>
    <Flash at={cue(8)} color="#ffe3b4"/>
    <Squad id={2} right/>
  </>;
};

export const S07 = () => {
  const f = useCurrentFrame();
  return <>
    <Shot scene="S07" art="S06" end={130} keys={[[0,1.52,306,187,-2],[52,1.28,343,214,-0.7],[129,1.06,383,218,0.1]]}
      jolts={[[cue(9),12]]}>
      <Cutout kind="seal" x={518} y={428} size={660 + 93 * Math.sin(f/28)}
        opacity={0.72 - 0.47 * progress(f,65,60)} yaw={interpolate(f,[0,77,129],[72,-45,-65],clamp)}
        angle={f * 1.09}/>
      <Burst at={cue(9)} x={519} y={431} warm/>
      <Volley reflect at={21} x={550} y={433}/>
      <Glint x={520} y={422} radius={125} strength={0.82} warm/>
    </Shot>
    <Shot scene="S07" art="S03" start={130} keys={[[130,1.54,519,228,1.5],[155,1.41,498,228,-1],[239,1.18,441,218]]}
      jolts={[[144,14],[163,9]]}>
      <Volley at={121} x={1451} y={632}/>
      <Burst at={144} x={1407} y={593} power={0.62} ice/>
      <Burst at={163} x={1548} y={673} power={0.49} ice/>
    </Shot>
    <Air wind={-3} speed={2.5}/>
    <Flash at={130} opacity={0.38}/>
  </>;
};

export const S08 = () => {
  const f = useCurrentFrame();
  const rise = cue(11);
  return <>
    <Shot scene="S08" art="S10"
      keys={[[0,1.32,365,264,-3],[77,1.2,367,228,-1.4],[165,1.09,390,219],[194,1.12,411,205,1],[240,1.36,467,175,1.6],[299,1.43,429,169,0.6]]}
      jolts={[[cue(10),16],[rise,9]]}>
      <Burst at={cue(10)} x={718} y={833} ice/>
      <Cutout kind="seal" x={1135} y={712} size={870 + 190 * enter(f,129,65)} pitch={67}
        angle={f * 0.59} opacity={enter(f,102,53) * (1 - progress(f,rise,55)) * 0.72}/>
      {[928,1092,1265,1510,1707].map((x,i) =>
        <Arc key={x} d={`M${x+186} 1080Q${x-56} 707 ${x} ${510 + 40*i}`} at={rise-18+i*6} span={25}/>)}
      <Echo x={1112} y={631} at={rise}/>
    </Shot>
    <Air wind={-1.1} speed={3} reverse={83}/>
    <Squad id={3}/>
  </>;
};

export const S09 = () => {
  const f = useCurrentFrame();
  return <>
    <Shot scene="S09" art="S10" end={106}
      keys={[[0,1.68,247,148,-2.1],[21,1.57,251,162,-1],[105,1.21,327,183,1]]}
      jolts={[[cue(12),18]]}>
      <Arc d="M731 0L259 765" at={2} span={9}/>
      <Burst at={cue(12)} x={475} y={337} warm power={0.82}/>
    </Shot>
    <Shot scene="S09" art="S03" start={106} keys={[[106,1.55,256,156],[184,1.33,298,232],[299,1.48,270,294,-0.7]]}>
      <Glow x={570} y={901} radius={420} strength={enter(f,172,42) * 0.65} warm/>
      {[0,1,2,3].map((i) => {
        const path = `M${372 + i*133} 706 Q${420 + i*104} 912 ${22 + 385*i} 1120`;
        const pct = progress(f,159+i*12,48);
        return <svg key={i} style={{position: "absolute", overflow: "visible"}} width={1920} height={1080}>
          {[19,4].map((w) => <path key={w} d={path} fill="none" strokeWidth={w} stroke={w>4?"#ffbd43":"#fff5ac"}
            opacity={w>4?0.29:0.93} pathLength="1" strokeDasharray="1" strokeDashoffset={1-pct}/>)}
        </svg>;
      })}
      <Echo x={586} y={911} at={cue(13)}/>
      <Glint x={586} y={911} radius={75} strength={enter(f,183,27)} warm/>
    </Shot>
    <Air wind={1.6} speed={1.4}/>
    <Flash at={cue(12)} color="#fff8d9"/>
  </>;
};

export const S10 = () => {
  const f = useCurrentFrame();
  const still = 330;
  return <>
    <Shot scene="S10" art="S09" end={160} keys={[[0,1.15,362,235,-1],[80,1.29,352,256],[159,1.47,430,280,0.6]]}>
      <Clock at={cue(14)} x={1170} y={825} radius={271}/>
      <Glint x={901} y={652} radius={108} strength={0.74} warm/>
    </Shot>
    <Shot scene="S10" art="S08" start={160} keys={[[160,1.12,391,224],[233,1.31,467,246,1],[still,1.68,428,222]]}
      jolts={[[169,9],[198,10],[226,13]]}>
      <Burst x={1114} y={288} at={169} ice power={0.48}/>
      <Burst x={1329} y={511} at={198} ice power={0.52}/>
      <Burst x={980} y={671} at={226} ice power={0.54}/>
      <Glow x={997} y={544} radius={296} warm strength={0.55 * (1 - progress(f,283,45))}/>
    </Shot>
    <Air wind={-1.4} speed={1.25} hold={still}/>
    <AbsoluteFill style={{opacity: progress(f,307,23),
      background: "radial-gradient(circle at 46% 51%, #04203c69, #05172adc 72%)"}}/>
    <Squad id={4}/>
  </>;
};

export const S11 = () => {
  const f = useCurrentFrame();
  const hit = cue(15);
  const bell = cue(16);
  return <>
    <Shot scene="S11" art="S08" end={137}
      keys={[[0,1.55,396,215,-0.8],[18,1.09,382,216],[87,1.18,409,228],[136,1.42,458,262,1.3]]}
      jolts={[[hit,26],[bell,8]]}>
      <Burst x={1005} y={549} at={hit} ice warm power={1.52}/>
      <Glint x={1005} y={549} radius={118} strength={0.78 + 0.15*Math.cos(f/8)} warm/>
      <Clock x={1102} y={849} at={bell-10} radius={265} gear/>
      <Echo x={1153} y={839} at={bell} radius={780}/>
    </Shot>
    <Shot scene="S11" art="S09" start={137} keys={[[137,1.09,398,216],[190,1.23,418,183],[239,1.46,401,149,-1.2]]}>
      <Echo x={621} y={468} at={139} radius={456}/>
      <Glint x={1010} y={319} radius={81} strength={enter(f,177,58)} />
    </Shot>
    <Air wind={1.4} speed={1.3}/>
    <Flash at={hit} opacity={0.58} color="#fff7cb" length={14}/>
  </>;
};

export const S12 = () => {
  const f = useCurrentFrame();
  const strike = cue(17);
  const fall = cue(18);
  return <>
    <Shot scene="S12" art="S11" end={fall} keys={[[0,1.34,463,175,-1.1],[35,1.11,396,211],[119,1.23,369,241,0.5]]}
      jolts={[[strike,18]]}>
      <Arc d="M1103 392 L991 505 944 506 789 672" at={strike} span={12} cold/>
      <Arc d="M1389 386 L1276 565 1247 572 1164 745" at={strike + 2} span={12} cold/>
      <Burst x={1031} y={638} at={strike + 10} power={1.14} ice/>
      <Glow x={1235} y={523} radius={495} strength={0.52 + 0.17 * Math.cos(f/7)}/>
    </Shot>
    <Shot scene="S12" art="S12" start={fall}
      keys={[[120,1.2,407,176,1.1],[134,1.1,385,232,-0.6],[196,1.06,387,219],[359,1.39,315,206]]}
      jolts={[[fall,15]]}>
      <Burst at={fall} x={954} y={900} power={0.87}/>
    </Shot>
    <Air wind={-2.8} speed={2.6}/>
    <Flash at={strike} opacity={0.54}/>
    <Flash at={fall} length={18}/>
    <AbsoluteFill style={{background: "linear-gradient(#031631b5, #10244548 59%, #061329bf)",
      opacity: progress(f,163,193)}}/>
  </>;
};

export const S13 = () => {
  const f = useCurrentFrame();
  const taps = [cue(19),cue(20),cue(21)];
  const hush = progress(f,232,38);
  return <>
    <Shot scene="S13" art="S13" keys={[[0,1.48,286,232],[111,1.15,352,211],[167,1.08,399,205],[225,1.28,451,182],[270,1.46,476,157]]}>
      {taps.map((at,i) => <Echo key={at} at={at} x={659} y={601} radius={316 + i*82}/>)}
      <Glint x={656} y={600} radius={110} strength={0.42 + enter(f,106,58) * 0.42} warm/>
      <Glint x={1278} y={422} radius={26} strength={enter(f,166,54) * 0.77}/>
    </Shot>
    <Air wind={0.31} speed={0.55} hold={270}/>
    <AbsoluteFill style={{opacity: hush,
      background: "radial-gradient(ellipse at 60% 41%, #02112559, #051326e6 78%)"}}/>
  </>;
};

export const S14 = () => {
  const f = useCurrentFrame();
  const breakAt = cue(23);
  const snow = cue(24);
  return <>
    <Shot scene="S14" art="S16" end={250}
      keys={[[0,1.2,380,208],[24,1.055,383,210],[83,1.14,384,193],[107,1.42,384,168],[127,1.13,385,199],[214,1.35,384,165],[249,1.49,384,160]]}
      jolts={[[cue(22),16],[breakAt,22],[snow,17]]}>
      <Aurora/>
      <Burst x={958} y={612} at={cue(22)} warm power={1.18}/>
      <Burst x={965} y={315} at={breakAt} warm ice power={1.06}/>
      <Burst x={958} y={322} at={snow} ice power={1.48}/>
      <Glow x={959} y={317} radius={1340} warm strength={enter(f,212,37)}/>
    </Shot>
    <Shot scene="S14" art="S01" start={250} keys={[[250,1.37,384,167],[299,1.14,383,204]]}>
      <Glint x={956} y={117} radius={152} strength={0.95} warm/>
    </Shot>
    <Air wind={-0.54} speed={2.1} reverse={0} warm/>
    <Flash at={cue(22)} color="#ffde8e" opacity={0.49}/>
    <Flash at={breakAt} opacity={0.62} color="#fff7d9"/>
    <AbsoluteFill style={{background: "#fff8df", opacity: interpolate(f,[snow,249,274],[0,1,0],clamp)}}/>
  </>;
};

export const S15 = () => {
  const f = useCurrentFrame();
  const rescue = cue(26);
  const drift = progress(f,22,76);
  return <>
    <Shot scene="S15" art="S13" end={56} keys={[[0,1.27,360,219],[55,1.04,384,216]]} jolts={[[cue(25),17]]}>
      <Burst x={644} y={596} at={cue(25)} ice warm power={1.36}/>
    </Shot>
    <Shot scene="S15" art="S14" start={56} end={253}
      keys={[[56,1.46,395,240],[133,1.11,389,216],[189,1.18,397,208],[252,1.28,400,217]]}
      jolts={[[rescue,5]]}>
      <Firework x={790} y={148} at={70} color="#ffdfa0"/>
      <Firework x={1309} y={182} at={110} color="#ffb7d0"/>
      <Firework x={536} y={213} at={143} color="#92ffee"/>
      <Glint x={1293} y={196} radius={67} strength={0.82} warm/>
      <Echo x={975} y={699} at={rescue} radius={410}/>
    </Shot>
    {f >= 101 && f < 253 && <div style={{opacity: 1-progress(f,193,52)}}><Flag catching/></div>}
    <Shot scene="S15" art="S15" start={253}
      keys={[[253,1.13,387,231],[299,1.02,384,216]]}>
      <Firework x={767} y={172} at={253} color="#ffd184"/>
    </Shot>
    <Cutout kind="scarf" x={195 + 2191*drift} y={641 + 677*drift} size={740*Math.sin(Math.PI*drift)}
      angle={71-118*drift} pitch={-16} yaw={-9}/>
    <Air warm wind={0.75} speed={1.1}/>
    <Flash at={cue(25)} opacity={0.45}/>
    <Flash at={56} color="#ffefc3" length={24}/>
    <Flash at={253} color="white" opacity={0.84} length={15}/>
  </>;
};
