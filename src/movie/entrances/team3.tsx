import {AbsoluteFill} from 'remotion';
import type {CSSProperties, ReactElement, ReactNode} from 'react';
import {ChibiCharacter} from '../components/CharacterArt';
import type {EntranceRendererProps} from '../types';

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const ease = (v: number) => { const x = clamp(v); return x * x * (3 - 2 * x); };
const ramp = (f: number, a: number, b: number) => ease((f - a) / (b - a));
const pulse = (f: number, a: number, peak: number, b: number) =>
  ramp(f,a,peak) * (1 - ramp(f,peak,b));
const count = (n: number) => Array.from({length:n}, (_,i) => i);
const tau = 2 * Math.PI;
const star = 'M0-18 4-4 18 0 4 4 0 18-4 4-18 0-4-4Z';

// The figure has its own layer. Only boot-level spray, the crown, the fist
// and outboard drones are drawn in front, leaving the eye line clear.
const Layer = ({children,front=false,opacity=1}: {
  children: ReactNode; front?: boolean; opacity?: number;
}) => <svg viewBox="0 0 1920 1080" width="100%" height="100%"
  style={{position:'absolute',inset:0,pointerEvents:'none',zIndex:front?2:0,opacity}}
  strokeLinejoin="round" strokeLinecap="round">{children}</svg>;

const Stage = ({p,style,back,front}: {
  p:EntranceRendererProps; style:CSSProperties; back:ReactNode; front?:ReactNode;
}) => {
  const fade = 1 - ramp(p.localFrame,53,60);
  return <AbsoluteFill style={{overflow:'hidden'}}>
    <Layer opacity={fade}>{back}</Layer>
    <ChibiCharacter student={p.student} localFrame={p.localFrame} style={style}/>
    {front && <Layer front opacity={fade}>{front}</Layer>}
  </AbsoluteFill>;
};

const SkyGliderSwoop = (p: EntranceRendererProps) => {
  const f=p.localFrame, t=ramp(f,0,14), landing=pulse(f,11,14,18);
  const x=286*(1-t)-32*landing;
  const y=-514*(1-t)-65*Math.sin(t*Math.PI)+14*landing;
  const scale=.34+.66*t-.045*landing, angle=-12*(1-t)+4*landing;
  const span=1-.93*ramp(f,10,17);
  return <Stage p={p} style={{opacity:ramp(f,-2,3),
    transform:`translate(${x}px,${y}px) rotate(${angle}deg) scale(${scale})`}}
    back={<>
      {count(4).map(i=><path key={i} d={`M${1860-90*i} 52 Q${1740-150*i} 400 ${1340-107*i} 664`}
        fill="none" stroke={i%2?'#affcff':'#38c8ff'} strokeWidth={9-1.6*i}
        opacity={.78*(1-ramp(f,11+i,21+i))} pathLength="1" strokeDasharray="1"
        strokeDashoffset={1-ramp(f,-2+i,11+i)}/>)}
      <g transform={`translate(${1390+x} ${950+y}) rotate(${angle}) scale(${scale}) translate(0 -410) scale(${span} 1)`}
        opacity={1-ramp(f,13,18)}>
        {[-1,1].map(s=><g key={s} transform={`scale(${s} 1)`}>
          <path d="M0-226Q254-225 425-53L311-68 192 28 0-41Z" fill="#136fc9" stroke="#c6ffff" strokeWidth="8"/>
          <path d="M0-226 311-68 192 28Z" fill="#63e7ff"/>
          <path d="M0-226Q250-196 425-53L304-80Z" fill="#efffff"/>
          <path d="M0 106 305-71M0-226 192 28" stroke="#f7ffff" strokeWidth="6" fill="none"/>
        </g>)}
      </g>
      {[-1,1].map(s=><g key={s} transform={`translate(1390 937) scale(${s} 1)`}>
        <path d="M45 0Q392 47 404-49T277-72Q234-38 317-32" fill="none"
          stroke="#a7f8ff" strokeWidth="8" pathLength="1" strokeDasharray="1"
          strokeDashoffset={1-ramp(f,10,20)} opacity={.82*(1-ramp(f,18,34))}/>
        {count(6).map(i=><circle key={i} cx={153+i*43} cy={-39+22*Math.sin(f*.18+i)-i*12}
          r={6-i*.6} fill="#e4ffff" opacity={ramp(f,10,16)*(.5+.3*Math.sin(f*.24+i))}/>)}
      </g>)}
    </>}/>;
};

