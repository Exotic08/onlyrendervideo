import {tr, turn, starPath, Linear} from '../../components/Ink';
import {Actor, IceCrystalCage} from './Cast';
import {Environment, IcePillar} from './Environments';
import {MovieCamera, seq, ramp, range, pulse, mix, noise, pop, between, mod} from './MovieCamera';
import {SpeedLines, Glow, Flare, Flash, Ring, Shards, Snow, Bolt} from './VfxPrimitives';

const cyan='#77ffff', rose='#ff5984', gold='#ffe989';
const {sin,cos,PI}=Math;
type Shot={f:number};
type Spot={x:number;y:number};
const cuts=[96,210,300,426,507,600,679,767];
const cutFrames=[403,421,723,739];

// Each paired shackle separates at the exact world point reached by the drone or sword.
function shackle(i:number){
  const side=i%2?1:-1;
  const x=side*(i<2?244:126),y=i<2?-94:-348;
  const dx=side*(i<2?507:214),dy=i<2?-525:-403;
  return {x,y,dx,dy,hitX:x+dx*.35,hitY:y+dy*.35};
}
const Prison=({x,y,f,s=1}:Spot&Shot&{s?:number})=>
  <g transform={tr(x,y,s)}>
    {seq(4).map(i=>{
      const {x:ax,y:ay,dx,dy,hitX,hitY}=shackle(i);
      const angle=Math.atan2(dy,dx)*180/PI, length=Math.hypot(dx,dy),cut=f-cutFrames[i];
      if(cut>42)return null;
      return <g key={i}>
        {[0,1].map(part=>{
          const p=ramp(cut,0,42),l=length*(part?.65:.35);
          return <g key={part} opacity={1-p} transform={tr(hitX+p*dx*(part?.55:-.5),hitY+(part?-410:720)*p)+turn(angle+(part?0:180)+p*63*(part?1:-1))}>
            <path d={`M0 0H${l}`} stroke="#1a2262" strokeWidth="29"/>
            {seq(Math.ceil(l/36)).map(k=><rect key={k} x={k*36-7} y={k%2?-7:-16} width="53" height={k%2?14:32}
              rx="12" stroke="url(#facet)" strokeWidth="10" fill="none"/>)}
          </g>;
        })}
        <Shards age={cut} x={hitX} y={hitY} radius={335} count={26} seed={i}/>
        <Flare x={hitX} y={hitY} r={135*pulse(cut,2,9)}/>
      </g>
    })}
    <IceCrystalCage x={0} y={0} f={f} crackProgress={.45*ramp(f,805,830)}/>
  </g>;

function Target({f,x,y,r,color=rose}:Shot&Spot&{r:number;color?:string}){
  return <g transform={tr(x,y,r/100)} stroke={color} fill="none">
    <circle r="99" strokeWidth="5"/><circle r="87" strokeDasharray="37 11 23 18" strokeWidth="8" transform={turn(f*3)}/>
    <circle r="61" strokeDasharray="2 7" strokeWidth="7" transform={turn(-f*1.6)}/>
    {seq(4).map(i=><path key={i} transform={turn(i*90)} d="M0-122V-73M-17-49L0-32 17-49" strokeWidth="6"/>)}
    <circle r="10" fill={color}/>
  </g>;
}

