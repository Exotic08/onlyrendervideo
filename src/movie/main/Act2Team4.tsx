import {tr, turn, starPath, Linear} from '../../components/Ink';
import {Actor} from './Cast';
import {Environment, IcePillar, Gear, Clock} from './Environments';
import {MovieCamera, seq, ramp, range, pulse, mix, noise, pop, between, mod} from './MovieCamera';
import {SpeedLines, Glow, Flare, Flash, Ring, Shards, Snow, Bolt} from './VfxPrimitives';

type Shot={f:number};
const {sin,cos,PI}=Math;
const yellow='#ffdd6d', ivory='#fff8cf', mint='#85ffdb';
const authors=[20,23,25], lines=['Yêu thương','Hy vọng','Đoàn kết'];
const cuts=[192,300,495,600,726,803];

function Gilded({x,y,title,size=55,angle=0,opacity=1}:{x:number;y:number;title:string;size?:number;angle?:number;opacity?:number}){
  return <g transform={tr(x,y)+turn(angle)} textAnchor="middle" fontSize={size} fontWeight="900" opacity={opacity} strokeLinejoin="round" paintOrder="stroke">
    <text y={8} fill="#65254d" stroke="#401745" strokeWidth={16}>{title}</text>
    <text fill="url(#goldEdge)" stroke="#581842" strokeWidth={9}>{title}</text>
    <text fill="#fff2af" stroke="#f5954a" strokeWidth={3}>{title}</text>
  </g>;
}