const CrossSlashSplit = (p: EntranceRendererProps) => {
  const f=p.localFrame, open=ramp(f,7,17), strike=pulse(f,6,10,18);
  const shift=ramp(f,9,18);
  return <Stage p={p} style={{
    opacity:ramp(f,7,12), transform:`scale(${.74+.26*open+.085*strike}) rotate(${-5*(1-open)}deg)`,
  }} back={<>
    <g opacity={1-ramp(f,10,21)}>
      {['M0 0H1920L960 540Z','M1920 0V1080L960 540Z','M0 1080H1920L960 540Z','M0 0V1080L960 540Z'].map((d,i)=>
        <path key={i} d={d} fill="#03122e" fillOpacity=".88" stroke="#84f6ff" strokeWidth="4"
          transform={`translate(${Math.sin(i*tau/4)*open*850} ${-Math.cos(i*tau/4)*open*510})`}/>)}
      {[1,-1].map((s,i)=><g key={s} transform={`translate(960 540) scale(${s} 1)`}>
        {[52,19,6].map((w,j)=><path key={w} d="M-910-512 910 512" fill="none" pathLength="1"
          stroke={['#218dff','#69eaff','#fff'][j]} strokeWidth={w} strokeDasharray="1"
          strokeDashoffset={1-ramp(f,i*3-1,4+i*3)} opacity={j===0?.38:1}/>)}
      </g>)}
    </g>
    {[-1,1].map(s=><g key={s} transform={`translate(1390 680) scale(${s} 1) rotate(${(1-shift)*45})`}
      opacity={ramp(f,8,14)}>
      <g transform={`translate(204 -8) rotate(${26+Math.sin(f*.14)*2})`}>
        <path d="M-18 0-14-276 0-344 16-276 18 0Z" fill="#54ceff" stroke="#e0ffff" strokeWidth="5"/>
        <path d="M0-341V-6H-15Z" fill="#eaffff"/><path d="M0 0V90" stroke="#092341" strokeWidth="21"/>
        <path d="M-47-16 0 8 47-16" stroke="#ffda78" strokeWidth="13" fill="none"/>
        <path d={star} fill="#fff" transform={`translate(0 ${-285+130*Math.cos(f*.14)}) scale(${.7+.3*Math.cos(f*.3)})`}/>
      </g>
    </g>)}
  </>}/>;
};