// Orthographic turntable in the palm of Phương Linh.
function BluePrint({f}:Shot){
  const a=.019*f,scale=pop(f-18,17),mark=ramp(f,52,65);
  const towers=[[0,0,355,43],[-156,-147,218,28],[156,-147,218,28],[156,147,218,28],[-156,147,218,28],[0,147,112,36]];
  const iso=(x:number,z:number,h:number)=>[x*cos(a)-z*sin(a),.34*(x*sin(a)+z*cos(a))-h];
  const target=iso(0,0,160);
  return <g transform={tr(1170,673,1,Math.max(.001,scale))} opacity={ramp(f,18,27)}>
    <Glow x={0} y={-128} r={551} kind="skyblue" opacity={.68}/>
    <path d="M-331 4L-229-456H229L331 4Z" fill="url(#skyHolo)"/>
    <g transform="scale(1 .34)" fill="none" stroke={cyan}>
      <circle r="331" strokeWidth="8" fill="#06255e" fillOpacity=".79"/>
      <circle r="347" strokeWidth="12" strokeDasharray="110 17 19 13" transform={turn(f*2)}/>
      <circle r="319" strokeWidth="20" strokeDasharray="3 19" transform={turn(-f)}/>
      <g transform={turn(a*180/PI)}>
        {seq(11).map(i=><path key={i} d={`M-200 ${i*40-200}h400M${i*40-200}-200v400`} strokeWidth="2" opacity=".55"/>)}
        <rect x="-156" y="-147" width="312" height="294" strokeWidth="12"/>
      </g>
    </g>
    {towers.map(([u,v,h,w])=>[...iso(u,v,0),h,w]).sort((a,b)=>a[1]-b[1]).map(([x,y,h,w],i)=>
      <g key={i} transform={tr(x,y,w/40,h/300)} stroke={cyan} strokeWidth="3.5" fill="#157fc4" fillOpacity=".84">
        <path d="M-40 0V-210L0-340 40-210V0L0 17Z"/>
        <path d="M0-340V17L40 0V-210Z" fill="#122c70"/>
        <path d="M-40-210L0-192 40-210M-40-187L0-169 40-187M-40-23L0-6 40-23" fill="none"/>
        <path d="M-20-147v46M20-147v46M-20-85v33M20-85v33" strokeWidth="8"/>
      </g>)}
    <path d={`M-324 ${-411+mod(f*6,420)}h648`} stroke="#ecffff" strokeWidth="4" opacity=".7"/>
    <g opacity={mark}><Target f={f} x={target[0]} y={target[1]} r={215-mark*140}/>
      <path d="M69-191L177-276H334" stroke={rose} strokeWidth={6} fill="none"/>
      <text x="189" y="-293" fontSize="28" fontWeight="900" fill="#ffeaf5">ĐIỂM YẾU LỒNG BĂNG</text>
    </g>
  </g>;
}

