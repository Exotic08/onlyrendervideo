import {AbsoluteFill} from 'remotion';
import type {CSSProperties, ReactElement, ReactNode} from 'react';
import {ChibiCharacter, TeacherMai} from '../components/CharacterArt';
import type {EntranceRendererProps, Teacher} from '../types';

const cx = 1390;
const cy = 510;
const gold = '#ffcd59';
const cream = '#fff5c7';
const ice = '#99f5ff';
const ink = '#12314d';
const tau = Math.PI * 2;
const range = (n: number) => Array.from({length: n}, (_, i) => i);
const pair = [-1, 1];
const ease = (f: number, start: number, end: number) => {
  const t = Math.max(0, Math.min(1, (f - start) / (end - start)));
  return t * t * (3 - 2 * t);
};
const pulse = (f: number, at: number, span: number) => Math.exp(-(((f - at) / span) ** 2));
const settle = (f: number) => 1 - .55 * ease(f, 17, 32);
const star = 'M0-46 12-14 45-14 19 7 28 40 0 21-28 40-19 7-45-14-12-14Z';
const glint = 'M0-24 Q3-3 18 0 Q3 3 0 24 Q-3 3-18 0 Q-3-3 0-24Z';

const Effects = ({children}: {children: ReactNode}) =>
  <svg viewBox="0 0 1920 1080" width="100%" height="100%" style={{position:'absolute', inset:0, pointerEvents:'none', zIndex:0}}>
    <defs>
      <radialGradient id="iv-sun">
        <stop stopColor="#fffce2"/>
        <stop offset=".39" stopColor="#ffda69" stopOpacity=".73"/>
        <stop offset="1" stopColor="#ff9e2a" stopOpacity="0"/>
      </radialGradient>
      <linearGradient id="iv-brass" x1="0" y1="0" x2=".82" y2="1">
        <stop stopColor="#ffe68f"/><stop offset=".24" stopColor="#e99830"/>
        <stop offset=".53" stopColor="#fff4ad"/><stop offset=".81" stopColor="#f4b044"/>
        <stop offset="1" stopColor="#ac5e27"/>
      </linearGradient>
      <linearGradient id="iv-light" x1="0" y1="0" x2="1" y2="0">
        <stop stopColor="#fee28b" stopOpacity="0"/><stop offset=".21" stopColor="#ffe591" stopOpacity=".62"/>
        <stop offset=".5" stopColor="#fffeed"/><stop offset=".79" stopColor="#ffe591" stopOpacity=".62"/>
        <stop offset="1" stopColor="#fee28b" stopOpacity="0"/>
      </linearGradient>
    </defs>
    {children}
  </svg>;

const scene = (p: EntranceRendererProps, style: CSSProperties, effects: ReactNode) =>
  <AbsoluteFill style={{overflow:'hidden', isolation:'isolate'}}>
    <Effects>{effects}</Effects>
    <ChibiCharacter student={p.student} localFrame={p.localFrame} style={{...style,zIndex:1}}/>
  </AbsoluteFill>;

const Dial = ({angle, size = 1}: {angle:number; size?:number}) =>
  <g transform={`rotate(${angle}) scale(${size})`}>
    {range(12).map(i=><path key={i} d="M-24-166L-16-205H16L24-166Z" transform={`rotate(${i*30})`} fill="url(#iv-brass)" stroke={cream} strokeWidth="3"/>)}
    <circle r="171" stroke={gold} strokeWidth="17" fill={ink} fillOpacity=".89"/>
    <circle r="146" stroke="#ffeb94" strokeWidth="18" strokeDasharray="3.82 11.47" fill="none"/>
    <circle r="125" stroke={cream} strokeWidth="3" fill="none"/>
    {range(6).map(i=><path key={i} d="M-13-123H13L8-38H-8Z" transform={`rotate(${i*60})`} fill="#bf853b"/>)}
    <path d="M68 52 0 0 28-108" stroke={cream} fill="none" strokeLinecap="round" strokeWidth="10"/>
    <circle r="23" fill="url(#iv-brass)" stroke={cream} strokeWidth="4"/>
  </g>;