function Charge({f}:Shot){
  const rise=ramp(f,37,66),brace=pulse(f,53,19),boost=pulse(f,65,11);
  const windup=ramp(f,100,127),strike=ramp(f,134,149),settle=ramp(f,160,192);
  const x=407-544*(1-ramp(f,0,26))+171*rise-98*windup+463*strike-146*settle;
  const y=860-24*rise+4*sin(f*.09)-23*sin(PI*strike);
  const angle=10-10*rise-13*windup+26*strike-14*settle;
  const squash=1-.19*brace+.13*boost-.06*pulse(f,129,12)+.11*pulse(f,144,7);
  const power=rise*(1-.82*settle);
  const dx=1367,dy=512,hand=170+51*strike-49*settle;
  return <>
    <Clock x={950} y={369} frozen={1} r={378}/>
    {[[-14,861,173,700],[1053,798,182,484],[1781,838,181,659]].map(([px,py,w,h],i)=>
      <IcePillar key={i} x={px} y={py} w={w} h={h}/>)}
    <path d="M-500-220H2480V1350H-500Z" fill="#140d37" opacity={.27+power*.19}/>
    <g transform={tr(dx,856)}>
      {f<149?<g>
        <IcePillar x={0} y={0} w={337} h={817}/>
        <path d="M-170-392L-88-347 -37-403 45-370 162-461M-37-402L-44-487 32-530 13-626M43-368L-33-225 67-151"
          fill="none" stroke="#fff" strokeWidth="8" pathLength="1" strokeDasharray={`${ramp(f,129,149)} 2`}/>
        <use href="#crystal" color="#e3ffff" transform={tr(0,-344,96)+turn(sin(f*.13)*6)}/>
      </g>:seq(10).map(i=>{
        const p=range(f,149,192),py=-73-i*73;
        return <g key={i} transform={tr((i%2?1:-1)*((41+i*15)+p*934*noise(i,6)),py+617*p*p-272*p)+turn(p*(i%2?1:-1)*211)}>
          <path d="M-99-11L2-78 107-56 66 37 -46 46Z" fill="url(#pillar)" stroke="#cbffff" strokeWidth="7"/>
          <path d="M-99-11L2-78 107-56 6-21Z" fill="url(#facet)"/>
        </g>
      })}
      <ellipse rx="207" ry="29" fill="#0a1738" opacity=".4"/>
    </g>
    <g transform={tr(x,y)+turn(angle)}>
      <g opacity={power}>
        <Glow x={0} y={-328} kind="warm" r={632}/>
        {seq(21).map(i=>{
          const a=PI*(.08+.84*i/20),h=1+.12*sin(f*.32+i*6.1),u=cos(a)*365,v=-672*sin(a);
          return <path key={i} d={`M${u*.49} -32Q${u*1.5} ${v*.38} ${u*1.14+41*sin(f*.21+i)} ${v*h-112}L${u*.62} ${v*.66} ${u*.46} ${v*.84} 0-80Z`}
            fill={i%3===0?'#ff822e':'#ffe349'} opacity=".49"/>;
        })}
        {seq(29).map(i=>{
          const p=mod(noise(i)+f*.023,1),direction=i%2?1:-1;
          return <use key={i} href="#glint" fill="#fff6b1" transform={tr(direction*(239+noise(i,24)*136+42*sin(p*PI)), -31-p*808,8+noise(i,4)*24)+turn(-8*direction)} opacity={sin(p*PI)}/>;
        })}
        {seq(6).map(i=>{const a=Math.PI*(1+i/5);return <use key={i} href="#glint" fill="#ffd768" transform={tr(310*cos(a),-348+340*sin(a),36+6*sin(f*.14+i))}/>;})}
        <Ring x={0} y={-21} radius={649} age={mod(f-65,28)} sy={.27} color={yellow}/>
      </g>
      <Actor n={15} f={f} x={0} y={0} s={1.06} pose={f<28?'run':'attack'} squash={squash}
        left={16+74*power-48*strike} right={24+58*power-54*windup+47*strike} expression={f<41?'happy':'determined'} gaze={6}/>
      <g transform={tr(hand,-281-107*strike+114*settle)+turn(-4)+tr(0,0,.16+.5*power+.63*strike)} opacity={rise}>
        <path d="M-27-67L-298-32 -289 7 -166 2 -298 49 -28 60Z" fill="#ffce3e" stroke="#fff699" strokeWidth="7" opacity={strike}/>
        <Glow x={0} y={0} r={216} kind="warm"/>
        <path d="M-96-55Q-82-127-37-91Q-24-115 10-98Q62-100 65-63L93-55 91 40Q80 89 18 97L-77 74Z"
          fill="url(#goldEdge)" stroke="#fffa9e" strokeWidth="8"/>
        <path d="M-72-19H37Q76-9 53 32L-8 33Q-12 70-27 79M-38-89L-35-23M10-96L11-24M58-64V-10"
          fill="none" stroke="#be5d20" strokeWidth="7" strokeLinecap="round"/>
        <use href="#glint" transform={tr(38,-73,44)} fill="white"/>
      </g>
    </g>
    <g opacity={power} transform={tr(0,-31*(1-rise))}>
      <Gilded x={1190} y={213} title="HÀO QUANG 6 MÚI" angle={-4} size={54}/>
    </g>
    <SpeedLines f={f} x={dx} y={dy} opacity={power*.55} color="#fff5a4"/>
    <Ring age={f-65} x={x} y={y-300} radius={675} color={yellow}/>
    <Ring age={f-149} x={dx} y={dy} radius={885} color={yellow}/>
    <Flare x={dx} y={dy} r={99*pulse(f,150,10)} kind="warm"/>
    <Shards age={f-147} x={dx} y={dy} radius={822} count={90}/>
    <Shards age={f-151} x={dx} y={dy} radius={475} color={yellow} count={35}/>
    <Flash opacity={.44*pulse(f,65,5)+.41*pulse(f,149,3)} color="#fff8bd"/>
  </>;
}