function Collapse({f}:Shot){
  return <g>
    {seq(9).map(i=>{
      const age=f-96-4*Math.abs(4-i),p=range(age,0,48);
      return <g key={i} transform={tr(450+i*124+110*p*Math.sin(i*4),824+p*p*595)+turn(130*p*(i%2?1:-1))}>
        <path d="M-83-30L25-52 78-13 41 94 3 171 -54 112Z" stroke="#7bb7ff" strokeWidth="4" fill="url(#pillar)"/>
        <path d="M-83-30L25-52 78-13 12 15Z" fill="url(#court)" stroke="#e4ffff" strokeWidth="3"/>
        {i%3===1&&<Shards x={0} y={-10} age={age} radius={231} count={20}/>}
      </g>
    })}
  </g>;
}
function Survey({f}:Shot){
  const arrival=ramp(f,2,25),aim=ramp(f,43,61);
  return <>
    <Collapse f={f}/>
    <Prison x={1570} y={384} s={.36} f={f}/>
    <path d="M-200 980V392L2070 141V1080Z" fill="#071642" opacity={.55*ramp(f,15,39)}/>
    <Actor n={18} x={458-335*(1-arrival)} y={880+7*sin(f*.13)} s={1.09} f={f} right={39+45*arrival+10*aim} left={25+17*aim}
      pose={f<13?'run':'attack'} angle={9*(1-arrival)-aim*5} gaze={6}/>
    <path d="M697 573L981 345 1111 784Z" fill={cyan} opacity={.12*ramp(f,18,35)}/>
    <Flare x={696} y={560} r={26*arrival+25*pulse(f,26)}/>
    <BluePrint f={f}/>
    <Ring x={1170} y={510} age={f-64} radius={345} color={rose}/>
  </>;
}
function Gravity({f}:Shot){
  const p=ramp(f,112,148), fly=ramp(f,157,220),drift=738*fly;
  const x=569+drift+227*p, y=879-173*p+23*sin(f*.12)-91*fly;
  return <>
    <Collapse f={f}/>
    <Prison x={1635} y={360} f={f} s={.37}/>
    <Glow x={x} y={y-83} r={477} kind="violet"/>
    {f>=130&&[18,34,29,8,11,32,10,17].map((n,i)=>{
      const launch=ramp(f,131+i*2,153+i*2),advance=ramp(f,151+i,211+i);
      const px=65+i*124+780*advance-(1-launch)*625;
      const py=855-launch*(i%2?174:371)+sin(f*.12+i)*15;
      return <g key={n} opacity={launch}>
        <path d={`M${px} ${py}l-467 81 410 -100Z`} fill={cyan} opacity=".33"/>
        <Glow x={px} y={py} r={116} sy={.23}/>
        <Actor n={n} x={px} y={py} s={.27} angle={15+advance*12} f={f} pose="jump" shadow={false}/>
      </g>
    })}
    <g transform={tr(x,y)}>
      <g transform={tr(0,0,.36+.64*p,.12+.19*p)+turn(2*f)} fill="none" stroke={cyan}>
        <circle r="349" strokeWidth="17"/><circle r="299" strokeWidth="29" strokeDasharray="11 25" stroke="#ffdbff"/>
        <path d={starPath(302,.52)} strokeWidth="10"/><circle r="134" fill="#13549c" strokeWidth="4"/>
      </g>
      <Actor n={21} x={0} y={-19} f={f} pose={p>.5?'jump':'guard'} s={.84} angle={17*fly} shadow={false}
        left={13+100*p} right={53+60*p} squash={1-.11*pulse(f,113,13)+.12*pulse(f,126,9)}/>
      {seq(3).map(i=><g key={i} transform={tr(0,-57-i*42)} opacity={p*.72}>
        <ellipse rx={266+16*i} ry={57} stroke={i%2?cyan:'#e5b3ff'} strokeWidth="6" strokeDasharray="195 47" strokeDashoffset={(i%2?1:-1)*f*11} fill="none"/>
      </g>)}
    </g>
    <g transform={tr(1146+194*fly,299-80*fly,pop(f-109))+turn(-9)} opacity={1-ramp(f,157,178)}>
      <Glow x={0} y={0} r={322} kind="violet"/>
      <text textAnchor="middle" fontWeight="900" fontSize="118" fill="#ffffea" stroke="#331768" strokeWidth="14" paintOrder="stroke">F=ma</text>
      {[0,1,2].map(i=><path key={i} d="M-38 24L0-6 38 24" transform={tr(232,50-i*39-mod(f*4,39))} stroke={cyan} strokeWidth={12} fill="none"/>)}
    </g>
    <Ring x={735} y={777} age={f-127} radius={830} sy={.31} duration={43}/>
    <SpeedLines f={f} x={1506} y={376} opacity={.71*fly}/>
  </>;
}
function Scan({f}:Shot){
  const lock=ramp(f,227,280), x=1354+sin(f*.101)*14,y=487+cos(f*.121)*13;
  const scanY=y-280+330*lock,rx=x-175+101*sin(f*.16)*(1-lock);
  return <>
    <Prison f={f} x={x} y={y} s={.79}/>
    <path d={`M571 401L${rx+289} ${scanY-122}V${scanY+122}Z`} fill={cyan} opacity={lock*.25}/>
    <path d={`M571 401L${rx} ${scanY}`} stroke="#71ffff" strokeDasharray="13 9" strokeDashoffset={-f*6} strokeWidth="4" opacity={lock}/>
    <Actor n={17} x={464} y={986} f={f} s={1.41} pose="cast" right={21+44*lock} gaze={6}
      glint={Math.max(pulse(f,228,12),pulse(f,281,7))}/>
    <Flare x={555} y={402} r={86*pulse(f,228,11)}/>
    <g opacity={ramp(f,224,243)}><Target f={f} x={rx} y={scanY} r={225-147*lock} color={f<279?cyan:rose}/>
      <Ring x={x} y={scanY} color={rose} age={f-280} radius={342}/>
    </g>
  </>;
}