const SnowboardSpray = (p: EntranceRendererProps) => {
  const f=p.localFrame, travel=ramp(f,0,16), turn=ramp(f,2,16)*tau;
  const spray=ramp(f,6,19), drift=Math.sin(Math.PI*travel);
  const x=-870*(1-travel)+400*drift*drift, y=-77*drift;
  const size=.65+.35*travel;
  return <Stage p={p} style={{
    transform:`translate(${x}px,${y}px) rotate(${-11*drift}deg) scale(${size}) rotateY(${turn}rad)`,
  }} back={<>
    <path d="M395 978Q1672 995 1732 839C1782 711 936 751 981 880Q1012 962 1471 953"
      stroke="#76dfff" strokeWidth="21" fill="none" pathLength="1" strokeDasharray="1"
      strokeDashoffset={1-travel} opacity={.66*(1-ramp(f,16,33))}/>
    <g transform={`translate(${1390+x} ${944+y}) scale(${size*Math.cos(turn)} ${size}) rotate(${-8*drift})`}>
      <path d="M-258-42Q-220 1-178-4H190Q240-5 258-37Q264 22 196 31H-201Q-267 14-258-42Z"
        fill="#4232bb" stroke="#dafbff" strokeWidth="6"/>
      <path d="M-220 9H210" stroke="#54f5ff" strokeWidth="10" strokeDasharray="33 15"/>
    </g>
  </>} front={<>
    {count(39).map(i=>{
      const q=clamp(spray-(i%4)*.052), s=i%2?1:-1;
      const px=1390+s*(90+(170+(i%7)*38)*q);
      const py=923-Math.sin(q*Math.PI*.78)*(105+((i*43)%272));
      return <circle key={i} cx={px} cy={py} r={4+(i%9)*q*3.3} fill={i%4?'#f5ffff':'#a7eaff'}
        opacity={.92*pulse(f,6,12,22)}/>;
    })}
    {count(9).map(i=><path key={i} d={star} fill="white"
      transform={`translate(${1135+i*64} ${942+17*Math.sin(i*3.8+f*.09)}) scale(${.24+.21*Math.cos(f*.19+i)})`}
      opacity={ramp(f,13,18)}/>)}
  </>}/>;
};

const RadarLockonZoom = (p: EntranceRendererProps) => {
  const f=p.localFrame, lock=ramp(f,0,10), zoom=pulse(f,6,11,18);
  const x=162+1228*lock,y=451-62*lock-47*zoom;
  return <Stage p={p} style={{opacity:ramp(f,5,10),transform:`scale(${.8+.2*lock+.087*zoom})`}}
    back={<>
      <g transform={`translate(${x} ${y})`} fill="none">
        <path d="M0-330V610M-285 0H285" stroke="#a5ffff" strokeWidth="5" opacity={1-ramp(f,9,14)}/>
        <g transform={`rotate(${f*5+125*lock})`} opacity={.8-.38*ramp(f,14,26)}>
          <circle r="293" stroke="#58ffdc" strokeWidth="6" strokeDasharray="38 12 6 12"/>
          <circle r="319" stroke="#cbffff" strokeWidth="9" strokeDasharray="2 32"/>
          <path d="M0 0V-286A286 286 0 0 1 248-143Z" fill="#44ffed" fillOpacity=".23"/>
          <path d="M0 0 248-143" stroke="#8fffd0" strokeWidth="5"/>
        </g>
        {[-1,1].map(s=><g key={s} transform={`scale(${s} 1) translate(${70*(1-lock)} 0)`}>
          <path d="M187-85H248V-19M187 85H248V19" stroke="#f4ffff" strokeWidth="9"/>
          <path d="M259 0H302" stroke="#83fcef" strokeWidth="6"/>
          <path d={star} transform={`translate(265 -89) scale(${zoom+1.1*pulse(f,19,23,27)})`} fill="#fff"/>
        </g>)}
      </g>
    </>}/>;
};

