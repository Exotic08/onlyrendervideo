import {AbsoluteFill} from 'remotion';
import type {CSSProperties, ReactElement, ReactNode} from 'react';
import {ChibiCharacter} from '../components/CharacterArt';
import type {EntranceRendererProps} from '../types';

// All tracks share a floor and a camera. Each director owns its own 18-frame action.
const clamp = (n: number) => Math.max(0, Math.min(1, n));
const ease = (f: number, a: number, b: number) => {
  const t = clamp((f - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const arc = (f: number, a: number, b: number) => {
  const t = clamp((f-a)/(b-a));
  return 4*t*(1-t);
};
const move = (x=0,y=0,angle=0,sx=1,sy=sx) =>
  `translate(${x}px, ${y}px) rotate(${angle}deg) scale(${sx}, ${sy})`;
const cover: CSSProperties = {position:'absolute',inset:0,width:'100%',height:'100%',pointerEvents:'none'};
const star = 'M0-19 4-4 17 0 4 4 0 19-4 4-17 0-4-4Z';
const Stage = ({p,style,children,front,echoes}:{
  p:EntranceRendererProps;style:CSSProperties;children:ReactNode;front?:ReactNode;echoes?:ReactNode;
})=><AbsoluteFill style={{overflow:'hidden'}}>
  <svg viewBox="0 0 1920 1080" style={cover}>
    <defs>
      <radialGradient id="t1-glow"><stop stopColor="white" stopOpacity=".96"/><stop offset=".3" stopColor={p.team.accentColor} stopOpacity=".56"/><stop offset="1" stopColor={p.team.themeColor} stopOpacity="0"/></radialGradient>
      <radialGradient id="t1-snow"><stop stopColor="#ffffff"/><stop offset=".68" stopColor="#bcfcff" stopOpacity=".7"/><stop offset="1" stopColor="#74dfff" stopOpacity="0"/></radialGradient>
    </defs>
    {children}
  </svg>
  {echoes}
  <ChibiCharacter student={p.student} localFrame={p.localFrame} style={style}/>
  {front&&<svg viewBox="0 0 1920 1080" style={{...cover,zIndex:2}}>{front}</svg>}
</AbsoluteFill>;

const Streak = ({d,color,t=1,width=9,alpha=1}:{d:string;color:string;t?:number;width?:number;alpha?:number}) =>
  <g opacity={alpha} fill="none" strokeLinecap="round" strokeLinejoin="round">
    {[4,1,.31].map((n,i)=><path key={i} d={d} pathLength="1" strokeDasharray="1 1" strokeDashoffset={1-clamp(t)}
      stroke={i===2?'#fff':color} strokeWidth={width*n} opacity={[.16,.94,1][i]}/>)}
  </g>;

const Powder=({f,x,y=927,spread=265,lift=176,color='#d8faff'}:{f:number;x:number;y?:number;spread?:number;lift?:number;color?:string})=>{
  if(f<0||f>24)return null;
  return <g>{Array.from({length:21},(_,i)=>{
    const age=clamp((f-i%4*.7)/20), side=i%2===0?-1:1;
    const r=(1-(1-age)**3)*spread*(.4+((i*13)%17)/29);
    const cy=y-lift*(.45+(i*11%9)/16)*Math.sin(Math.PI*age);
    const cx=x+side*r;
    return <g key={i} opacity={.94*(1-ease(age,.42,1))*ease(age,0,.09)}>
      <circle cx={cx} cy={cy} r={22+age*43} fill="url(#t1-snow)" opacity=".48"/>
      <path d={star} transform={`translate(${cx} ${cy}) rotate(${i*63+age*130}) scale(${.28+i%4*.13})`} fill={i%3?color:'white'}/>
    </g>;
  })}</g>;
};

const ParabolaLaserWarp=(p:EntranceRendererProps)=>{
  const f=p.localFrame;
  const t=ease(f,2,12),flash=arc(f,6,14),warp=ease(f,7,10);
  const scale=arc(f,10,18),fade=1-ease(f,17,35);
  return <Stage p={p} style={{opacity:warp,transform:move(0,0,0,.16+.84*warp+.055*scale,1-.04*scale)}}>
    <g opacity={fade}>
      <Streak d="M997 923H1790M1390 951V125" color="#59dfff" width={4} t={ease(f,0,4)}/>
      <g opacity={ease(f,1,4)} fill="#d7fcff" fontSize="37" fontWeight="800">
        <path d="M1772 910 1796 923 1772 936ZM1378 144 1390 117 1402 144Z"/>
        <text x="1805" y="935">x</text><text x="1412" y="135">y</text><text x="1352" y="966">O</text>
        <text x="1015" y="236" fontStyle="italic">y = x²</text>
        {[-3,-2,-1,1,2,3].map(i=><path key={i} d={`M${1390+100*i} 911v24`} stroke="#bbf7ff" strokeWidth="4"/>)}
      </g>
      <Streak d="M1030 293Q1390 1553 1750 293" t={t} width={12} color="#1bdcff"/>
      <circle cx={1030+720*t} cy={923-630*(2*t-1)**2} r="42" fill="url(#t1-snow)"/>
      <ellipse cx="1390" cy="531" rx={38+290*flash} ry="484" opacity={flash} fill="url(#t1-snow)"/>
      {Array.from({length:13},(_,i)=><rect key={i} x={1116+i*45} y={916-814*ease(f,6+i%4,13+i%4)}
        width={5+i%4*2} height={36+i%5*16} fill="#d4fdff" opacity={flash}/>)}
    </g>
    <Powder f={f-7} x={1390} lift={240}/>
  </Stage>;
};

const ZigzagLightningDrop=(p:EntranceRendererProps)=>{
  const f=p.localFrame,t=ease(f,0,7),drop=ease(f,6,11),impact=arc(f,10,14),rebound=arc(f,14,18);
  const fade=1-ease(f,8,21);
  return <Stage p={p} style={{opacity:ease(f,5,8),transform:move(38*(1-drop),-276*(1-drop),4*(1-drop),.62+.38*drop+.08*impact, .62+.38*drop-.09*impact+.019*rebound)}}>
    <g opacity={fade}>
      <Streak d="M88 75 1300 119 686 481 1010 614 974 649 1390 932" color="#ff2146" t={t} width={20}/>
      <Streak d="M1171 193 1176 280 1119 292 1151 361M835 551 708 588 732 634 619 690" color="#ff8596" width={4} t={ease(f,3,8)}/>
      <path d="M77 60 490 54 440 78 764 83 230 91Z" fill="#fff1a8"/>
      <ellipse cx="1390" cy="858" rx="500" ry="430" fill="url(#t1-glow)" opacity={arc(f,5,12)}/>
    </g>
    {[-1,1].map(s=><g key={s} transform={`translate(1390 921) scale(${s} 1)`} opacity={ease(f,6,10)*(1-ease(f,19,39))}>
      <Streak d="M20 0 258-60 201-71 392-232" color="#ff466a" width={7} t={ease(f,6,12)}/>
      <path d={star} transform={`translate(389 -233) scale(${1.2+.3*Math.cos(f*.5)})`} fill="#ffe086"/>
    </g>)}
    <Powder f={f-7} x={1390} lift={290} spread={417} color="#ffb4be"/>
  </Stage>;
};

const IceSlipOvershoot=(p:EntranceRendererProps)=>{
  const f=p.localFrame;
  const slide=1-(1-clamp(f/10))**1.5;
  const first=ease(f,10,14),second=ease(f,14,18),hop=arc(f,10,14)+arc(f,14,18);
  const x=-973+1143*slide-96*first-74*second;
  const tilt=-14*arc(f,0,10)+9*arc(f,9,15)-4*arc(f,14,18);
  const scratch=ease(f,16,21)*(1-ease(f,43,49));
  // Extend the raised mitten to the temple in the same space as the bobbing arm.
  const angle=(113+9*Math.sin(f*.46))*Math.PI/180;
  const handX=1390+(-79+29*Math.cos(angle)-128*Math.sin(angle))*900/680;
  const handY=95+(379-29*Math.sin(angle)+128*Math.cos(angle)+3*Math.sin(.16*f+7))*900/680;
  const wrist=handY+(334+10*Math.sin(f*1.25)-handY)*scratch;
  const gx=handX+(1189-handX)*scratch;
  const front=<g opacity={scratch}>
    <path d={`M${handX} ${handY}Q${handX-33} ${wrist+24} ${gx} ${wrist}`} fill="none" stroke="#233858" strokeWidth="46" strokeLinecap="round"/>
    <g transform={`translate(${gx} ${wrist}) rotate(${9*Math.sin(f*1.25)})`}>
      <ellipse rx="34" ry="41" fill="#233858" stroke="#142442" strokeWidth="5"/>
      <path d="M-24-5 4-21M-54-35l-22-17M-65 0l-26 1M-26-55l-10-26" stroke="#e3f7ff" strokeWidth="7" strokeLinecap="round"/>
    </g>
  </g>;
  return <Stage p={p} style={{transform:move(x,-38*hop,tilt,1+.04*arc(f,8,12),1-.06*arc(f,8,12))}} front={front}>
    <g opacity={1-ease(f,12,27)}>
      <Streak d="M280 956Q754 968 1574 931M291 971Q754 981 1571 951" color="#77e9ff" width={5} t={slide}/>
      <text x="870" y="386" textAnchor="middle" fontWeight="900" fontSize="105" fill="#fff" stroke="#073860" strokeWidth="10" paintOrder="stroke" opacity={ease(f,3,6)*(1-ease(f,13,18))} transform="rotate(-11 870 386)">ỐI!</text>
    </g>
    <Powder f={f-6} x={1495} spread={340} lift={208}/>
    {[10,14].map((start,i)=><g key={start} opacity={ease(f,start,start+2)*(1-ease(f,24,38))}>
      <ellipse cx={1577-i*85} cy={951-i*9} rx="39" ry="9" fill="#5896bc" fillOpacity=".5" stroke="#edfeff" strokeWidth="4"/>
      <Powder x={1577-i*85} f={f-start} spread={104} lift={64}/>
    </g>)}
  </Stage>;
};

const DualOrbitBalance=(p:EntranceRendererProps)=>{
  const f=p.localFrame,join=ease(f,0,5),turn=ease(f,5,11),part=ease(f,11,17);
  const gap=(1-join)*225+part*225;
  return <Stage p={p} style={{opacity:ease(f,10,14),transform:move(0,0,0,.34+.66*part+.04*arc(f,14,18),.91+.09*part)}}>
    <g transform={`translate(1390 524) rotate(${180*turn})`} opacity={1-.58*part-.42*ease(f,26,46)}>
      {[0,1].map(i=><g key={i} transform={`rotate(${i*180}) translate(${gap} 0)`}>
        <path d="M0-240A240 240 0 0 1 0 240C-166 240-166 0 0 0C166 0 166-240 0-240Z" fill={i?'#226cba':'#ffba43'} stroke={i?'#8efaff':'#fffcc1'} strokeWidth="8"/>
        <circle cy="120" r="37" fill={i?'#fff6b1':'#3facf1'} stroke="#fff" strokeWidth="5"/>
        <Streak d="M0-254A254 254 0 0 1 0 254" color={i?'#60eeff':'#ffe574'} width={7}/>
      </g>)}
    </g>
    <ellipse cx="1390" cy="931" rx={250+70*part} ry="43" fill="none" stroke="#fff6ad" strokeWidth="8" strokeDasharray="100 16" strokeDashoffset={-f*3} opacity={join*(1-ease(f,21,37))}/>
  </Stage>;
};

const KunaiSmokePoof=(p:EntranceRendererProps)=>{
  const f=p.localFrame,reveal=ease(f,9,16);
  return <Stage p={p} style={{opacity:reveal,transform:move(0,26*(1-reveal),0,.84+.16*reveal+.035*arc(f,13,18),1)}}>
    {[-1,1].map((s,i)=>{
      const age=f-i*2,fall=clamp(age/7)**1.55,hit=ease(age,7,10),vanish=1-ease(age,16,28);
      const x=1390+s*(410-193*fall),y=215+704*fall;
      return <g key={s}>
        <g opacity={ease(age,-1,1)*vanish}>
          <Streak d={`M${1390+s*410} 215L${x} ${y}`} color="#42daff" width={5} alpha={1-hit}/>
          <g transform={`translate(${x} ${y}) rotate(${s*(15+4*arc(age,7,11))})`}>
            <path d="M0-109V-170" stroke="#142948" strokeWidth="19"/>
            <path d="M-10-119 10-129M-10-137 10-147M-10-155 10-165" stroke="#84f6ff" strokeWidth="5"/>
            <circle cy="-179" r="14" stroke="#affdff" fill="none" strokeWidth="7"/>
            <path d="M0 0-30-89 0-123 30-89Z" fill="#6ae5ff" stroke="#f2ffff" strokeWidth="5"/>
            <path d="M0 0V-123L-30-89Z" fill="#f2ffff"/>
          </g>
        </g>
        <Powder x={1390+s*217} f={age-7} spread={219} lift={187}/>
        {Array.from({length:9},(_,j)=>{
          const t=ease(age,6+j%3,20+j%4),r=16+117*Math.sin(t*Math.PI);
          return <circle key={j} cx={1390+s*(132+185*t+54*Math.sin(j*3.5))} cy={915-t*(340+67*(j%6))}
            r={r} fill={j%3?'url(#t1-snow)':'#2ea8eb'} opacity={.87*arc(t,0,1)}/>;
        })}
      </g>;
    })}
  </Stage>;
};

const RoseSnowVortex=(p:EntranceRendererProps)=>{
  const f=p.localFrame,turn=ease(f,5,15),spin=arc(f,5,17);
  const petal=(i:number,front:boolean)=>{
    const a=i*2.4+f*.265,age=ease(f,i%8-3,15+i%11),r=95+age*(174+i%5*25);
    const x=1390+Math.sin(a)*r,y=924-age*(274+i%10*53)+89*Math.cos(a);
    if((Math.cos(a)>0&&y>638)!==front)return null;
    return <g key={i} transform={`translate(${x} ${y}) rotate(${a*57}) scale(${.57+i%4*.24})`} opacity={ease(f,-2,4)*(1-ease(f,20+i%12,38+i%13))}>
      <path d={i%3?'M0 0Q-35-24-15-39Q12-37 0 0Z':star} fill={i%2?'#ff95b8':'#ffde6e'} stroke="#fff8e2" strokeWidth="2.5"/>
      <circle r="4" fill="white"/>
    </g>;
  };
  return <Stage p={p} style={{opacity:ease(f,5,10),transform:move(47*spin,-49*spin,7*spin,.2+.8*turn+.045*arc(f,13,18),.9+.1*turn)}}
    front={Array.from({length:38},(_,i)=>petal(i,true))}>
    <Streak d="M1190 930C2010 835 865 699 1160 582S1982 344 1420 201Q1184 127 1056 327"
      color="#ff8dbf" width={10} t={ease(f,0,16)} alpha={1-ease(f,15,32)}/>
    {Array.from({length:38},(_,i)=>petal(i,false))}
  </Stage>;
};

const VDashAfterimage=(p:EntranceRendererProps)=>{
  const f=p.localFrame;
  const position=(age:number)=>{
    const dive=ease(age,0,5),vault=ease(age,5,11),stop=ease(age,11,17);
    const scale=.36+.31*dive-.22*vault+.55*stop;
    return move(-900+400*dive+728*vault-228*stop,-538+510*dive-443*vault+471*stop,
      -11*arc(age,0,5)+15*arc(age,5,11)-8*arc(age,11,17),scale,scale-.07*arc(age,14,18));
  };
  const echoes=f<21?[3,2,1].map(i=><div key={i} style={{...cover,opacity:(.53-.1*i)*ease(f,i,i+2)*(1-ease(f,15,21))}}>
    <ChibiCharacter student={p.student} localFrame={Math.max(0,f-1.7*i)} style={{transform:position(f-i*1.7),filter:'brightness(1.48) saturate(.4)'}}/>
  </div>):null;
  return <Stage p={p} style={{transform:position(f)}} echoes={echoes}>
    <g opacity={1-ease(f,12,24)}>
      <Streak d="M452 340 890 874" color="#ffdf44" width={16} t={ease(f,0,5)}/>
      <Streak d="M890 874 1618 387" color="#fff179" width={16} t={ease(f,5,11)}/>
      <Streak d="M1618 387 1390 931" color="#76faff" width={8} t={ease(f,11,17)}/>
      <path d={star} transform={`translate(890 874) scale(${6*arc(f,3,10)})`} fill="#fff"/>
    </g>
    <Powder x={890} f={f-5} lift={124} spread={237}/>
    <Powder x={1390} f={f-15} spread={352} color="#ffef83"/>
  </Stage>;
};

const TitanTiltUp=(p:EntranceRendererProps)=>{
  const f=p.localFrame,pan=ease(f,4,16),step=ease(f,0,6);
  const shake=f>6?Math.sin((f-6)*2.45)*(1-ease(f,6,15))*13:0;
  const slam=arc(f,5,10);
  return <Stage p={p} style={{
    transform:move(shake,-49*(1-step)+slam*5,-2*(1-step),1+.16*(1-pan),1+.16*(1-pan)-.12*slam),
    clipPath:`inset(${77-91*pan}% -16% -12% -16%)`,
  }}>
    <g transform={`translate(${shake} ${shake*.35})`}>
      <ellipse cx="1390" cy="929" rx={410*ease(f,5,16)} ry={65*ease(f,5,16)} fill="none" stroke="#efffff" strokeWidth={17-11*pan} opacity={1-ease(f,9,22)}/>
      {[-1,1].map(s=><g key={s} transform={`translate(1390 931) scale(${s} 1)`}>
        <Streak d="M45 0 217-22 201-2 381 35M201-2 282-52 395-53" color="#82eaff" t={ease(f,5,11)} width={5} alpha={1-ease(f,17,28)}/>
        <g transform={`translate(0 ${-824*pan})`} opacity={1-ease(f,15,21)}>
          <path d="M-311-7H311" fill="none" stroke="#bfffff" strokeWidth="4"/>
          <path d="M321-28 303-7 321 14" stroke="#fff" strokeWidth="6" fill="none"/>
        </g>
        {Array.from({length:11},(_,i)=><path key={i} d={`M340 ${-i*81}h${i%2?25:49}`} stroke="#cafdff" strokeWidth={i%2?3:6} opacity={ease(f,4+i,7+i)*(1-ease(f,21,33))}/>)}
      </g>)}
    </g>
    <Powder f={f-5} x={1390} spread={469} lift={255}/>
  </Stage>;
};

const BannerPlantDrop=(p:EntranceRendererProps)=>{
  const f=p.localFrame,drop=clamp(f/8)**1.72,land=ease(f,7,14),fold=ease(f,14,22),bend=14*Math.sin(f*.4);
  return <Stage p={p} style={{opacity:ease(f,5,9),transform:move(95*(1-land),-128*arc(f,4,14),-5*(1-land),.8+.2*land+.06*arc(f,13,17),.8+.2*land-.07*arc(f,13,17))}}>
    <g transform={`translate(1043 ${224+710*drop}) scale(${.33+.67*drop})`} opacity={1-ease(f,23,37)}>
      <path d="M0 0V-760" stroke="#7e421f" strokeWidth="23" strokeLinecap="round"/>
      <path d="M0 0V-760" stroke="#ffdf72" strokeWidth="13" strokeLinecap="round"/>
      <path d={star} fill="#fff3a3" transform="translate(0 -768) scale(2.1)"/>
      <g transform={`scale(${1-.93*fold} 1)`}>
        <path d={`M-10-720Q-117 ${-765+bend} -227-724T-476 ${-708+bend}L-397-605 -476 ${-499+bend}Q-345-453-224-501T-10-495Z`} fill={p.team.themeColor} stroke={p.team.accentColor} strokeWidth="10"/>
        <path d="M-16-695Q-112-727-224-690T-435-677M-16-519Q-113-557-228-515T-427-518" stroke="#fff8c4" strokeWidth="5" fill="none"/>
        <text x="-214" y="-580" fontFamily="Be Vietnam Pro, Arial" textAnchor="middle" fontSize="76" fontWeight="900" fill="#fff" stroke="#ab3920" strokeWidth="7" paintOrder="stroke" opacity={1-fold}>TỔ {p.team.teamId}</text>
      </g>
    </g>
    {[0,3].map(i=><ellipse key={i} cx="1043" cy="931" rx={652*ease(f,7+i,21+i)} ry={95*ease(f,7+i,21+i)} fill="none" stroke={i?'#fffbed':'#ffda57'} strokeWidth={i?5:12} opacity={1-ease(f,12+i,21+i)}/>)}
    <Powder x={1043} f={f-8} spread={314} lift={248} color="#ffdd67"/>
  </Stage>;
};

const SonicWordShatter=(p:EntranceRendererProps)=>{
  const f=p.localFrame,zoom=ease(f,0,7),burst=ease(f,7,17),swing=ease(f,5,12),step=ease(f,6,16);
  const label=<text textAnchor="middle" fontFamily="Be Vietnam Pro, Arial" fontSize="156" fontWeight="900" letterSpacing="5" fill="#fff" stroke="#27ceff" strokeWidth="9" paintOrder="stroke">READY!</text>;
  const angle=(65+8*Math.sin(.18*f))*Math.PI/180;
  const gripX=1390+(-79+30*Math.cos(angle)-130*Math.sin(angle))*900/680;
  const gripY=95+(636+(379-30*Math.sin(angle)+130*Math.cos(angle)-636)*1.14)*900/680;
  return <Stage p={p} style={{opacity:ease(f,3,9),transform:move(95*(1-step),-19*arc(f,7,16),-3*arc(f,4,14),.91+.09*step)}}>
    <g transform={`translate(654 468) scale(${.17+.83*zoom})`} opacity={1-burst}>
      {f<8?label:Array.from({length:12},(_,i)=>{
        const x=-360+i*60,dy=(i%2?1:-1)*(130+i%5*40)*burst;
        return <g key={i} transform={`translate(${x*.5*burst} ${dy}) rotate(${(i%2?1:-1)*47*burst} ${x} -45)`}>
          <clipPath id={`t1-piece-${i}`}><path d={`M${x-24}-165h61l49 220h-61Z`}/></clipPath>
          <g clipPath={`url(#t1-piece-${i})`}>{label}</g>
        </g>;
      })}
    </g>
    <g transform={`translate(${gripX+95*(1-step)} ${gripY}) rotate(${65-101*swing})`} opacity={ease(f,3,6)*(1-ease(f,15,25))}>
      <path d="M56 0H-48M-50-53V53" stroke="#ffcf64" strokeWidth="21" strokeLinecap="round"/>
      <path d="M-50-20H-422L-514 0-422 20H-50Z" fill="#55cdff" stroke="#fff" strokeWidth="6"/>
      <path d="M-54 0H-490" stroke="#e6fdff" strokeWidth="5"/>
    </g>
    {[0,1,2].map(i=><Streak key={i} d={`M${1140-i*40} 116Q450 ${274+i*42} ${292+i*53} 781`} color="#61eaff" width={i?5:18} t={ease(f,5+i,10+i)} alpha={1-ease(f,10+i,17+i)}/>)}
    {Array.from({length:25},(_,i)=>{
      const a=i*2.399,r=burst*(198+41*(i%6));
      return <path key={i} d="M-9 4 7-11 24 7-6 14Z" transform={`translate(${656+Math.cos(a)*r} ${427+Math.sin(a)*r*.75}) rotate(${i*23+burst*192})`} fill={i%2?'#fff':'#77edff'} opacity={arc(f,7,18)}/>;
    })}
  </Stage>;
};

export const team1Entrances: Record<string, (props: EntranceRendererProps) => ReactElement> = {
  t1_01_parabola_laser_warp: ParabolaLaserWarp,
  t1_03_zigzag_lightning_drop: ZigzagLightningDrop,
  t1_07_ice_slip_overshoot: IceSlipOvershoot,
  t1_12_dual_orbit_balance: DualOrbitBalance,
  t1_16_kunai_smoke_poof: KunaiSmokePoof,
  t1_19_rose_snow_vortex: RoseSnowVortex,
  t1_24_v_dash_afterimage: VDashAfterimage,
  t1_28_titan_tilt_up: TitanTiltUp,
  t1_31_banner_plant_drop: BannerPlantDrop,
  t1_35_sonic_word_shatter: SonicWordShatter,
};
