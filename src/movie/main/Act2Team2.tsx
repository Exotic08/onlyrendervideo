import {tr,turn,starPath,Linear} from '../../components/Ink';
import {students} from '../data';
import {Actor,FrostKing} from './Cast';
import {MovieCamera,between,mod,seq,range,ramp,pop,noise,pulse} from './MovieCamera';
import {Environment} from './Environments';
import {Glow,Flare,Flash,Ring,Shards,Bolt,SpeedLines,Snow} from './VfxPrimitives';

type Frame={f:number};
const ice='url(#facet)',gold='url(#goldEdge)';
const arc=(f:number,a:number,b:number)=>Math.sin(Math.PI*range(f,a,b));
const hex=(r:number,x=0,y=0)=>seq(6).map(i=>`${i?'L':'M'}${x+r*Math.cos(Math.PI*i/3)} ${y+r*Math.sin(Math.PI*i/3)}`).join(' ')+'Z';
const Strike=({x,y,angle=-14,s=1}:{x:number;y:number;angle?:number;s?:number})=>
 <g transform={tr(x,y,s)+turn(angle)}>
 <path d="M-11-81L-40-363 -29-199 0-525 8-213 46-398 16-92Z" fill="url(#t2trail)" opacity=".83"/>
 <path d="M0 0L-37-129 -3-190 36-127Z" fill={ice} stroke="#dfffff" strokeWidth="4"/>
 <path d="M0 0L-3-190 36-127Z" fill="#1555ac" opacity=".77"/>
 <path d="M-36-129L0-114 36-127M0-114V0" stroke="#abefff" strokeWidth={4} fill="none"/>
 </g>;
const Crash=({x,y,age,color='#a6faff'}:{x:number;y:number;age:number;color?:string})=>age<0||age>43?null:<g>
 <Shards x={x} y={y} age={age} radius={367} count={26} duration={32}/>
 <Ring x={x} y={y} age={age} radius={325} color={color} duration={21}/>
 <Flare x={x} y={y} r={101*pulse(age,2,8)} kind={color==='#a6faff'?'ice':'warm'}/>
 </g>;