const TacticalHoloCrown = (p: EntranceRendererProps) => {
  const f=p.localFrame, build=ramp(f,0,11), arrive=ramp(f,4,17);
  const hover=3*Math.sin(f*.19);
  return <Stage p={p} style={{opacity:arrive,
    transform:`translate(${(1-arrive)*-48}px,${(1-arrive)*21}px) scale(${.86+.14*arrive})`}}
    back={<>
      <g transform={`translate(1390 921) scale(${.16+.84*build} ${.06+.22*build}) rotate(${f*2.9+45*build})`}
        fill="none" stroke="#79f5ff">
        <circle r="406" fill="#1887c5" fillOpacity=".27" strokeWidth="7"/>
        <circle r="385" strokeDasharray="28 8" strokeWidth="12"/>
        <circle r="280" stroke="#c7adff" strokeWidth="9"/>
        <circle r="162" strokeWidth="5"/>
        {count(8).map(i=><g key={i} transform={`rotate(${i*45})`}>
          <path d="M0 0 258 107 315 0 258-107Z" strokeWidth="4"/>
          <circle cx="315" r="13" fill="#ffdf7d"/>
          <path d="M337-50V50M354-50V-6M354 6V50" strokeWidth="10"/>
        </g>)}
      </g>
      {count(8).map(i=>{
        const a=i*tau/8+f*.05,h=(56+40*Math.sin(i*6.8+f*.16))*build;
        return <g key={i} transform={`translate(${1390+335*Math.cos(a)} ${921+94*Math.sin(a)})`} opacity={build}>
          <path d={`M0 0V${-h}`} stroke="#8ffeff" strokeWidth="3"/>
          <circle cy={-h} r="6" fill="#e5ffff"/>
        </g>;
      })}
    </>} front={<g transform={`translate(1390 ${155+hover-30*(1-arrive)}) scale(${arrive+.09*pulse(f,9,13,17)})`}>
      <path d="M-83 3-101-76-54-46 0-103 54-46 101-76 83 3Z" fill="#ffbd39" stroke="#764220" strokeWidth="7"/>
      <path d="M-84-15H84M-91-60-54-35 0-89 54-35 91-60" stroke="#fff5b2" strokeWidth="6" fill="none"/>
      <rect x="-89" y="-32" width="178" height="44" rx="10" fill="#553151" stroke="#ffe997" strokeWidth="5"/>
      <text y="0" fill="#fff3ae" textAnchor="middle" fontSize="29" fontWeight="900" letterSpacing="4">TOP 1</text>
      <path d={star} transform="translate(0 -100)" fill="#ffffc7"/>
    </g>}/>;
};

const AntigravityFloatLand = (p: EntranceRendererProps) => {
  const f=p.localFrame, fall=ramp(f,7,17), rise=ramp(f,0,18);
  return <Stage p={p} style={{opacity:ramp(f,1,8),
    transform:`translateY(${-132*(1-fall)}px) scale(${.91+.09*fall})`}}
    back={<>
      <g transform={`translate(610 ${625-215*rise}) rotate(-7)`} opacity={pulse(f,0,9,18)}>
        <text textAnchor="middle" fontSize="126" fontWeight="800" fontStyle="italic" fill="#e6ffff"
          stroke="#1d709f" paintOrder="stroke" strokeWidth="10">F = ma</text>
        <path d="M-223-116H-155L-175-133M118 34H232" fill="none" stroke="#68feff" strokeWidth="9"/>
      </g>
      {count(22).map(i=>{
        const q=ramp(f,i%7,18+i%7);
        const x=1390+(i%2?1:-1)*(230+((i*43)%192)+28*Math.sin(f*.095+i));
        const y=853-(420+((i*61)%329))*q+14*Math.cos(f*.14+i);
        return <g key={i} transform={`translate(${x} ${y}) scale(${.5+i%5*.12})`}
          opacity={ramp(f,0,6)*(1-.65*ramp(f,17,30))}>
          <path d="M0 42V154" stroke="#78d9ff" strokeWidth="5" opacity={1-ramp(f,14,23)}/>
          <g transform={`rotate(${i*29+q*92+f*1.7})`}>
            <path d="M0-48 22 9 0 44-16 14Z" fill="#55ceff" stroke="#e2ffff" strokeWidth="5"/>
            <path d="M0-48 0 44-16 14Z" fill="#dcffff"/>
          </g>
        </g>;
      })}
      {count(3).map(i=><ellipse key={i} cx="1390" cy={927-(1-fall)*i*63}
        rx={132+i*89+18*Math.sin(f*.12+i)} ry={18+i*12} fill="none"
        stroke={i===1?'#d7aeff':'#aefaff'} strokeWidth="5" strokeDasharray="80 22"
        strokeDashoffset={-4*f} opacity={.78-.39*ramp(f,19,30)}/>)}
    </>}/>;
};

