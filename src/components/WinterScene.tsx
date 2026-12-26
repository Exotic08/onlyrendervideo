import {cues,seq,noise} from '../timeline';
import {tr,turn,Linear,paint} from './Ink';
import {NightSky} from './NightSky';
import {FirLine,Peaks} from './Skyline';
import {VillageDefs,Cabin,DecoratedSpruce} from './Village';

export const SnowFriend=({f}:{f:number})=>{
  const t=f-cues.clear;
  const sway=Math.sin(t*.11+.7), bob=Math.cos(.168*t);
  const wave=(.61+.39*Math.sin(t*.073))*Math.sin(.329*t);
  const blink=1-.94*(Math.pow(Math.max(0,Math.cos((t-52)*.076)),147));
  return <g>
  <ellipse rx="85" ry="12" fill="#27569a" opacity=".37"/>
  <g transform={tr(0,0,1-.017*bob,1+.032*bob)+turn(2.7*sway)}>
  <g stroke="#64334b" strokeLinecap="round" strokeWidth="6" fill="none">
    <path d="M-25-53Q-47-59-68-86L-85-89M-69-86L-71-101" transform={turn(7*sway,-25,-53)}/>
    <path d="M26-58L72-82 87-101 M72-82L91-83" transform={turn(-11+24*wave,26,-58)}/>
  </g>
  <ellipse cy="-42" rx="56" ry="51" fill={paint('snowPal')}/>
  <path d="M-52-28 Q-39-9-26-17 Q-38-10-52-28" fill="#a9d6fc"/>
  <circle cy="-108" r="43" fill={paint('snowPal')}/>
  <g transform={turn(-10+3.8*Math.sin(.107*t-.34),0,-109)}>
    <path d="M-40-122 Q-37-167 3-168 Q40-170 67-144 Q51-147 39-124Z" fill="#eb3343"/>
    <path d="M-20-124L-16-146Q-13-155-1-161 M3-125 Q4-152 24-160 M25-128Q26-143 35-151"
      stroke="#b61545" strokeWidth="5" fill="none"/>
    <circle cx="65" cy={-143+2.7*Math.cos(t*.168-.92)} r="14" fill={paint('snowPal')}/>
    <rect x="-47" y="-137" width="95" height="21" rx="10" fill={paint('snowPal')}/>
    {[-24,8].map(x=><g key={x} transform={tr(0,-104,1,blink)+tr(0,104)}>
      <circle cx={x} cy="-104" r="4" fill="#182753"/><circle cx={x-1} cy="-105" r="1.4" fill="white"/>
    </g>)}
    <ellipse cx="22" cy="-93" rx="7" ry="4" fill="#ff8598" opacity=".89"/>
    <path d="M-7-101L-38-93-7-91Q0-96-7-101Z" fill="#ff792d"/>
    <path d="M-15-86Q-3-78 6-88" fill="none" strokeWidth="3.5" stroke="#283960" strokeLinecap="round"/>
  </g>
  <path d="M-34-79Q-21-64 31-77" stroke="#de1740" strokeWidth="18" fill="none" strokeLinecap="round"/>
  <path d="M-34-81Q-21-66 30-79" stroke="#ffce49" strokeWidth="3" fill="none" strokeLinecap="round"/>
  <g transform={turn(-7+Math.sin(.16*t-.84)*7+3*sway,23,-76)}>
    <path d="M22-76Q37-58 40-22" stroke="#ea2338" strokeWidth="17" fill="none"/>
    <path d="M28-32l19-3M29-27l19-3" stroke="#ffdd50" strokeWidth="3" fill="none"/>
  </g>
  {[0,1].map(i=><circle key={i} cx="-7" cy={-49+19*i} r="5" fill="#263966"/>)}
  </g>
  <path d="M-69 4 Q-51-16-28-7 Q-9-17 12-6 Q51-16 65 0Z" fill="#e4f7ff"/>
  </g>;
};