function Drone({x,y,f,s}:Shot&Spot&{s:number}){
  return <g transform={tr(x,y,s)+turn(6*sin(f*.24))}>
    <path d="M-57-9L-380 52 -42 21Z" fill="#6aeaff" opacity=".51"/>
    <g transform={tr(47,34)+turn(f*17)}>
      <path d={starPath(41,.61)} fill="url(#facet)" stroke="#baffff" strokeWidth="4"/>
      <circle r="22" fill="#081947" stroke={cyan} strokeWidth={6}/>
    </g>
    {[-1,1].map(k=><g key={k} transform={tr(0,0,k,1)}>
      <path d="M36 10L88-13V-35" stroke="#102355" strokeWidth="18" fill="none"/>
      <path d="M36 7L88-17V-39" stroke="#d2faff" strokeWidth="8" fill="none"/>
      <ellipse cx="87" cy="-41" rx="60" ry="10" fill={cyan} opacity=".46"/>
      <path d={`M87-42h${59*cos(f*1.16)}M87-42h${-59*cos(f*1.16)}`} stroke="white" strokeWidth="6" strokeLinecap="round"/>
      <Glow x={81} y={-3} r={43} sy={1.47}/>
    </g>)}
    <path d="M-63-9L-39-43H42L68-12 50 31H-50Z" stroke="#142148" strokeWidth="7" fill="#ddf9ff"/>
    <rect x={-39} y={-26} width={93} height={46} rx="17" fill="#091649"/>
    <path d="M-17-11l4 16M23 5l6-16" stroke={cyan} strokeWidth="10" strokeLinecap="round"/>
  </g>
}
function Overdrive({f}:Shot){
  const key=f-300, x=1335+16*sin(f*.083),y=500+9*cos(f*.12),s=.62;
  const text='> PROMPT OVERDRIVE!', enter=pop(f-304);
  return <>
    <Prison x={x} y={y} s={s} f={f}/>
    <Glow x={484} y={603} r={557} kind="skyblue"/>
    <Actor n={34} f={f} x={471} y={921} s={1.13} pose="typing"
      expression={key<55?'soft':'determined'} gaze={5*sin(f*.22)} angle={-5*pulse(f,357,11)}/>
    <g transform={tr(459,732,enter)+turn(-3)}>
      <path d="M-287-42H288L345 68H-345Z" fill="#0b3063" stroke={cyan} strokeWidth="5" opacity=".85"/>
      {seq(39).map(i=><rect key={i} x={-259+40*(i%13)} y={-31+Math.floor(i/13)*29} width={32} height={20} rx="4"
        fill={i===mod(Math.floor(key*.69),39)?'#feff96':cyan} opacity={.72+.21*sin(i+f*.43)}/>)}
      <path d="M-345 76H345L311 149H-322Z" fill="#041337" stroke={cyan} strokeWidth="4"/>
      <text x={-294} y={126} fill="#adfff7" fontFamily="monospace" fontSize={47} fontWeight="900">{text.slice(0,Math.max(0,Math.floor((key-9)*.46)))}{key<54?'_':''}</text>
    </g>
    <Ring x={675} y={604} age={key-57} radius={544}/>
    <SpeedLines f={f} x={1300} y={456} opacity={.35*between(f,351,426)}/>
    {seq(5).map(i=>{
      const {hitX,hitY}=shackle(i%2),cut=cutFrames[i%2],lag=i<2?0:12+i*4;
      const start=350+lag,end=cut+lag,t=ramp(f,start,end),depart=ramp(f,end, end+27);
      const dx=mix(677,x+hitX*s-27,t)+depart*525;
      const dy=mix(584,y+hitY*s-19,t)+(i%2?1:-1)*sin(t*PI)*(i===4?359:202)+13*sin(.19*f+i)*(1-t)-depart*241+(i>1?96:0);
      const size=pop(f-start,11)*(.91+.21*sin(PI*t)-.21*t)*(i>1?.68:1);
      return f>start?<g key={i}>
        <Drone x={dx} y={dy} s={size} f={f+i*17}/>
        {i<2&&Math.abs(f-cut)<9&&<Bolt x={dx+27} y={dy+19} x2={x+hitX*s} y2={y+hitY*s} f={f+i} width={5} jitter={59}/>}
      </g>:null;
    })}
  </>;
}