// Cubic segments share endpoints. The tip and every sampled point on the
// ink stroke use the same parameter, including between frame boundaries.
type Point = [number,number];
const brush: Point[] = [
  [144,756], [579,106], [1145,491], [759,703],
  [322,945], [418,149], [1016,265],
  [1656,389], [655,1024], [1430,889],
  [1888,810], [1847,97], [1366,107],
  [1001,122], [925,701], [1375,659],
  [1590,635], [1705,547], [1709,337],
];
const at = (t:number):Point => {
  const n=(brush.length-1)/3, i=Math.min(n-1,Math.floor(clamp(t)*n));
  const v=clamp(t)*n-i,u=1-v;
  const [a,b,c,d]=brush.slice(i*3,i*3+4);
  const axis=(k:number)=>a[k]*u**3+3*b[k]*u*u*v+3*c[k]*u*v*v+d[k]*v**3;
  return [axis(0),axis(1)];
};
const strokePoints = count(181).map(i=>at(i/180));
const CalligraphyRibbonReveal = (p: EntranceRendererProps) => {
  const f=p.localFrame, t=ramp(f,-1,17), emerge=ramp(f,7,17);
  const [x,y]=at(t);
  const points=strokePoints.slice(0,Math.ceil(t*180)).concat([[x,y]]);
  const trace=points.map(([a,b])=>a.toFixed(1)+','+b.toFixed(1)).join(' ');
  const swing=7*Math.sin(f*.18);
  return <Stage p={p} style={{opacity:emerge,
    transform:`translate(${56*(1-emerge)}px,${28*(1-emerge)}px) scale(${.85+.15*emerge}) rotate(${-7*(1-emerge)}deg)`}}
    back={<>
      <defs>
        <linearGradient id="t3-ink" x1="0" x2="1" y1="0" y2=".5">
          <stop stopColor="#ff864d"/><stop offset=".46" stopColor="#ffe7a5"/>
          <stop offset=".75" stopColor="#ff9979"/><stop offset="1" stopColor="#ffdb55"/>
        </linearGradient>
        <radialGradient id="t3-nib"><stop stopColor="#fff"/><stop offset=".26" stopColor="#ffe970" stopOpacity=".88"/>
          <stop offset="1" stopColor="#ff9523" stopOpacity="0"/></radialGradient>
      </defs>
      <g fill="none" opacity={1-.55*ramp(f,17,35)}>
        <polyline points={trace} stroke="#fd9f48" strokeWidth="69" opacity=".13"/>
        <polyline points={trace} stroke="#ffbc48" strokeWidth="43" opacity=".31"/>
        <polyline points={trace} stroke="url(#t3-ink)" strokeWidth="24"/>
        <polyline points={trace} stroke="#ffffd5" strokeWidth="6"/>
        <polyline points={trace} transform="translate(0 21)" stroke="#ffed9a" strokeWidth="3"/>
        <polyline points={trace} pathLength="100" stroke="white" strokeWidth="11"
          strokeDasharray="7 93" strokeDashoffset={-f*2.2}/>
      </g>
      {count(41).map(i=>{
        const [a,b]=at(i/41), age=f-i/41*17;
        return <path key={i} d={star} fill={i%2?'#ffdf7f':'#fff'}
          opacity={ramp(t,i/41,i/41+.02)*(.6+.4*Math.cos(age*.24+i*3.1))}
          transform={`translate(${a+28*Math.sin(i*3)} ${b-32*Math.sin(age*.09+i)}) rotate(${3*age}) scale(${.25+.22*(i%4)})`}/>;
      })}
      <g transform={`translate(${x} ${y})`}>
        <circle r={86+swing} fill="url(#t3-nib)"/>
        <g transform={`rotate(${23+swing}) scale(${Math.min(1-.33*ramp(f,17,27), (y-18)/210)})`}>
          <path d="M0 0Q-22-49 0-110Q22-168 85-197Q90-156 64-120L86-131Q66-76 28-63L50-61Q16-46 0 0Z"
            fill="#ffdd81" stroke="#fffad1" strokeWidth="6"/>
          <path d="M0 0Q3-79 65-168M15-80 45-94M24-104 19-126"
            fill="none" stroke="#a5522b" strokeWidth="6"/>
          <path d="M0 0-11-30 9-27Z" fill="#361a36"/>
        </g>
        <path d={star} transform="scale(1.6)" fill="white"/>
      </g>
    </>}/>;
};