const TwinGears = (p: EntranceRendererProps) => {
  const f=p.localFrame, open=ease(f,4,17), reveal=ease(f,5,15);
  const turn=146*ease(f,0,16)+f*.67;
  const gap=190+129*open+14*pulse(f,14,2.4);
  return scene(p,{opacity:reveal,transform:`scale(${.79+.21*reveal+.021*pulse(f,14,2)})`},<>
    <ellipse cx={cx} cy={cy} rx={80+320*open} ry="410" fill="url(#iv-sun)" opacity={.22+.65*pulse(f,8,4)}/>
    {pair.map(s=><g key={s} transform={`translate(${cx+s*gap} ${cy+s*11*Math.sin(f*.1)})`} opacity={settle(f)}>
      <Dial angle={turn*s+(s===1?15:0)} size={1-.28*open}/>
    </g>)}
    <g transform={`translate(1206 740) rotate(${-39-17*(1-reveal)+4*Math.cos(f*.22)})`} opacity={reveal*(1-ease(f,19,24))}>
      <path d="M-13 49V-123A54 54 0 0 1-24-219L-23-170 0-151 24-170 25-219A54 54 0 0 1 13-123V49Q0 70-13 49Z" fill="url(#iv-brass)" stroke={cream} strokeWidth="5"/>
      <path d="M0-107V-17" stroke="#905526" strokeWidth="7" strokeLinecap="round"/>
    </g>
  </>);
};

const IrisShutter = (p: EntranceRendererProps) => {
  const f=p.localFrame, open=ease(f,3,16), reveal=ease(f,5,15);
  const aperture=8+325*open+12*pulse(f,14,2.5);
  return scene(p,{opacity:reveal,transform:`scale(${.78+.22*reveal})`},<>
    <defs>
      <mask id="iv-aperture" maskUnits="userSpaceOnUse" x="-400" y="-400" width="800" height="800">
        <circle r="362" fill="white"/><circle r={aperture} fill="black"/>
      </mask>
    </defs>
    <g transform={`translate(${cx} ${cy})`} opacity={settle(f)}>
      <circle r="390" fill={ink} fillOpacity=".21" stroke="#a9ebfb" strokeWidth="4"/>
      <circle r="375" fill="none" stroke={gold} strokeWidth="10" strokeDasharray="3.27 13.09" strokeDashoffset={f*1.8}/>
      <circle r="350" fill="url(#iv-sun)" opacity={.23+.72*pulse(f,9,2.3)}/>
      <g mask="url(#iv-aperture)" transform={`rotate(${-42+94*open+f*.25})`}>
        {range(9).map(i=><path key={i} transform={`rotate(${i*40})`}
          d="M0 0Q-140-153 0-365A365 365 0 0 1 234.61-279.61Q-9-208 0 0Z"
          fill={['#316690','#365277','#294767'][i%3]} stroke={ice} strokeWidth="3.5"/>)}
      </g>
      <circle r={aperture} fill="none" stroke={cream} strokeWidth="7"/>
      {pair.map(s=><path key={s} transform={`scale(${s} 1)`} d="M318-236L365-178M365 178L318 236" stroke={gold} strokeWidth="11" strokeLinecap="round"/>)}
    </g>
  </>);
};