function Raid({f}:Shot){
  const t=range(f,426,507),x=26+1606*t,y=772-238*sin(PI*t)+102*t;
  return <>
    <Prison x={1421} y={461} f={f} s={.53}/>
    <SpeedLines f={f} x={1581} y={465} opacity={.68}/>
    {seq(4).map(i=><Drone key={i} x={x-359+i*225} y={y-336+43*sin(f*.11+i)} f={f+i} s={.44}/>)}
    <g transform={tr(x,y,.57+.39*sin(PI*t))+turn(-18+32*t)}>
      <path d="M-514 74L-1582 188 -343 112ZM-241 120L-1236 304 -199 158Z" fill="#77faff" opacity=".62"/>
      <path d="M-616 34L-29-228 565 39 209 105 0 218 -227 132Z" fill="url(#pillar)" stroke="#dbffff" strokeWidth="10"/>
      <path d="M-590 36L-99-85 490 34 0 135Z" fill="#104087"/>
      <path d="M-499 39L0 93 451 42 0 118Z" fill={gold}/>
      <path d="M-182 102L-52-31 9-56 177 104 0 203Z" fill="url(#facet)" stroke="#c6ffff" strokeWidth="6"/>
      <Flare x={1} y={149} r={74}/>
      <Actor n={8} x={0} y={54} s={.67} f={f} pose="guard" angle={10+10*sin(.14*f)} shadow={false}/>
      <path d="M-186-135Q-64-98 181-131" fill="none" stroke="#2f1c4b" strokeWidth="17"/>
      <path d="M-186-135Q-64-98 181-131" fill="none" stroke={gold} strokeWidth="9"/>
    </g>
    <g transform={tr(855,845,pop(f-436))+turn(-6)} opacity={1-ramp(f,487,505)}>
      <text textAnchor="middle" fontSize="84" fontWeight="900" fill="#fcffaf" stroke="#0e2052" strokeWidth="17" paintOrder="stroke">SKY RAID GO!</text>
    </g>
  </>;
}
function Guard({x,y,f}:Spot&Shot){
  return <g transform={tr(x,y)+turn(6*sin(f*.092))} stroke="#10164e" strokeWidth="7" strokeLinejoin="round">
    <path d="M-49-244L-111-214 -93-144 -60-155 -83 0 0-22 81 0 50-154 80-133 108-225 57-250Z" fill="url(#fort)"/>
    <path d="M-73-294L0-391 70-292 48-224 0-207 -57-223Z" fill="url(#facet)"/>
    <path d="M-53-293L0-315 55-295 27-247 0-237 -34-248Z" fill="#111c48"/>
    <path d="M-34-280l24 8M34-280l-25 8" stroke={rose} strokeWidth="9"/>
    <path d="M-126-365V-48" stroke="#cefaff" strokeWidth="11"/>
    <path d="M-126-448L-149-381 -126-339 -102-381Z" fill="url(#facet)" stroke="#c8faff" strokeWidth="4"/>
  </g>
}
function Ribbon({f}:Shot){
  const wrap=ramp(f,523,574),fall=ramp(f,577,608);
  const d=`M797 ${523+61*sin(f*.123)} Q933 730 1193 647T1641 543 C1948 303 1277 359 1085 472 S1576 716 1733 619 S1225 449 1101 569 S1454 797 1840 665`;
  return <g transform={tr(0,fall*652)}>
    {[1210,1454,1691].map((x,i)=><Guard key={i} f={f+i*14} x={x+61*(1-wrap)*sin(i+f*.12)} y={812-i%2*44}/>)}
    {[64,42,33,5].map((w,i)=><path key={w} d={d} stroke={['#fc648a','#fff4bc','#ffa346','#fff8bb'][i]} opacity={i===0?.47:1} fill="none"
      pathLength="1" strokeDasharray={`${wrap} 2`} strokeLinecap="round" strokeWidth={w}/>)}
    {seq(18).map(i=>{
      const a=i*2.4,dx=1443+328*cos(a+f*.06);
      return <g key={i} transform={tr(dx,566+97*sin(a+f*.06)+i*4)+turn(12*cos(a+f*.06))} opacity={ramp(wrap,i*.05,i*.05+.1)}>
        <path d={starPath(14)} fill="#ffffce"/>
      </g>
    })}
    <path id="raid-script" d="M803 584 Q1100 717 1550 581" fill="none"/>
    <text fontWeight="900" fontSize="27" letterSpacing="4" fill="#661f49" opacity={ramp(wrap,.37,.65)}>
      <textPath href="#raid-script" startOffset={`${4+mod(f*.16,8)}%`}>DẢI LỤA NGÔN TỪ   ✦   11A1</textPath>
    </text>
  </g>
}
function Quill({f}:Shot){
  const sw=sin(f*.125),p=ramp(f,510,531),lift=43*sw;
  return <>
    <Prison x={1286} y={282} s={.38} f={f}/>
    <Ribbon f={f}/>
    <Actor n={29} x={435-352*(1-p)} y={876} f={f} s={1.07} pose="attack" angle={-4+5*sw} left={52-28*sw} right={80-17*sw}/>
    <g transform={tr(662,570+lift)+turn(26+sw*12)}>
      <path d="M-24 101L0-84Q-72-192 19-311Q88-260 92-177L55-148 84-133Q66-76 13-67Z" fill="url(#goldEdge)" stroke="#fff4b0" strokeWidth="7"/>
      <path d="M-21 99L32-214M-3-82l60-48M5-137l-22-47" stroke="#aa5828" strokeWidth="8"/>
      <Flare x={34} y={-235} r={41+20*sw} kind="warm"/>
    </g>
    <Ring x={1420} y={575} age={f-574} radius={611} color={gold}/>
    <Shards x={1420} y={575} age={f-574} radius={515} color={gold} count={36}/>
  </>;
}
function Drift({f}:Shot){
  const t=range(f,600,679),flip=ramp(f,618,655),a=flip*PI*2,h=sin(PI*flip),x=167+t*1450,y=819-211*h;
  return <>
    <Prison x={1439} y={439} s={.55} f={f}/>
    <path d="M-110 864L541 765 1314 793 2180 695V1121H-118Z" fill="url(#court)" stroke="#ebffff" strokeWidth="11"/>
    {seq(6).map(i=>{
      const strength=pop(f-603-i*10,10);
      return strength>0?<IcePillar key={i} x={128+i*264} y={822} h={strength*(307+i%3*85)} w={121} lean={-22}/>:null;
    })}
    <g transform={tr(x,y)+turn(-9-17*sin(a)+11*pulse(f,658))}>
      <path d="M-60-10L-814-124 -619-50 -920 4 -106 18Z" fill="#defcff" opacity=".67"/>
      <g transform={tr(0,0,.27+.73*Math.abs(cos(a)),1)}>
        <Actor n={11} f={f} x={0} y={-18} s={.76} angle={6-15*cos(a)} pose="guard" flip={cos(a)<0}
          expression={t<.25?'surprised':'happy'} squash={1-.16*pulse(f,654)} shadow={false}/>
        <path d="M-265-57Q-247-12-174-15H178Q255-17 278-73Q284 37 172 37H-169Q-248 32-265-57Z" fill="#7038de" stroke="#1a1d62" strokeWidth="7"/>
        <path d="M-206 3L0 23 217 1" stroke={cyan} strokeWidth="10" fill="none"/>
      </g>
    </g>
    <Shards x={1174} y={798} age={f-655} radius={514} color="#fff"/>
    <SpeedLines f={f} opacity={.33} x={1590} y={598}/>
  </>;
}