const LensCrackPunch = (p: EntranceRendererProps) => {
  const f=p.localFrame, advance=ramp(f,0,10), impact=pulse(f,5,10,18);
  const fracture=ramp(f,9,14);
  return <Stage p={p} style={{
    opacity:ramp(f,-1,5),transform:`translateX(${-56*impact}px) scale(${.33+.67*advance+.086*impact})`,
  }} back={<g transform="translate(1315 589)" opacity={pulse(f,0,9,18)}>
    {count(29).map(i=><path key={i} d="M290 0 706-9 794 13Z" fill={i%2?'#89deff':'#edfaff'}
      opacity={.14+.12*(i%4)} transform={`rotate(${i*360/29}) scale(${.56+.44*advance})`}/>)}
  </g>} front={<>
    <g transform={`translate(${1220-145*impact} ${727-87*impact}) rotate(${-20*impact}) scale(${impact})`} opacity={impact}>
      <path d="M50 7 144 36 140 117 25 96Z" fill={p.student.appearance.coatColor} stroke="#17283e" strokeWidth="10"/>
      <path d="M-69 57Q-95 18-74-61Q-44-92 21-85Q89-84 88-43L85 52Q70 93 5 90Q-37 90-69 57Z"
        fill="#294981" stroke="#0b1e3b" strokeWidth="9"/>
      <path d="M-65-29Q-50-76 30-71M-29-62V-19M12-65V-24M48-61V-26" fill="none" stroke="#8ef3ff" strokeWidth="10"/>
      <path d="M-81 32Q-34-12 15 16L4 44-55 63" fill="#4678be" stroke="#0c2349" strokeWidth="8"/>
    </g>
    <g transform="translate(1075 640)" fill="none" opacity={1-ramp(f,15,29)}>
      {count(11).map(i=><g key={i} transform={`rotate(${i*360/11}) scale(${.64+.12*(i%4)})`}>
        <path d="M0 0 60-13 86 14 143-12 169-5 262-34M86 14 121 40 131 82" pathLength="1"
          strokeDasharray="1" strokeDashoffset={1-fracture} stroke="#efffff" strokeWidth="5"/>
        <path d="M0 0 60-13 86 14 143-12 169-5 262-34" pathLength="1" opacity=".32"
          strokeDasharray="1" strokeDashoffset={1-fracture} stroke="#6cc7ff" strokeWidth="16"/>
      </g>)}
      <path d={star} fill="white" transform={`scale(${pulse(f,8,10,13)*4})`}/>
    </g>
  </>}/>;
};