const SixpackGoldenPillar = (p: EntranceRendererProps) => {
  const f=p.localFrame, rise=ease(f,0,9), reveal=ease(f,3,12);
  const flare=pulse(f,10,3.6), surge=pulse(f,13,2.5);
  // Keep three stars on either side of the silhouette, including the prop at viewer right.
  return scene(p,{opacity:reveal,transform:`scale(${.87+.13*reveal+.034*surge}, ${.79+.21*reveal+.019*surge})`},<>
    <ellipse cx={cx} cy="924" rx={155+244*rise} ry={29+51*rise} fill="url(#iv-sun)"/>
    <ellipse cx={cx} cy="923" rx={121+246*rise+15*Math.sin(f*.3)} ry="58" stroke={cream} strokeWidth="6" fill="none" opacity={settle(f)}/>
    <g transform={`translate(1390 924) scale(1 ${rise})`} opacity={.66*settle(f)+.31*flare}>
      <path d="M-365 0-428-882H428L365 0Z" fill="url(#iv-light)"/>
      {pair.map(s=><g key={s} transform={`scale(${s} 1)`}>
        <path d="M139-6Q323-212 245-413L286-382 260-794 320-509 331-578 346-171 282-233 220-24Z" fill="#ffbc21" opacity=".55"/>
        <path d="M193-5L318-289 278-249 296-697" fill="none" stroke={cream} strokeWidth="8"/>
      </g>)}
      {range(18).map(i=>{
        const y=(i*137+f*(14+i%7))%753;
        return <path key={i} transform={`translate(${(i%2?1:-1)*(183+(i*41)%165)} ${-y})`}
          d="M0 0 3-98 7-9Z" fill={i%3?cream:gold} opacity={.76*Math.sin(Math.PI*y/753)}/>;
      })}
    </g>
    {range(6).map(i=>{
      const row=i%3, s=i<3?-1:1, launch=ease(f,3+row,10+row);
      const distance=launch+.068*pulse(f,11+row,2);
      const x=cx+s*((row===1?393:337)*distance+7*Math.sin(f*.15+i));
      const y=550+(row*267-294)*distance+13*Math.sin(f*.2+i*1.2);
      const glow=.5+.5*Math.cos(f*.38+i*2);
      return <g key={i} transform={`translate(${x} ${y}) rotate(${s*((1-launch)*145+10*Math.sin(f*.2+i))}) scale(${launch*(.84+.22*glow)})`}>
        <circle r="88" fill="url(#iv-sun)"/>
        <path d={star} stroke="#fffbd7" strokeWidth="5" fill="url(#iv-brass)" strokeLinejoin="round"/>
        <path d="M0-40 0 0-37-12-10-12Z" fill="#fff9af"/>
        <path d={glint} transform={`translate(23 -15) scale(${.35+glow})`} fill="white"/>
      </g>;
    })}
  </>);
};

const GoldenScroll = (p: EntranceRendererProps) => {
  const f=p.localFrame, reveal=ease(f,6,16), spread=ease(f,1,14);
  const left=1007, right=left+32+736*spread+11*pulse(f,13,2);
  return scene(p,{opacity:reveal,transform:`translateX(${(1-reveal)*59}px) rotate(${(1-reveal)*4}deg)`,
    clipPath:`inset(-10% ${Math.max(0,(1740-right)/7)}% -10% -10%)`},<>
    <defs><clipPath id="iv-paper"><rect x={left} y="193" width={right-left} height="616"/></clipPath></defs>
    <g opacity={.97-.53*ease(f,17,31)}>
      <g clipPath="url(#iv-paper)">
        <rect x="1007" y="193" width="801" height="616" fill="#713d27" fillOpacity=".92"/>
        <rect x="1037" y="225" width="706" height="552" stroke={gold} strokeWidth="4" fill="#f1b745" fillOpacity=".17"/>
        <path d="M1000 205H1790M1000 796H1790" stroke="url(#iv-brass)" strokeWidth="17"/>
        <path d="M1028 616Q1144 611 1260 387L1330 461 1449 330 1548 515 1628 433Q1722 574 1782 584V752H1028Z" fill="#f8b744" fillOpacity=".26" stroke={gold} strokeWidth="5"/>
        {range(6).map(i=><g key={i} transform={`translate(${i%2?1641:1061} ${312+175*Math.floor(i/2)})`}>
          <path d="M0 0H86Q138-2 108-27Q95-42 79-25Q68-72 42-53Q31-49 27-30Q-9-35 11-15H76M25 14H104" stroke={cream} strokeWidth="4" fill="none"/>
        </g>)}
        <circle cx="1387" cy="420" r="85" fill={gold} opacity=".69"/>
        <path d="M1107 741Q1180 711 1139 616T1117 528M1148 647 1097 622M1135 701 1220 665" stroke={cream} strokeWidth="6" fill="none"/>
        {[[1097,622],[1117,528],[1220,665],[1142,601]].map(([x,y],i)=><g key={i} transform={`translate(${x} ${y}) rotate(${f*.5+i*37})`}>
          {range(5).map(j=><ellipse key={j} cy="-13" rx="7" ry="13" fill={i%2?'#ff9087':cream} transform={`rotate(${j*72})`}/>)}
          <circle r="5" fill={gold}/>
        </g>)}
        <path d="M-132 184H0L130 818H-2Z" transform={`translate(${right-44+ease(f,14,21)*163} 0)`} fill="url(#iv-light)" opacity=".68"/>
      </g>
      {[left,right].map(x=><g key={x} transform={`translate(${x} 0)`}>
        <rect x="-19" y="161" width="38" height="681" rx="18" fill="url(#iv-brass)" stroke={cream} strokeWidth="4"/>
        <path d="M-23 191H23M-23 809H23" stroke="#ac4626" strokeWidth="14"/>
      </g>)}
    </g>
  </>);
};