function Blades({f}:Shot){
  const p=ramp(f,680,725),strike=ramp(f,715,725),second=ramp(f,732,741);
  const x=1065, y=578;
  return <>
    <Prison x={x} y={y} s={.69} f={f}/>
    <g transform={tr(155+1195*p+368*second,853-145*sin(p*PI))+turn(27-31*p)}>
      <Actor n={10} x={0} y={0} f={f} s={.74} pose="jump" left={79} right={79} shadow={false}/>
      {[-1,1].map(k=><g key={k} transform={tr(159*k,-202,k,1)+turn(-35+114*(k===1?strike:second))}>
        <path d="M0 57V-63M-56-43H56" stroke={gold} strokeWidth="17" strokeLinecap="round"/>
        <path d="M-15-53L-23-313 0-388 21-311 15-53Z" fill="url(#facet)" stroke="#c5ffff" strokeWidth="4"/>
        <path d="M0-58V-367" stroke="#fff" strokeWidth="6"/>
      </g>)}
    </g>
    {[-1,1].map((k,i)=>{
      const age=f-cutFrames[2+i],{hitX,hitY}=shackle(2+i);
      // The blade arcs pass the inner links twelve frames apart.
      const d=`M${x+.69*hitX+259*k} ${y+.69*hitY-228}l${-842*k} 771`;
      return <g key={i} opacity={between(age,-5,23,6)}>
        {[74,34,13].map((w,j)=><path key={j} d={d} stroke={j===2?'white':cyan} opacity={[.31,.84,1][j]} strokeWidth={w}
          fill="none" pathLength={1} strokeDasharray={`${ramp(age,-6,4)} 2`}/>)}
      </g>;
    })}
    <SpeedLines x={x} y={y} f={f} opacity={.54*p}/>
  </>;
}