const TerminalGlitchDrones = (p: EntranceRendererProps) => {
  const f=p.localFrame, assemble=ramp(f,5,16);
  const command='> spawn_ai --max';
  const typed=Math.min(command.length,Math.ceil((f+1)*command.length/10));
  const jitter=(1-assemble)*Math.sin(f*2.6);
  const dismiss=ramp(f,14,18);
  return <Stage p={p} style={{
    opacity:ramp(f,4,10),clipPath:f<16?`inset(0 0 ${(1-assemble)*100}% 0)`:undefined,
    transform:`translateX(${25*jitter}px) skewX(${3*jitter}deg)`,
  }} back={<>
    <g transform={`translate(${120-78*dismiss} 386)`} opacity={1-dismiss}>
      <rect width="850" height="278" rx="23" fill="#02182c" fillOpacity=".96" stroke="#4af5d9" strokeWidth="5"/>
      <path d="M0 65H850" stroke="#3c96a6" strokeWidth="2"/>
      {['#ff7774','#ffe073','#5ffbd9'].map((color,i)=><circle key={i} cx={36+34*i} cy="33" r="10" fill={color}/>)}
      <text x="810" y="43" fill="#a6fcec" textAnchor="end" fontSize="24" fontWeight="800" letterSpacing="5">11A1 / AI</text>
      <text x="36" y="158" fontFamily="monospace" fill="#62ffe2" fontSize="64" fontWeight="700">
        {command.slice(0,typed)}<tspan opacity={f%6<4?1:0}>▌</tspan>
      </text>
      <text x="39" y="228" fill="#dcfbff" fontSize="30" fontWeight="800" letterSpacing="3" opacity={ramp(f,8,11)}>02 DRONE AI</text>
      {count(14).map(i=><rect key={i} x={456+i*25} y="208" width="18" height="19"
        fill="#52ffe0" opacity={ramp(f,4+i*.42,7+i*.42)}/>)}
    </g>
    <g opacity={pulse(f,1,8,18)}>
      {count(28).map(i=><rect key={i} x={1020+(i%4)*84+82*Math.sin(i*37+f*1.9)} y={130+i*30}
        width={335+180*Math.cos(17*i+f*.67)} height={5+i%4*3} fill={['#31ffde','#208aff','#b5feff'][i%3]} opacity=".65"/>)}
      <path d={`M995 ${90+assemble*875}H1800`} stroke="#84fffd" strokeWidth="11"/>
    </g>
    <ellipse cx="1390" cy="420" rx="342" ry="192" fill="none" stroke="#6fffea" strokeWidth="3"
      strokeDasharray="15 36" strokeDashoffset={-f*3} opacity={.5*ramp(f,5,15)}/>
  </>} front={<>
    {[-1,1].map((s,i)=>{
      const a=(f-9)*.136+i*Math.PI, launch=ramp(f,6+i,14+i);
      const x=1390+s*(328+19*Math.cos(a)), y=424+159*Math.sin(a)+157*(1-launch);
      const scale=launch*(.94+.085*Math.cos(a));
      return <g key={s} transform={`translate(${x} ${y}) rotate(${6*Math.sin(a)}) scale(${scale})`}>
        <path d="M-31 14-20 57-11 22M31 14 20 57 11 22" fill="#4affe4" opacity={.62+.3*Math.cos(f*1.8)}/>
        <path d="M-35 6-53-9M35 6 53-9M0-24V-43" fill="none" stroke="#bbfff9" strokeWidth="7"/>
        <circle cy="-45" r="6" fill="#ffd062"/>
        {[-52,52].map(dx=><g key={dx} transform={`translate(${dx} -12)`}>
          <ellipse rx="20" ry="7" fill="#155366" stroke="#7cfff7" strokeWidth="4"/>
          <path d={`M${-20*Math.sin(f*2)}-11H${20*Math.sin(f*2)}`} stroke="#edffff" strokeWidth="4"/>
        </g>)}
        <rect x="-42" y="-32" width="84" height="64" rx="27" fill="#ccfff9" stroke="#053448" strokeWidth="6"/>
        <rect x="-35" y="-23" width="70" height="41" rx="17" fill="#09293d"/>
        <path d="M-15-8V3M15-8V3" stroke={i?'#ffda69':'#4bffe4'} strokeWidth="10"/>
      </g>;
    })}
  </>}/>;
};

export const team3Entrances: Record<string, (props: EntranceRendererProps) => ReactElement> = {
  t3_08_sky_glider_swoop: SkyGliderSwoop,
  t3_10_cross_slash_split: CrossSlashSplit,
  t3_11_snowboard_360_spray: SnowboardSpray,
  t3_17_radar_lockon_zoom: RadarLockonZoom,
  t3_18_tactical_holo_crown: TacticalHoloCrown,
  t3_21_antigravity_float_land: AntigravityFloatLand,
  t3_29_calligraphy_ribbon_reveal: CalligraphyRibbonReveal,
  t3_32_lens_crack_punch: LensCrackPunch,
  t3_34_terminal_glitch_drones: TerminalGlitchDrones,
};