const FlyingPagesHalo = (p: EntranceRendererProps) => {
  const f=p.localFrame, reveal=ease(f,7,16), gather=ease(f,4,17);
  return scene(p,{opacity:reveal,transform:`translateY(${(1-reveal)*53}px) scale(${.94+.06*reveal})`},<>
    <g transform="translate(1390 510)" opacity={gather*settle(f)}>
      <circle r="349" stroke={gold} strokeWidth="5" strokeDasharray="32 20" strokeDashoffset={f*3} fill="none"/>
      <circle r="365" stroke={cream} strokeWidth="2" fill="none"/>
      <circle r="387" fill="url(#iv-sun)" opacity=".5"/>
    </g>
    {range(10).map(i=>{
      const travel=ease(f,i*.42,12+i*.52);
      const a=tau*i/10-.59*gather-f*.018;
      const radius=352+9*Math.cos(f*.17+i);
      const x=(324+i*105)*(1-travel)+(cx+radius*Math.cos(a))*travel;
      const y=(898-i*55)*(1-travel)+(cy+radius*Math.sin(a))*travel-121*Math.sin(travel*Math.PI);
      const flutter=Math.sin(f*.32+i);
      return <g key={i} opacity={(.2+.8*ease(f,i*.31,4+i*.31))*(.45+.55*settle(f))}
        transform={`translate(${x} ${y}) rotate(${-73*(1-travel)+travel*(a*360/tau+90)+flutter*12}) scale(${.81+flutter*.16} 1)`}>
        <circle r="81" fill="url(#iv-sun)" opacity=".6"/>
        <path d="M-39-51Q-2-60 40-51L40 30 17 51Q-10 43-39 51Z" fill="#fffae1" stroke={gold} strokeWidth="4"/>
        <path d="M17 51V30H40" stroke="#d9802e" strokeWidth="3" fill={gold}/>
        <path d="M-24-30H7M-24-14H26M-24 0H26M-24 14H14" fill="none" stroke="#be802b" strokeWidth="4"/>
      </g>;
    })}
  </>);
};

const runes = [
  'M0-27V26M-16-9 0-24 16-9 0 6-16-9M-15 12 0 26 15 12',
  'M-20-15H20L0 24ZM0-23V8M-17 20H17',
  'M-19 22V-22L19 22V-22M-18 0H19',
  'M0-27-18 0 0 27 18 0ZM-17 0H17M0-7V7',
];
const RuneRingConverge = (p: EntranceRendererProps) => {
  const f=p.localFrame, close=ease(f,0,10), scatter=ease(f,10,18), reveal=ease(f,9,16);
  const radius=397-354*close+302*scatter;
  return scene(p,{opacity:reveal,transform:`scale(${.9+.1*reveal+.017*pulse(f,15,2)})`},<>
    <g transform={`translate(1390 506) rotate(${125*close+54*scatter+f*.85})`} opacity={settle(f)}>
      <circle r={radius+40} fill="none" stroke={gold} strokeWidth="4" strokeDasharray="21 8"/>
      <circle r={radius-39} fill="none" stroke={cream} strokeWidth="3"/>
      {range(12).map(i=><g key={i} transform={`rotate(${i*30}) translate(0 ${-radius}) scale(${1-.75*(close-scatter)})`}>
        <circle r="43" fill="url(#iv-sun)" opacity=".74"/>
        <path d={runes[i%4]} stroke={cream} strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      </g>)}
    </g>
    <g transform={`translate(1390 506) scale(${pulse(f,10.5,3)})`}>
      <circle r="416" fill="url(#iv-sun)"/>
      <path d={glint} transform="scale(27 11)" fill={cream}/>
    </g>
  </>);
};