const lights=[ [355,873,.79], [531,898,1.00], [1225,858,.56], [1370,867,.68], [1533,851,.82] ];
const Forest=({f}:{f:number})=><>
  <FirLine base={749} bow={64} drift={-(f-145)*.058} color="#3474a6" seed={3} scale={.74}/>
  <FirLine base={787} bow={52} drift={-(f-145)*.081} color="#195489" seed={8} count={85} scale={.85}/>
  <FirLine base={813} bow={54} drift={-(f-145)*.094} color="#103c73" seed={1} count={82} scale={.75}/>
  <path d="M-28 773C384 726 701 959 1265 812 Q1673 730 1958 803V1082H-28Z" fill={paint('bankFar')}/>
  <g transform={tr(-(f-145)*.108,0)}>
    {seq(28).map(i=>{
      const x=40+i*72+noise(i,3)*47;
      return <use key={i} href="#spruce" transform={tr(x,862-Math.cos(x*.004)*29,.16+noise(i,4)*.33)}/>;
    })}
    {lights.map(([x,y,s],i)=><g key={i} transform={tr(x,y,s)}><Cabin f={f} night style={i}/></g>)}
    {[[246,891,.61],[695,908,.66],[765,905,.44],[1104,905,.61],[1171,909,.44],[1656,901,.84],[495,924,.35]].map(([x,y,s],i)=>
      <use key={i} href="#spruce" transform={tr(x,y,s)}/>)}
  </g>
</>;

export const WinterScene=({f}:{f:number})=>{
  const drift=(f-cues.clear)*.142;
  return <g>
    <NightSky f={f}/>
    <VillageDefs night/>
    <defs>
      <Linear id="bankFar" colors={['#7fc7f9','#5b94db','#426bbf']}/>
      <Linear id="bankMid" colors={['#ddf7ff','#8ccaf8','#3a75c9']}/>
      <Linear id="bankFront" colors={['#f3fdff','#acdffa','#7aa9ef']}/>
      <Linear id="snowPal" colors={['#ffffff','#e6f8ff','#9ec9f4','#77a2ea']} x2={.63} y2={.92}/>
    </defs>
    <Peaks f={f} night/>
    <Forest f={f}/>
    <g transform={tr(-drift,0)}>
      <path d="M-77 866 C202 806 469 956 953 895 S1431 832 2060 887 V1091H-77Z" fill={paint('bankMid')}/>
      <path d="M-28 866 C202 806 469 956 953 895 S1431 832 2060 887" stroke="#dcf9ff" strokeWidth="5" fill="none"/>
      <path d="M860 1032 Q1359 916 1245 859 Q1445 867 1332 933 Q1250 1001 1134 1047Z" fill="#e8fbff" opacity=".27"/>
      {seq(32).map(i=><ellipse key={i} cx={2048*noise(i,42)} cy={917+noise(i,44)*106}
        rx={23+noise(i,37)*65} ry={2.1+noise(i,49)*4} fill="#e8fdff" opacity=".32"/>)}
      {[[279,933,.80],[1717,923,.79],[1815,942,.76],[432,993,.53]].map(([x,y,s],i)=>
        <use key={i} href="#spruce" transform={tr(x,y,s)}/>)}
    </g>
    <g transform={tr(-drift*1.4,0)}>
      <path d="M-61 927 Q237 879 558 952 T1204 974 Q1577 909 2085 875V1090H-61Z" fill={paint('bankFront')}/>
      <path d="M-61 927 Q237 879 558 952 T1204 974 Q1577 909 2085 875" fill="none" stroke="#faffff" strokeWidth="6"/>
      <g transform={tr(148,963,.997)}><DecoratedSpruce f={f} seed={7}/></g>
      <g transform={tr(1806,961,1.008)}><DecoratedSpruce f={f} seed={24}/></g>
      <g transform={tr(1542,997,.87)}><SnowFriend f={f}/></g>
      <use href="#spruce" transform={tr(1982,1010,1.05)}/>
      <use href="#spruce" transform={tr(-18,990,1.01)}/>
    </g>
    <g transform={tr(-drift*1.82,0)}>
      <path d="M-15 929 Q395 972 597 1089H-15Z M1357 1089Q1654 967 2018 964V1089Z" fill={paint('bankMid')}/>
      <path d="M-15 929Q395 972 597 1089 M1357 1089Q1654 967 2018 964" fill="none" stroke="#e5f6ff" strokeWidth="7"/>
    </g>
  </g>;
};