function Breaker({f}:Shot){
  const charge=ramp(f,767,790),thrust=ramp(f,788,805),rebound=ramp(f,813,849),finish=ramp(f,843,900);
  const x=1185+71*pop(f-805,12),y=448+67*rebound+11*sin(f*.096),s=.86;
  const px=322-131*charge+644*thrust-228*rebound,py=856-79*thrust+53*rebound;
  const hitX=x-s*258,hitY=y+s*40;
  const angle=-11*charge+33*thrust-23*rebound,handX=px+189+114*thrust,handY=py-284;
  const wx=mix(handX,hitX,thrust*(1-rebound)),wy=mix(handY,hitY,thrust*(1-rebound));
  return <>
    <Prison x={x} y={y} s={s} f={f}/>
    <Ring x={191} y={824} color="#94ffef" age={f-782} sy={.24} radius={230} duration={32}/>
    <g opacity={between(f,790,827,9)}>
      <Actor n={29} x={157} y={752} f={f} pose="cast" s={.47} angle={6} prop/>
    </g>
    <path d={`M${wx} ${wy-64}L-470 ${wy+39} -320 ${wy+279} ${wx} ${wy+93}Z`} fill="#55ceff" opacity={.37*thrust*(1-rebound)}/>
    <Actor n={32} x={px} y={py} f={f} pose={f<790?'run':'attack'} s={.98} angle={angle} right={30+49*thrust} shadow={false}
      squash={1-.12*pulse(f,789,10)+.12*pulse(f,801,6)} gaze={6}/>
    <g transform={tr(wx,wy,.32+.72*charge+.23*thrust-.62*rebound)+turn(-10)}>
      <Glow x={0} y={0} r={319} kind="skyblue"/>
      <path d="M-151-51L-64-79 -17-105 42-70 84-50 111-7 79 71 16 91 -55 76 -131 88Z" fill="url(#facet)" stroke="#c2ffff" strokeWidth="8"/>
      <path d="M-151-51L-55-22 -17-105M-55-22L-55 76M-55-22L31-2 81-51M31-2L111-7M31-2L16 91" stroke="#defbff" strokeWidth="7" fill="none"/>
      <use href="#crystal" transform={tr(-43,-8,54)+turn(f*2.6)} color="#164495"/>
    </g>
    <SpeedLines x={hitX} y={hitY} f={f} opacity={.69*between(f,778,849,16)}/>
    <Ring x={hitX} y={hitY} age={f-805} radius={875} duration={34}/>
    <Shards x={hitX} y={hitY} age={f-805} radius={821} count={82} duration={50}/>
    <Flare x={hitX} y={hitY} r={122*pulse(f,806,14)+28*finish}/>
    <Flash opacity={.75*pulse(f,805,5)}/>
  </>;
}

export function Act2Team3({f}:Shot){
  const drift=f<210?45-111*ramp(f,0,210):f<426?47*sin(f*.032):f<507?94-2.7*(f-426):f<600?41*sin(.04*f):70-147*range(f,600,899);
  const close=ramp(f,841,899),cross=ramp(f,119,202);
  const push=f<96?.086*range(f,0,96):f<210?.075*(1-cross):f<300?.095*range(f,210,300):f<426?.05*sin(f*.052):
    f<507?.08*sin((f-426)*PI/81):f<600?.1*range(f,507,600):f<679?.045*sin(f*.12):f<767?.058*range(f,679,767):1.14*close;
  return <g>
    <defs>
      <Linear id="skyHolo" colors={[[0,cyan,0],[.75,cyan,.29],[1,cyan,.66]]}/>
    </defs>
    <MovieCamera f={f} zoom={1.024+push} x={960+close*293+drift*.18} y={540+close*29}
      roll={f<300?-1.5*sin(f*.032):f<679?1.6*sin(f*.07):-.9*sin(f*.08)}
      hits={[[65,5],[96,17],[127,10],[281,6],[357,9],[403,8],[421,10],[574,11],[655,13],[723,14],[739,16],[805,24]]}>
      <Environment f={f} place="chasm" drift={drift} storm={.72}/>
      <Snow f={f} wind={-2.8} count={76} opacity={.53}/>
      {f<96?<Survey f={f}/>:f<210?<Gravity f={f}/>:f<300?<Scan f={f}/>:f<426?<Overdrive f={f}/>:f<507?<Raid f={f}/>:
      f<600?<Quill f={f}/>:f<679?<Drift f={f}/>:f<767?<Blades f={f}/>:<Breaker f={f}/>}
    </MovieCamera>
    <Snow f={f+24} wind={-1.61} count={35} opacity={.66} seed={21}/>
    <Flash opacity={.42*Math.max(...cuts.map(i=>pulse(f,i,5)))} color="#acfaff"/>
  </g>;
}