const GoldenBellRipple = (p: EntranceRendererProps) => {
  const f=p.localFrame, reveal=ease(f,5,17), drift=ease(f,4,16);
  const x=cx-317*drift, y=280-83*drift;
  const swing=Math.sin(f*.66)*(23-18*drift);
  return scene(p,{opacity:reveal,transform:`translateY(${(1-reveal)*39}px)`},<>
    {range(3).map(i=>{
      const age=f-2-i*3, t=ease(age,0,22);
      return <g key={i} opacity={age<0?0:1-t}>
        <circle cx={cx} cy="460" r={22+t*1490} fill="none" stroke={gold} strokeWidth="31" opacity=".23"/>
        <circle cx={cx} cy="460" r={22+t*1490} fill="none" stroke={i===1?ice:cream} strokeWidth="5"/>
      </g>;
    })}
    <ellipse cx={cx} cy="573" rx="385" ry="457" fill="url(#iv-sun)" opacity={.61*reveal*settle(f)}/>
    <g transform={`translate(${x} ${y}) scale(${1.23-.55*drift}) rotate(${swing})`}>
      <circle cy="106" r="210" fill="url(#iv-sun)" opacity=".79"/>
      <circle r="27" stroke={gold} strokeWidth="12" fill="none"/>
      <circle cx={-1.2*swing} cy="202" r="26" fill="#cd7229" stroke={cream} strokeWidth="5"/>
      <path d="M-119 174Q-84 137-83 91A83 77 0 0 1 83 91Q84 137 119 174Z" fill="url(#iv-brass)" stroke={cream} strokeWidth="6"/>
      <path d="M-51 103Q-49 61-25 54" fill="none" stroke="white" strokeWidth="12" strokeLinecap="round"/>
      <rect x="-127" y="166" width="254" height="32" rx="16" fill={gold} stroke={cream} strokeWidth="6"/>
      <path d="M0 6Q-112-61-82 37Q-60 62 0 6Q76 67 86 35Q109-61 0 6Z" fill="#d43446" stroke="#ffb58a" strokeWidth="4"/>
      <circle cy="6" r="18" fill="#fc6360"/>
    </g>
  </>);
};