const gearCluster=[[1061,472,243],[1405,348,135],[1441,666,168]];
function Equation({f}:Shot){
  const draw=ramp(f,225,253), unlock=pop(f-268,13),advance=ramp(f,208,234);
  const center=1154,cy=457,angle=ramp(f,229,269)*PI/2;
  const coords=seq(3).map(i=>[center+241*cos(angle+i*2*PI/3),cy+241*sin(angle+i*2*PI/3)]);
  return <>
    <g opacity=".48">
      {[[1039,757,182,522],[1781,811,181,659],[231,854,219,653]].map(([x,y,w,h],i)=>
        <IcePillar key={i} x={x} y={y} w={w} h={h}/>)}
    </g>
    <Actor n={30} x={433-523*(1-ramp(f,192,217))} y={887} s={1.02} f={f} pose={f<218?'run':'attack'}
      left={31} right={49+38*advance+8*sin(f*.17)} gaze={7} angle={-3*draw}/>
    <g transform={tr(1234,492,advance)+turn(-4+4*draw)}>
      <path d="M-457-309L-408-358H393L449-300V272L388 334H-404L-457 276Z" fill="#081943" fillOpacity=".83" stroke={mint} strokeWidth="5"/>
      {seq(14).map(i=><path key={i} d={`M-449 ${i*42-282}H442M${i*59-390}-344V322`} stroke={mint} opacity=".18" strokeWidth="2"/>)}
    </g>
    <Glow x={1170} y={510} r={442} kind="mint" opacity={draw*.54}/>
    {gearCluster.map(([x,y,r],i)=>
      <Gear key={i} x={x} y={y} r={r} angle={i*49+(i?-1:1)*unlock*87*231/r} color={f>=278?yellow:'url(#facet)'}/>)}
    <g opacity={advance}>
      <path d={coords.map(([x,y],i)=>`${i?'L':'M'}${x} ${y}`).join(' ')+'Z'} fill="#56ffef" fillOpacity={.21} stroke={ivory} strokeWidth="7" pathLength="1" strokeDasharray={`${draw} 2`}/>
      {coords.map(([x,y],i)=><g key={i}><Flare x={x} y={y} r={18+10*draw}/><circle cx={x} cy={y} r="15" stroke="#a4fffa" strokeWidth="4" fill="none"/></g>)}
      <text x={1195} y={221} fontSize="52" fontWeight="900" stroke="#071242" strokeWidth={10} paintOrder="stroke" fill={mint}>ω = 2π/T</text>
      <text x={847} y={765} fontSize="44" fontWeight="900" stroke="#071242" strokeWidth={10} paintOrder="stroke" fill={ivory}>∫ sin(ωt) dt</text>
    </g>
    <g opacity={between(f,223,287)}>
      <path d={`M655 593L${844+draw*759} 176V805Z`} fill={mint} opacity=".17"/>
      <path d={`M${844+draw*759} 176V805`} stroke={mint} strokeWidth="8"/>
      <Flare x={662} y={583} r={42}/>
    </g>
    {gearCluster.map(([x,y,r],i)=><g key={i}>
      <Ring x={x} y={y} age={f-270-i*4} radius={r*1.7} color={mint}/>
      <Shards x={x} y={y} age={f-270-i*4} radius={r*1.38} count={21}/>
    </g>)}
  </>;
}
function Scroll({i,f,s=1}:{i:number;f:number;s?:number}){
  const open=pop(f-[318,345,370][i],16),x=151*open+11;
  return <g transform={tr(0,0,s)+turn(4*sin(f*.12+i))}>
    <Glow x={0} y={0} r={334} kind="warm" sy={.56} opacity={.64*open}/>
    <g transform={tr(0,0,open,1)}>
      <path d="M-161-53Q0-33 161-53V56Q0 76-161 56Z" fill="#ffefbf" stroke="#b35529" strokeWidth="5"/>
      <path d="M-154-39Q0-19 154-39M-154 43Q0 63 154 43" stroke="#cf802c" strokeWidth="3" fill="none"/>
      <text fontWeight="900" fontSize="37" textAnchor="middle" fill="#803951" y={22}>{lines[i]}</text>
    </g>
    {[-1,1].map(k=><g key={k} transform={tr(k*x,0)}>
      <path d="M0-79V76" stroke="#532547" strokeWidth="23" strokeLinecap="round"/>
      <path d="M0-68V66" stroke="url(#goldEdge)" strokeWidth="30"/>
      <path d="M-7-62V62" stroke="#fff6ad" strokeWidth="6"/>
      <Flare x={0} y={-67} r={18+14*pulse(f,451,12)} kind="warm"/>
    </g>)}
  </g>
}
function Trio({f}:Shot){
  const start=[300,329,354],bright=ramp(f,393,446);
  return <>
    <Clock x={969} y={477} frozen={1} r={438}/>
    {authors.map((n,i)=>{
      const age=f-start[i],intro=ramp(age,0,15),set=pop(age,18);
      const x=320+i*640,dir=i===1?-1:1;
      const y=489+dir*789*(1-set)+sin(f*.11+i)*8;
      const path=`M${x-221}-80H${x+446}L${x+188} 1150H${x-488}Z`;
      const accent=['#ffa2c6','#ffc85c','#d8a8ff'][i];
      const glint=Math.max(pulse(age,21,9),pulse(f,447+i*3,13));
      const who=['#9b265e','#983831','#652899'][i];
      return age<0?null:<g key={n} opacity={intro}>
        <defs><clipPath id={`clockSplit${i}`}><path d={path}/></clipPath></defs>
        <g clipPath={`url(#clockSplit${i})`}>
          <path d={path} fill={who} opacity=".86"/>
          <Gear x={x+63} y={y-39} r={396} color={accent} angle={dir*f*.71}/>
          <Glow x={x} y={y} r={461} kind="warm" opacity={.42+.31*bright}/>
          {seq(27).map(k=>{
            const px=x-466+mod(noise(k)*934+41*f,934),py=noise(k,2)*1004;
            return <path key={k} d={`M${px} ${py}l-216 23 -63 21Z`} fill={ivory} opacity=".36"/>;
          })}
          <g transform={tr(x,y)+turn(dir*(2*sin(f*.073+i)-2))}>
            <Actor n={n} x={0} y={432} s={1.17+.07*bright} pose="guard" f={f} glint={glint}
              left={37+29*bright} right={40+28*bright} shadow={false}
              gaze={4*(1-i)} expression={f<454?'soft':'determined'}/>
            <g transform={tr(0,194-51*bright)}>
              <Scroll f={f} i={i} s={1.16}/>
            </g>
            {n!==23&&<Flare x={100} y={-94} r={36*glint}/>}
          </g>
          {seq(17).map(k=>{
            const p=mod(f*.019+noise(k),1);
            return <path key={k} d={starPath(8+noise(k)*14)} transform={tr(x+(k%2?1:-1)*(240+noise(k,26)*77),955-p*954)+turn(f*2.5+k)} fill={yellow} opacity={sin(PI*p)}/>;
          })}
        </g>
        <path d={path} fill="none" stroke={ivory} strokeWidth="13"/>
        <path d={path} fill="none" stroke="#dd8f44" strokeWidth="5"/>
      </g>
    })}
    <g opacity={ramp(f,375,398)} transform={tr(0,-58*(1-bright))}>
      <path d="M453 739L1467 716 1361 872 514 892 556 828 369 836Z" fill="#301640" stroke={yellow} strokeWidth="7"/>
      <Gilded x={924} y={828} title="TAM LIÊN NGÔN TỪ" angle={-2} size={70}/>
    </g>
    <Flash opacity={.53*pulse(f,490,6)} color={ivory}/>
  </>;
}