function Snowball({f}:Frame){
 const up=ramp(f,47,87),windup=arc(f,78,107),flight=range(f,105,158),bump=ramp(f,147,158);
 const x=530+54*up-76*windup+920*flight;
 const y=805-258*up-110*windup-260*Math.sin(flight*2.97)-85*flight;
 const r=(61+79*ramp(f,20,67))*(1-.36*flight);
 if(f>=158)return null;
 return <g transform={tr(x,y,r/100)+turn(f*5)}>
 <Glow x={0} y={0} r={184}/>
 <circle r="97" fill="url(#snowPal)" stroke="#f5ffff" strokeWidth="6"/>
 <path d="M-89-10Q-75-99 5-92L52-79Q-50-76-89-10" fill="white"/>
 {seq(13).map(i=>{
 const a=i*2.4,t=82*Math.sqrt(noise(i,8));return <circle key={i} cx={t*Math.cos(a)} cy={t*Math.sin(a)} r={2+noise(i)*6} fill={i%2?'#71aaef':'#fff'} opacity=".72"/>
 })}
 <use href="#crystal" transform={tr(0,0,41+17*bump)} color="#5893d0"/>
 </g>
}
function Party({f}:Frame){
 const age=f-140;
 return <g>
 <g transform={tr(994,635)+turn(-32+9*arc(f,137,152))}>
 <path d="M-31-11L145-69V68L-31 12Z" fill="#ff3d52" stroke="#5c243d" strokeWidth="9" strokeLinejoin="round"/>
 <path d="M4-26L30 31M69-45L106 53" stroke="#ffda45" strokeWidth="23"/>
 <ellipse cx={144} rx={21} ry={69} fill="#6d2953" stroke="#ffdb54" strokeWidth={8}/>
 </g>
 {age>=0&&<g>
 <Ring x={1115} y={559} age={age} radius={295} color="#ffe86c"/>
 <Flare x={1115} y={558} r={83*pulse(f,142,7)} kind="warm"/>
 {seq(86).map(i=>{
 const t=range(age-(i%4),0,44),x=1112+(.45+noise(i,2))*768*(1-(1-t)**2),y=562-(132+noise(i,6)*478)*Math.sin(t*2.95)+(noise(i,8)-.42)*520*t*t;
 return t>0&&t<1?<path key={i} d={i%5?'M-5-13H5V13H-5Z':starPath(15)} fill={['#ff2f71','#fcfe54','#52ffce','#ffab31','#d36cff'][i%5]}
 transform={tr(x,y,.62+noise(i)*.9)+turn(19*i+11*age)} opacity={1-ramp(t,.76,1)}/>:null;
 })}</g>}
 </g>
}
function Chaos({f}:Frame){
 const a=ramp(f,0,37),b=ramp(f,61,108),step=ramp(f,106,123),windup=arc(f,76,106),hit=arc(f,157,178);
 const bx=344-563*(1-a)+74*step,by=854-76*arc(f,0,37)-112*arc(f,89,123);
 const dx=825-15*Math.sin(.13*f),dy=871-99*arc(f,79,118);
 return <g>
 <FrostKing f={f} x={1517+85*hit} y={761-59*hit} s={.64} angle={14*hit} flip strike={ramp(f,166,181)}/>
 {f>157&&<g opacity={1-ramp(f,163,176)}>
 <Shards x={1521} y={421} age={f-158} count={101} color="white" radius={504}/>
 {seq(17).map(i=><circle key={i} cx={1555+92*Math.cos(i*2.4)*noise(i)} cy={411+67*Math.sin(i*2.4)+Math.max(0,f-163)*2} r={18+noise(i,16)*28} fill="url(#snowPal)"/>)}
 </g>}
 <g transform={tr(1699,280,pop(f-169))} fill="none" stroke="#bd1a40" strokeWidth={12}>
 {seq(4).map(i=><path key={i} transform={turn(i*90)} d="M-11-51Q-11-10-51-10" strokeLinecap="round"/>)}
 </g>
 <Actor n={4} x={bx} y={by} f={f} s={.94} pose={f<32?'run':f<75?'guard':'attack'} expression="happy"
 right={f<37?undefined:23+49*ramp(f,45,88)+37*step} squash={1-.1*windup+.06*arc(f,100,118)} angle={-5*windup+4*step}/>
 <g opacity={b}>
 <Actor n={14} x={dx} y={dy} f={f} s={.86*b} pose={f<112?'jump':'attack'} expression="happy" right={74} left={87+28*Math.cos(f*.18)} angle={-5*pulse(f,140,9)}/>
 <Party f={f}/>
 </g>
 {f>104&&<g opacity={1-ramp(f,152,165)}>
 {seq(4).map(i=><path key={i} d={`M646 ${523+i*18}Q976 ${68+i*15} 1470 ${363+i*23}`}
 stroke="#efffff" strokeWidth={i===0?7:3} fill="none" pathLength={1} strokeDasharray="1 2" strokeDashoffset={1-range(f,105,158)}/>)}
 </g>}
 <Snowball f={f}/>
 <g transform={tr(908,178,pop(f-109,13)*.92*(1-ramp(f,163,178)))+turn(-3)+' skewX(-9)'} fontSize={62} textAnchor="middle" fontWeight={900}>
 <text y={6} stroke="#57214b" strokeWidth={21} fill="#57214b">SONG SÁT QUẬY PHÁ</text>
 <text fill="#fff188" stroke="#b72c43" strokeWidth={6} paintOrder="stroke">SONG SÁT QUẬY PHÁ</text>
 </g>
 <Ring x={1519} y={418} age={f-158} radius={486}/>
 <Ring x={1519} y={418} age={f-177} radius={556} color="#be77ff"/>
 </g>
}
const dodgeHits=[216,249,280];
function Dance({f}:Frame){
 const turns=dodgeHits.map(t=>ramp(f,t-19,t+1)),jumps=dodgeHits.map(t=>arc(f,t-15,t+11));
 const x=501+461*turns[0]+420*turns[1]-473*turns[2];
 const twist=14*jumps[0]-16*jumps[1]-23*jumps[2],hop=189*jumps[0]+125*jumps[1]+207*jumps[2];
 return <g>
 <FrostKing x={1634} y={601} f={f} s={.43} flip strike={.8}/>
 {dodgeHits.map((hit,i)=>{
 const tx=[521,948,1389][i],angle=[16,9,-8][i],y=849-(hit-f)*45;
 return <g key={i}>
 {f<hit&&f>hit-30&&<g transform={tr(tx,849)} opacity={ramp(f,hit-27,hit-16)}>
 <ellipse rx={101} ry={21} stroke="#fa4f67" fill="#ff214e" fillOpacity=".35" strokeWidth={5}/>
 <ellipse rx={66} ry={12} stroke="#ffe7e1" fill="none" strokeWidth={4}/>
 </g>}
 {f<hit+12&&<Strike x={tx+Math.tan(angle*Math.PI/180)*Math.max(0,849-y)} y={Math.min(y,856)} angle={angle} s={1.42*(1-ramp(f,hit+3,hit+12))}/>}
 <Crash x={tx} y={843} age={f-hit}/>
 </g>
 })}
 <ellipse cx={x} cy={853} rx={167-hop*.38} ry={24} fill="#2b478c" opacity=".44"/>
 <Actor n={6} x={x} y={853-hop} f={f} s={.86} pose={hop>18?'jump':'cheer'} angle={twist+4*Math.sin(.28*f)} expression="happy"
 left={82+31*Math.sin(.3*f)} right={87+29*Math.cos(.3*f)} shadow={false}/>
 {dodgeHits.map((hit,i)=><g key={i} opacity={between(f,hit-24,hit+9,6)}>
 <path d={['M232 672Q442 142 801 322','M873 692Q956 190 1252 286','M1555 536Q1377 177 1124 310'][i]}
 fill="none" stroke="#ffeb79" strokeWidth={9} strokeLinecap="round" strokeDasharray="36 13" strokeDashoffset={-14*f}/>
 <path d={starPath(35)} fill="#fff6a1" transform={tr([335,942,1455][i],[416,358,305][i])+turn(f*5)}/>
 </g>)}
 </g>
}
// The shield is a six-sided vault. Its apex, impact sites and the cracks
// stay in the same coordinate system, even during the lens close-up.
function Shield({f}:Frame){
 const lift=pop(f-359,15),boost=ramp(f,544,558),crack=ramp(f,462,481)*(1-boost),pulseR=4*Math.sin(.17*f);
 const dome='M92 840L366 270 960 135 1554 270 1828 840 960 904Z';
 const color=boost>.4?'#ffc431':'#5cfaff';
 return <g transform={tr(960,841,lift)+tr(-960,-841)}>
 <path d={dome} fill="url(#t2shield)" stroke={color} strokeWidth={38+31*boost} strokeOpacity=".33"/>
 <path d={dome} fill="url(#t2buff)" opacity={boost}/>
 <g clipPath="url(#t2vault)" opacity={.54+.14*Math.sin(.14*f)}>
 {seq(9).map(j=><path key={j} d={seq(14).map(i=>hex(82,80+j%2*123+i*246,119+j*71)).join(' ')} fill="none" stroke={color} strokeWidth={2.8}/>)}
 <path d={`M${mod(13*f,2410)-509} 50l288 0 -563 942h-292Z`} fill="#fff" opacity=".16"/>
 </g>
 <path d={dome} fill="none" stroke={color} strokeWidth={17+boost*19}/>
 <path d={dome} fill="none" stroke="#fffff9" strokeWidth={6+7*boost}/>
 <path d={dome} fill="none" transform={tr(960,578,.958)+tr(-960,-578)} stroke="#edffff" strokeWidth={4} strokeDasharray="62 14" strokeDashoffset={f*3}/>
 {[[92,840],[366,270],[960,135],[1554,270],[1828,840],[960,904]].map(([x,y],i)=>
 <g key={i} transform={tr(x,y)+turn(f+i*60)}>
 <path d={hex(31)} fill="#204889" stroke={color} strokeWidth={6}/>
 <Flare x={0} y={0} r={32+pulseR+18*boost} kind={boost>.4?'warm':'ice'}/>
 </g>)}
 <g opacity={crack} fill="none" strokeLinejoin="miter">
 {['M1133 175L1084 264 1123 295 1024 403 1067 477 971 553','M1084 264L973 274 928 360 847 340 829 387','M1123 295L1185 309 1154 350 1192 388','M1024 403L961 404 904 463 839 452'].map((d,i)=>
 <g key={i}>{[13,6].map((w,j)=><path key={w} d={d} stroke={j?'#fff':'#173372'} strokeWidth={w} pathLength={1} strokeDasharray="1 2" strokeDashoffset={1-crack}/>)}</g>)}
 </g>
 {boost>0&&<g opacity={boost}>
 <Glow x={972} y={260} r={656} kind="warm" opacity={.68}/>
 {seq(7).map(i=><path key={i} d={starPath(32+9*Math.cos(i+f*.26))} fill="#ffdc50" stroke="#ffffbe" strokeWidth={5}
 transform={tr(405+i*183,309-117*Math.sin(Math.PI*i/6))+turn(7*Math.sin(f*.21+i))}/>)}
 </g>}
 </g>
}
const shieldHits=[385,403,421,437,449,466,470,487,502,513,532,551,563,581,594];
function Hail({f}:Frame){
 return <g>
 {shieldHits.map((hit,i)=>{
 const x=hit===470?1133:412+noise(i,84)*1079,y=135+Math.abs(x-960)*.227,dy=hit-f;
 const angle=8+13*noise(i);
 if(dy>18||dy<-42)return null;
 return <g key={i}>
 {dy>=0&&<Strike x={x+dy*11} y={y-dy*31} angle={angle} s={1.08}/>}
 <Crash x={x} y={y} age={-dy} color={hit>550?'#ffce56':'#a6faff'}/>
 </g>
 })}
 </g>
}
function Aegis({f}:Frame){
 const focus=arc(f,310,368),glint=Math.max(pulse(f,345,11),.65*pulse(f,450,7)),strain=arc(f,458,554);
 const tall=625-851*(1-ramp(f,301,324)),tiny=1318+689*(1-ramp(f,362,397))-99*ramp(f,515,552);
 const jump=arc(f,517,571),send=ramp(f,526,551);
 const sx=tiny-121-106*send,sy=682-175*jump-302*send;
 const lensX=tall-48,lensY=855-455;
 return <g>
 <defs><clipPath id="t2vault"><path d="M92 840L366 270 960 135 1554 270 1828 840 960 904Z"/></clipPath>
 <Linear id="t2shield" colors={[[0,'#00d8ff',.74],[.65,'#00319c',.51],[1,'#0095c3',.21]]}/>
 <Linear id="t2buff" colors={[[0,'#fff2a4',.88],[.65,'#f5a51f',.41],[1,'#db5e12',.23]]}/></defs>
 {f<385&&<g>
 <FrostKing x={1487} y={673} s={.6} f={f} strike={ramp(f,310,329)} flip/>
 <Bolt f={f} x={1311} y={229} x2={1562} y2={-45} width={8} color="#b77bff"/>
 </g>}
 {f>359&&<Shield f={f}/>}
 <g opacity={between(f,296,370,13)}>
 <SpeedLines f={f} x={lensX} y={lensY} opacity={.74*focus}/>
 <Glow x={lensX} y={lensY} r={550} opacity={focus}/>
 </g>
 <Actor n={33} f={f} x={tall} y={855} s={.95} pose={f<323?'run':'guard'} glint={glint}
 left={35+93*arc(f,324,360)+45*ramp(f,352,370)} right={43+79*ramp(f,348,366)-15*strain}
 expression={strain>.76?'hurt':'determined'} angle={-3*strain} squash={1-.08*strain}/>
 <Flare x={lensX} y={lensY} r={48*glint}/>
 {f>=361&&<>
 <Actor n={37} x={tiny} y={855-235*jump} s={.87} f={f} pose={f<397?'run':jump>.08?'jump':f<547?'guard':'cheer'}
 flip expression={f<489||f>545?'happy':'determined'} right={68+54*jump} angle={-9*jump}/>
 <g opacity={between(f,395,581,10)} transform={tr(sx,sy,pop(f-397)*(.74+.55*jump))+turn(-8+8*Math.sin(f*.24))}>
 <Glow x={0} y={0} r={157} kind="warm"/>
 <path d={starPath(69,.58)} fill={gold} stroke="#fffbb3" strokeWidth={8}/>
 <path d={starPath(41)} fill="#fffbd0"/>
 <Flare x={37} y={-33} r={20} kind="warm"/>
 </g>
 </>}
 <Hail f={f}/>
 <Ring x={766} y={488} age={f-368} radius={1072}/>
 <Ring x={1133} y={175} age={f-470} radius={382} color="#f3a1c6"/>
 <Ring x={1240} y={850} age={f-519} sy={.24} radius={301} color="#ffe683"/>
 <Ring x={1001} y={185} age={f-551} radius={1275} duration={37} color="#ffe94c"/>
 <Shards age={f-551} x={1001} y={185} radius={784} color="#fff1a2" count={49}/>
 </g>
}
function Barrier({f}:Frame){
 const raise=pop(f-624),hand=83+27*ramp(f,612,634);
 return <g>
 <g transform={tr(348,845,raise,raise)} opacity={.89}>
 <Glow x={0} y={-325} r={483} kind="warm"/>
 {[-1,1].map(side=><g key={side} transform={tr(side*248,0)}>
 <path d="M-22 0V-518L0-601 22-518V0Z" fill={gold} stroke="#fff1b1" strokeWidth={5}/>
 <Flare x={0} y={-560} r={39} kind="warm"/></g>)}
 <path d="M-247-563Q0-795 247-563V0H-247Z" stroke="#fff598" fill="#f4ca57" fillOpacity=".12" strokeWidth="9"/>
 {seq(5).map(i=><ellipse key={i} cy={-mod(i*121+f*6,586)} rx={267} ry={49} fill="none" stroke="#ffef7f" strokeWidth={6} opacity=".84"/>)}
 </g>
 <Actor n={2} x={331} y={850-51*arc(f,617,648)} s={.82} f={f} pose="cast" right={hand}/>
 <g transform={tr(504,550)+turn(8+8*Math.sin(f*.13))}>
 <path d="M0 86V-123" stroke="#66253f" strokeWidth={18}/>
 <path d="M0 86V-123" stroke={gold} strokeWidth={11}/>
 <path d={starPath(53)} transform={tr(0,-135)} fill={gold} stroke="#fff4b0" strokeWidth={5}/>
 <Flare x={0} y={-135} r={14+23*pulse(f,631,14)} kind="warm"/>
 </g>
 <Ring x={328} y={845} age={f-631} radius={727} color="#ffed91" sy={.43}/>
 </g>
}
function Mirror({f}:Frame){
 const t=pop(f-667),hit=f-697;
 return <g>
 <Actor n={5} x={788} y={838-56*arc(f,669,716)} s={.8} f={f} pose="guard" right={81+43*ramp(f,670,694)} angle={-4*pulse(f,697,13)}/>
 <g transform={tr(944,451,t*.67,t)+turn(23+13*Math.sin(.14*f))}>
 <path d={hex(138)} fill={ice} stroke="#dbfeff" strokeWidth={12}/>
 <path d={hex(117)} fill="#2762bc" stroke="#463583" strokeWidth="6"/>
 <path d="M-99 18L-15-99H28L-74 61ZM-46 91L74-70 91-42-11 92Z" fill="#bdf8ff"/>
 <Flare x={90} y={-53} r={18+28*pulse(f,697,9)}/>
 </g>
 {hit<0?<Strike x={965-hit*19} y={401+hit*24} angle={38} s={1.1}/>:<Strike x={965+hit*31} y={401-hit*22} angle={-125} s={1.1}/>}
 <Crash x={965} y={401} age={hit}/>
 {hit>=0&&hit<22&&<path d={`M965 401l${hit*31} ${-hit*22}`} stroke="#fff" strokeWidth={10}/>}
 </g>
}
function Brace({f}:Frame){
 const weight=ramp(f,732,760),strain=arc(f,751,785),load=pop(f-757,9);
 const y=407+119*weight+18*strain;
 return <g>
 <g transform={tr(1335,y)}>
 <path d="M-58 338V-254L0-343 65-243V338Z" fill="url(#pillar)" stroke={ice} strokeWidth="14"/>
 <path d="M-86-208H87V-157H-86ZM-86 269H87V338H-86Z" fill={gold} stroke="#493669" strokeWidth={8}/>
 <path d="M41-154L-2-61 42-40 -22 84 8 106 -14 139" stroke="white" strokeWidth={5} fill="none"/>
 <path d="M-110 0H113L137 59H-101Z" fill={ice} stroke="#295499" strokeWidth="7"/>
 </g>
 <Actor n={22} x={1141} y={870} s={.79} f={f} pose="guard" angle={6*weight} right={65+41*weight} left={35+27*weight} squash={1-.13*strain}/>
 <Ring x={1280} y={552} age={f-761} radius={311} color="#ffd659"/>
 {load>0&&<Flare x={1281} y={554} r={21+32*pulse(f,761,15)} kind="warm"/>}
 <Crash x={1334} y={268} age={f-761}/>
 </g>
}
function Lantern({f}:Frame){
 const t=ramp(f,792,815);
 return <g>
 <Glow x={1540} y={561} r={750*t} kind="warm" opacity={.94}/>
 <Actor n={26} x={1634} y={852} s={.81} f={f} flip expression={f<808?'soft':'happy'} pose="cast" right={57+36*t}/>
 <g transform={tr(1476,724-109*t,.84)+turn(9*Math.sin(f*.17))}>
 <path d="M-36-56Q0-169 36-56" fill="none" stroke="#702a34" strokeWidth={12}/>
 <path d="M-68-60H68L49 73H-49Z" fill="#ff9641" stroke="#78253b" strokeWidth={10}/>
 <path d="M-84-68H84M-68 73H68" stroke={gold} strokeWidth={22} strokeLinecap="round"/>
 <ellipse cy={8} rx={31} ry={45} fill="#fffa99"/>
 <path d="M0-62V71" stroke="#ce4f16" strokeWidth={8}/>
 <Glow x={0} y={8} r={145+62*t} kind="warm" opacity={.45+.55*t}/>
 </g>
 <Ring x={1470} y={625} age={f-805} duration={42} color="#ffec7b" radius={1540}/>
 {seq(22).map(i=><use key={i} href="#glint" fill="#fff8a1" transform={tr(1413+noise(i)*434,789-mod(73*i+f*5,574),t*(5+noise(i,2)*13))}/>)}
 </g>
}
function Crossing({f}:Frame){
 const depart=ramp(f,838,868);
 const stations=[Barrier,Mirror,Brace,Lantern];
 return <g>
 {stations.map((Station,i)=>{
 const t=ramp(f,598+i*56,618+i*56);
 return t>0&&f<854?<g key={i} transform={tr((i%2?1:-1)*780*(1-t),-135*4*t*(1-t))}><Station f={f}/></g>:null;
 })}
 {f>=854&&<g>
 <SpeedLines f={f} x={1620} y={651} color="#fff4ad" opacity={.5}/>
 {students.filter(p=>p.team===2).map((p,i)=>{
 const t=range(f,838,899),x=237+(i%5)*249+345*t,y=826+Math.floor(i/5)*93;
 return <g key={p.id}>
 <ellipse cx={x} cy={y+22} rx={126} ry={13} fill="#2c4686" opacity=".26"/>
 <Actor n={p.stt} x={x} y={y} f={f+i*2} pose="run" expression="happy" angle={6} s={.38+.03*(i%3)}/>
 </g>
 })}
 </g>}
 </g>
}
export function Act2Team2({f}:Frame){
 const focus=arc(f,304,368),dance=f>=185&&f<300,close=arc(f,623,664),push=arc(f,697,733);
 const x=959-268*focus-236*close+48*push+24*Math.sin(.037*f);
 const pan=72*Math.sin(.042*f)-140*ramp(f,829,898);
 const zoom=1+.11*arc(f,0,107)+.04*arc(f,119,183)+.06*arc(f,186,299)+.41*focus+.045*arc(f,385,455)+.059*arc(f,476,550)+.28*close+.13*push+.055*arc(f,751,816);
 return <g>
 <defs><Linear id="t2trail" colors={[[0,'#91f3ff',0],[.62,'#85e1ff',.37],[1,'#e8ffff',1]]}/></defs>
 <MovieCamera f={f} zoom={zoom} x={x} y={535-64*focus+12*Math.cos(.05*f)} roll={1.1*Math.sin(f*.04)}
 hits={[[105,6],[140,8],[158,10],[177,8],[216,9],[249,8],[280,13],[368,14],[403,8],[449,8],[470,12],[551,16],[631,8],[697,10],[761,13],[805,7]]}>
 <Environment f={f} drift={pan} place="bridge" storm={.79-.62*ramp(f,795,841)} castle={.7}/>
 <Snow f={f} count={116} wind={-2.4} opacity={.65}/>
 {f>175&&f<805&&<g opacity={.45*(1-ramp(f,754,804))}>
 {seq(15).map(i=><Strike key={i} x={mod(211*i-f*5,2360)-170} y={mod(f*23+i*81,1120)-200} angle={14} s={.43+.39*noise(i,13)}/>)}
 </g>}
 {f<185?<Chaos f={f}/>:dance?<Dance f={f}/>:f<600?<Aegis f={f}/>:<Crossing f={f}/>}
 </MovieCamera>
 <Snow f={f} count={50} wind={-4.75} opacity={.31} seed={51}/>
 <Flash opacity={Math.max(...[140,158,185,300,345,368,470,551,600,697,761,805,853].map(hit=>pulse(f,hit,5)*.36))}/>
 </g>
}