const silhouette = 'M1384 80Q1580 80 1584 253L1578 322 1545 364 1512 430 1574 498 1648 644 1557 690 1529 761 1497 777 1503 866 1544 896 1543 934H1405L1390 803 1372 934H1238L1237 895 1270 861 1277 772 1240 755 1224 681 1135 648 1200 494 1263 434 1234 368 1192 323 1190 238Q1207 87 1384 80Z';
const WireframeConstruct = (p: EntranceRendererProps) => {
  const f=p.localFrame, build=ease(f,0,11), paint=ease(f,8,17);
  const top=958-919*build, scan=56+921*paint;
  return scene(p,{clipPath:`inset(-10% -10% ${(1-paint)*105-4}% -10%)`,opacity:ease(f,8,10)},<>
    <defs>
      <clipPath id="iv-wire"><path d={silhouette}/></clipPath>
      <clipPath id="iv-assemble"><rect x="1060" y={top} width="660" height={965-top}/></clipPath>
    </defs>
    <g opacity={.72*settle(f)} stroke={ice} fill="none">
      {range(9).map(i=><path key={i} d={`M${1040+i*86} 952 1390 734`} strokeWidth="3"/>)}
      <ellipse cx="1390" cy="902" rx="352" ry="70" strokeWidth="4" strokeDasharray="22 11" strokeDashoffset={-f*3}/>
      {pair.map(s=><g key={s} transform={`translate(1390 510) scale(${s} 1)`}>
        <path d="M263-317H338V-242M263 276H338V201" strokeWidth="7"/>
        <path d="M316-219V180" strokeWidth="14" strokeDasharray="2 16" strokeDashoffset={f}/>
      </g>)}
    </g>
    <g clipPath="url(#iv-assemble)" opacity={1-.92*paint} stroke={ice}>
      <path d={silhouette} fill="#042e47" fillOpacity=".78" strokeWidth="6"/>
      <g clipPath="url(#iv-wire)" strokeWidth="2.5">
        {range(17).map(i=><path key={i} fill="none" d={`M1050 ${i*58+24}H1730M${745+i*64} 0l499 968M${1056+i*64} 0l-499 968`}/>)}
        <path d="M1190 263Q1390 322 1586 263M1210 468Q1390 569 1570 468M1241 737Q1390 783 1539 737M1390 75V814" strokeWidth="6" fill="none"/>
      </g>
    </g>
    <path d={`M1045 ${f<8?top:scan}H1735`} stroke={cream} strokeWidth="6" opacity={1-ease(f,16,19)}/>
  </>);
};

const TimeLeverSpotlight = (p: EntranceRendererProps) => {
  const f=p.localFrame, pull=ease(f,3,11), switchOn=ease(f,10,13), reveal=ease(f,10,16);
  const angle=5+123*pull+5*pulse(f,11,1.4);
  return scene(p,{opacity:.65+.35*reveal,filter:`brightness(${.17+.83*reveal+1.22*pulse(f,12,1.8)})`,
    transform:`translateX(${-32*pulse(f,7,3)}px) rotate(${-3*pulse(f,7,3)}deg)`},<>
    <rect width="1920" height="1080" fill="#041733" opacity={.55*(1-switchOn)}/>
    <g opacity={switchOn*(.42+.58*settle(f))}>
      <path d="M1344 0H1436L1822 946H958Z" fill="url(#iv-light)" opacity=".75"/>
      <path d="M1344 0 958 946M1436 0 1822 946" stroke={cream} strokeWidth="5"/>
      <ellipse cx="1390" cy="937" rx="435" ry="78" fill="url(#iv-sun)"/>
      <ellipse cx="1390" cy="937" rx="406" ry="54" fill="none" stroke={cream} strokeWidth="5"/>
      {range(12).map(i=><path key={i} transform={`translate(${cx+(i%2?1:-1)*(202+i*13)} ${305+(i*137+f*4)%603}) scale(${.38+.24*Math.sin(f*.15+i)})`} d={glint} fill={cream}/>)}
    </g>
    <g transform="translate(1031 641)" opacity={1-.66*ease(f,17,32)}>
      <path d="M9-201A201 201 0 0 1 163 119" fill="none" stroke={gold} strokeWidth="16" strokeDasharray="4 11"/>
      <rect x="-42" y="0" width="84" height="261" rx="29" fill={ink} stroke={gold} strokeWidth="7"/>
      <rect x="-22" y="59" width="44" height="161" rx="14" fill={switchOn>.5?'#62ffcb':'#f45b59'}/>
      <g transform={`rotate(${angle})`}>
        <path d="M0 0V-173" stroke={cream} strokeWidth="29"/>
        <path d="M0 0V-173" stroke={gold} strokeWidth="17"/>
        <circle cy="-178" r="34" fill="#e8444e" stroke={cream} strokeWidth="7"/>
        <circle cx="-8" cy="-185" r="10" fill="#ffc3a9"/>
      </g>
      <circle r="45" fill="url(#iv-brass)" stroke={cream} strokeWidth="6"/>
      <circle r="17" fill={ink}/>
    </g>
  </>);
};