function Spell({f}:Shot){
  const t=ramp(f,499,555),heat=ramp(f,535,580);
  return <>
    <Glow x={960} y={391} r={677} kind="warm" opacity={heat}/>
    <Clock x={960} y={397} r={311} frozen={1-heat}/>
    {[-1,0,1].map((k,i)=>{
      const p=ramp(f,546+i*6,582);
      return <g key={k} opacity={1-p}>
        <IcePillar x={960+k*626} y={k?829:651} w={k?179:164} h={(k?637:192)*(1-.88*p)}/>
      </g>
    })}
    {authors.map((n,i)=>{
      const x=449+i*510,y=861+13*sin(f*.17+i);
      const angle=(i-1)*-.47,dx=x+112*cos(angle),dy=y-153;
      const p=ramp(f,500+i*6,555+i*6);
      const d=`M${dx} ${dy}Q${x+143} ${472+sin(f*.14+i)*71} ${x-67} 482C${x-151} ${89+i*58} ${827+i*153} 612 960 397`;
      return <g key={n}>
        <g opacity={1-ramp(f,557+i*6,595)}>
          {[47,19,6].map((w,j)=><path key={w} d={d} pathLength="1" strokeDasharray={`${p} 2`} stroke={j===2?'#fff':yellow}
            strokeWidth={w} opacity={[.24,.71,1][j]} fill="none" strokeLinecap="round"/>)}
        </g>
        <Actor n={n} x={x} y={y} s={.53} f={f} pose="cast" shadow={false} glint={pulse(f,533+i*6,9)} angle={(1-i)*8} right={45+72*p}/>
        <g transform={tr(x,y-90)}>
          <Scroll f={f} i={i} s={.67}/>
        </g>
      </g>
    })}
    <g opacity={t*(1-ramp(f,574,597))}>
      <path id="clockIncantation" d="M476 391A484 323 0 0 1 1444 391" fill="none"/>
      <path d="M960 68A484 323 0 1 1 959 68" fill="none" stroke={yellow} strokeWidth="56" opacity=".49"/>
      <text fill={ivory} stroke="#782934" strokeWidth="6" paintOrder="stroke" fontSize="40" fontWeight="900" letterSpacing="4">
        <textPath href="#clockIncantation" startOffset={`${mod((f-494)*.55,28)}%`}>YÊU THƯƠNG  •  HY VỌNG  •  11A1</textPath>
      </text>
      <Flare x={960} y={395} r={31+86*pulse(f,560,13)} kind="warm"/>
    </g>
    <SpeedLines f={f} x={960} y={398} color={ivory} opacity={.38*t}/>
    {[-1,0,1].map((k,i)=><Shards key={k} x={960+399*k} y={416} age={f-554-i*6} radius={583} count={36}/>)}
    <Ring x={960} y={397} age={f-560} color={ivory} radius={948} duration={39}/>
    <Flash opacity={.61*pulse(f,560,5)} color={ivory}/>
  </>;
}