const GoldenAuroraBloom = ({teacher,localFrame:f}: {teacher:Teacher;localFrame:number}) => {
  const bloom=ease(f,0,24), reveal=ease(f,6,26), shadow=ease(f,78,89);
  const radius=53+303*bloom+25*pulse(f,21,6);
  const angle=f*.009+1.08*bloom;
  return <AbsoluteFill style={{overflow:'hidden',isolation:'isolate'}}>
    <Effects>
      <g opacity={1-.48*shadow}>
        <ellipse cx="1390" cy="502" rx={138+457*bloom} ry={164+451*bloom} fill="url(#iv-sun)" opacity={.77+.16*pulse(f,18,8)}/>
        {range(4).map(i=>{
          const y=245+i*122+39*Math.sin(f*.068+i);
          return <path key={i} d={`M${810-241*(1-bloom)} ${y-83}Q1070 ${y+151} 1390 ${y}T1957 ${y+8}V${y+55}Q1690 ${y-59} 1390 ${y+45}T810 ${y-83}`}
            fill="url(#iv-light)" opacity={.19+.22*bloom}/>;
        })}
        <g transform={`translate(1390 486) rotate(${angle*360/tau})`}>
          {range(12).map(i=><g key={i} transform={`rotate(${i*30}) translate(0 ${-radius*.49}) scale(${.24+.73*bloom})`}>
            <path d="M0 126Q-89-12 0-214Q89-12 0 126Z" fill="url(#iv-light)" opacity=".48"/>
            <path d="M0-212V26M0-155 32-126M0-155-32-126" fill="none" stroke={cream} strokeWidth="4" opacity=".81"/>
          </g>)}
          <circle r={radius} stroke={cream} strokeWidth="3" fill="none" opacity=".72"/>
          <circle r={radius+14} stroke={gold} strokeWidth="6" strokeDasharray="2 16" fill="none" opacity=".9"/>
        </g>
        {range(26).map(i=>{
          const a=i*tau/26-angle, r=radius+37*Math.sin(f*.074+i*1.8);
          const x=cx+r*Math.cos(a), y=486+r*Math.sin(a);
          return <g key={i} transform={`translate(${x} ${y}) rotate(${i*137+f*1.42}) scale(${.51+.39*Math.sin(i+f*.13)+.22*bloom})`}>
            <circle r="43" fill="url(#iv-sun)" opacity=".68"/>
            {i%3===0?<path d={glint} fill="white"/>:<g stroke={cream} strokeWidth="4" strokeLinecap="round">
              {range(6).map(j=><path key={j} d="M0 0V-21M-6-15 0-10 6-15" transform={`rotate(${j*60})`} fill="none"/>)}
            </g>}
          </g>;
        })}
        <ellipse cx="1390" cy="927" rx={317*bloom} ry="54" fill="url(#iv-sun)"/>
      </g>
      <rect width="1920" height="1080" fill="#061331" opacity={.4*shadow}/>
    </Effects>
    <TeacherMai teacher={teacher} localFrame={f} style={{zIndex:1,opacity:reveal,transform:`translateY(${34*(1-reveal)}px) scale(${.89+.11*reveal+.012*pulse(f,24,4)})`}}/>
  </AbsoluteFill>;
};

export const team4Entrances: Record<string, (props: EntranceRendererProps) => ReactElement> = {
  t4_09_twin_gears_part: TwinGears,
  t4_13_iris_shutter_open: IrisShutter,
  t4_15_sixpack_golden_pillar: SixpackGoldenPillar,
  t4_20_golden_scroll_unroll: GoldenScroll,
  t4_23_flying_pages_halo: FlyingPagesHalo,
  t4_25_rune_ring_converge: RuneRingConverge,
  t4_27_golden_bell_ripple: GoldenBellRipple,
  t4_30_wireframe_construct: WireframeConstruct,
  t4_36_time_lever_spotlight: TimeLeverSpotlight,
};
export const teacherGoldenAuroraBloom = GoldenAuroraBloom;