function Wrench({rotation,length}:{rotation:number;length:number}){
  return <g transform={turn(rotation)} strokeLinejoin="round">
    <path d={`M-33 58L-26 ${length-43}Q0 ${length+21} 26 ${length-43}L35 58Q109 10 59-64L23-9 -17-14 -35-44 -4-92Q-122-78-82 21Z`}
      fill="url(#goldEdge)" stroke="#492446" strokeWidth="9"/>
    <path d={`M0 77V${length-26}`} stroke="#80513d" strokeWidth="18" strokeLinecap="round"/>
    <path d={`M-16 66V${length-46}`} stroke="#fffce6" strokeWidth="6" strokeLinecap="round"/>
    <circle cy={length-34} r="10" fill="#27162e" stroke="#ffeaaf" strokeWidth="5"/>
  </g>
}
function Mechanics({f}:Shot){
  const t=ramp(f,600,627),latch=ramp(f,650,669),torque=ramp(f,669,695),catchBack=pop(f-694,14);
  const spin=torque*52+catchBack*27,angle=74+torque*30+catchBack*5;
  return <>
    <Clock x={960} y={290} r={343}/>
    <path d="M-320-300H2380V1310H-320Z" fill="#060a31" opacity={.51}/>
    <Gear x={960} y={538} r={347} angle={spin} color={f>=695?'url(#goldEdge)':'#bf7e3f'}/>
    <Glow x={960} y={538} kind="warm" r={426} opacity={torque*.62}/>
    <circle cx={960} cy={538} r="213" fill="#37224a" stroke="url(#goldEdge)" strokeWidth="12"/>
    <circle cx={960} cy={538} r="185" fill="none" stroke={mint} strokeWidth="7" strokeDasharray="27 15" strokeDashoffset={spin*3}/>
    <g transform={tr(960,538)+turn(spin)}>
      <path d="M-71 0L-35-61H35L71 0 35 61H-35Z" stroke="#ffec97" strokeWidth="8" fill="#ba6339"/>
      <circle r="35" stroke="#6f2d43" strokeWidth="3" fill="#ffe486"/>
      <path d="M-27 0H27" stroke="#a8512f" strokeWidth="10"/>
    </g>
    {[-1,1].map((k,i)=>{
      const glint=pulse(f,627+i*3,11);
      // Opposed grips share one angular displacement about the shaft.
      const rot=angle+180*i,rx=960-442*sin(rot*PI/180),ry=538+442*cos(rot*PI/180);
      const ax=rx+175*k+k*570*(1-t),ay=ry+213;
      return <g key={k}>
        <Catwalk x={ax} y={ay}/>
        <Actor n={i?13:9} x={ax} y={ay} s={.79} angle={-k*6*sin(PI*torque)} f={f} pose={f<620?'run':'attack'} left={19+91*glint}
          right={77} glint={glint} flip={k>0} shadow={false}/>
        <g transform={tr(960+k*93*(1-latch),538+k*124*(1-latch))} opacity={ramp(f,635,650)}>
          <Wrench rotation={rot} length={501}/>
        </g>
        <Flare x={ax-k*67} y={ay-335} r={61*glint}/>
        <Ring x={rx} y={ry} age={f-695} radius={300} color={mint}/>
      </g>;
    })}
    <Ring x={960} y={538} age={f-669} radius={513} color={yellow}/>
    <Shards x={960} y={538} age={f-695} radius={444} color={yellow} count={37}/>
    <Flare x={960} y={538} r={75*pulse(f,695,14)} kind="warm"/>
  </>;
}
function Catwalk({x,y,w=390}:{x:number;y:number;w?:number}){
 return <g transform={tr(x,y)}><path d={`M${-w/2} 0h${w}v30h${-w}Z`} fill="#76576b" stroke="#222247" strokeWidth="6"/>
 <path d={`M${-w/2} 0h${w}M${-w/2+28} 30l74 92m${w-145} -92l-74 92`} stroke="#dcb682" fill="none" strokeWidth="8"/>
 </g>;
}
function Lever({f}:Shot){
  const lift=ramp(f,730,752),pull=pop(f-751,13),settle=ramp(f,778,803);
  const angle=24-82*pull,px=1178,py=592;
  const x=px+353*sin(angle*PI/180),y=py-353*cos(angle*PI/180);
  const grab=ramp(f,739,751), s=.84;
  return <>
    <Clock x={824} y={316} r={314}/>
    <path d="M-320-300H2380V1310H-320Z" fill="#060a31" opacity={.44}/>
    <Gear x={px} y={py} r={285} angle={pull*63}/>
    <path d="M1020 874L1078 557Q1178 484 1278 557L1336 874Z" fill="#431e44" stroke="url(#goldEdge)" strokeWidth="14"/>
    <path d="M834 361Q1050 93 1391 238" stroke="#1e183a" strokeWidth="45" fill="none"/>
    <path d="M834 361Q1050 93 1391 238" stroke={pull>.5?mint:yellow} strokeWidth="26" strokeDasharray="8 9" fill="none"/>
    <g transform={tr(px,py)+turn(angle)}>
      <path d="M0 0V-345" stroke="#2a1b46" strokeWidth="67" strokeLinecap="round"/>
      <path d="M0 0V-345" stroke="url(#goldEdge)" strokeWidth="48"/>
      <circle cy={-353} r={57} fill="#de2144" stroke="#ffdb6a" strokeWidth="8"/>
      <ellipse cx="-16" cy="-370" rx="22" ry="13" fill="#ffaf92" transform="rotate(-22 -16 -370)"/>
      <circle r="79" fill="url(#goldEdge)" stroke="#3e2245" strokeWidth="12"/>
      <circle r="42" fill="#392249" stroke={mint} strokeWidth="7"/>
    </g>
    <Catwalk x={mix(244+720*lift,x-155,grab)-249*settle} y={mix(865-181*lift,y+333,grab)+135*settle} w={480}/>
    <Actor n={36} f={f} s={s} x={mix(244+720*lift,x-155,grab)-249*settle} y={mix(865-181*lift,y+333,grab)+135*settle}
      pose={lift>.53?'jump':'run'} right={122} left={61+24*sin(f*.23)} shadow={false} angle={mix(12,1,grab)-17*settle}/>
    <Ring x={px} y={py} age={f-760} color={mint} radius={628}/>
    <Shards x={px} y={py} age={f-760} color={yellow} radius={389} count={25}/>
    {f>761&&f<789&&<Bolt f={f} x={px} y={py} x2={1813} y2={286} color={mint}/>}
  </>;
}
function Bell({f}:Shot){
  const lift=ramp(f,809,841),light=pop(f-852,11),tick=ramp(f,868,876),zoom=ramp(f,862,899);
  const p=range(f,837,899),swing=40*sin(PI*4*p-.4)*Math.exp(-p*1.41)*ramp(f,837,848);
  const x=624-553*(1-ramp(f,803,822)),y=848-84*lift-15*sin(.16*f);
  return <>
    <Glow x={1285} y={425} r={663} kind="warm" opacity={light}/>
    <Clock x={1285} y={425} r={349} second={310+9*tick+3*sin(.95*f)*light}/>
    <Gear x={1800} y={783} angle={-70*light} r={262}/>
    <g opacity={1-zoom}>
      <Catwalk x={x} y={y} w={490}/>
      <Actor n={27} x={x} y={y} s={.99} f={f} right={46+48*lift} left={52+24*light} pose={f<821?'run':'cast'}
        expression={f<852?'determined':'happy'} angle={-7*lift} shadow={false}/>
      <g transform={tr(x+172,y-177-127*lift)+turn(swing)}>
        <Glow x={0} y={91} r={247+122*light} kind="warm"/>
        <path d="M0-53V66" stroke="#602144" strokeWidth="34" strokeLinecap="round"/>
        <path d="M0-53V66" stroke="#ffbc35" strokeWidth="22" strokeLinecap="round"/>
        <g transform={turn(-swing*1.3,0,83)}>
          <path d="M0 95V197" stroke="#da713d" strokeWidth="14"/>
          <circle cy="199" r="29" fill="#f7982f" stroke="#fff09b" strokeWidth="7"/>
        </g>
        <path d="M-133 175Q-91 155-84 93C-70-2 70-2 84 93Q91 155 133 175L144 199Q0 175-144 199Z" fill="url(#goldEdge)" stroke="#fffbd2" strokeWidth="7"/>
        <path d="M-106 151Q0 126 106 151" stroke="#b65738" strokeWidth="13" fill="none"/>
        <path d={starPath(38)} fill="#fffcaa" transform={tr(0,89)}/>
        <Flare x={-74} y={65} r={32+34*light} kind="warm"/>
      </g>
      {[852,863,874].map(at=><Ring key={at} x={x+179} y={y-181} age={f-at} color={yellow} radius={879} duration={34}/>)}
      <Shards x={x+176} y={y-185} age={f-852} color={yellow} count={55} radius={671}/>
    </g>
    <Flare x={1285} y={425} r={83*pulse(f,870,14)} kind="warm"/>
    <Ring x={1285} y={425} age={f-870} radius={611} color={yellow}/>
    <Flash opacity={.52*pulse(f,852,6)+.61*ramp(f,893,900)} color="#fff7c4"/>
  </>;
}

export function Act2Team4({f}:Shot){
  const push=ramp(f,0,61),punch=ramp(f,124,149),rack=ramp(f,863,899);
  const dolly=f<192?.07*push+.034*punch:f<300?.084*range(f,192,300):f<495?0:f<600?.08*ramp(f,512,566):f<726?.067*ramp(f,625,695):f<803?.06*sin(PI*range(f,726,803)):rack*1.25;
  const center=f<192?923+punch*66:f<300?934:f<726?960:f<803?942+130*sin(PI*range(f,726,803)):960+325*rack;
  const shift=f<192?45-103*punch:f<600?44*sin(f*.026):66*cos(f*.04);
  return <g>
    <defs>
      <Linear id="clockGrade" colors={[[0,'#100c34',.52],[.29,'#461d53',0],[.72,'#36183c',0],[1,'#061342',.51]]}/>
    </defs>
    <MovieCamera f={f} x={center} y={540-rack*115} zoom={1.014+dolly}
      roll={f<192?-1.7+2.8*punch:f<300?-1.6*sin(f*.047):f<495?0:1.13*sin(f*.044)}
      hits={[[65,14],[149,24],[278,10],[318,5],[345,5],[370,5],[450,9],[560,18],[669,9],[695,12],[760,14],[852,9],[870,7]]}>
      <Environment place="tower" f={f} drift={shift} gear={ramp(f,695,899)*273} clock={false}/>
      <Snow f={f} count={71} wind={.57} fall={-.58} opacity={.55} color={ivory}/>
      {f<192?<Charge f={f}/>:f<300?<Equation f={f}/>:f<495?<Trio f={f}/>:f<600?<Spell f={f}/>:f<726?<Mechanics f={f}/>:f<803?<Lever f={f}/>:<Bell f={f}/>}
    </MovieCamera>
    <path d="M0 0H1920V1080H0Z" fill="url(#clockGrade)"/>
    <Snow f={f} count={44} wind={.71} fall={-.86} seed={34} color={yellow} opacity={.67}/>
    <Flash opacity={.44*Math.max(...cuts.map(t=>pulse(f,t,5)))} color={ivory}/>
  </g>
}



