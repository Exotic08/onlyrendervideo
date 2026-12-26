import {tr,turn,starPath,Linear} from '../../components/Ink';
import {Actor} from './Cast';
import {MovieCamera,between,mix,pop,pulse,ramp,range,seq,noise} from './MovieCamera';
import {Environment,IcePillar} from './Environments';
import {Bolt,Flare,Flash,Glow,Ring,Shards,Snow,SpeedLines} from './VfxPrimitives';

type Frame={f:number};
const arc=(f:number,a:number,b:number)=>Math.sin(Math.PI*range(f,a,b));
const ice='url(#facet)',gold='url(#goldEdge)';
const heart='M0 88C-48 40-119 2-88-54Q-50-113 0-54Q50-113 88-54C119 2 48 40 0 88Z';
const TextBurst=({x,y,t,text,color='#fff29c'}:{x:number;y:number;t:number;text:string;color?:string})=>
 t>0?<g transform={tr(x,y,t)+turn(-5)+' skewX(-10)'} strokeLinejoin="round" fontWeight={900} fontSize={70} textAnchor="middle">
  <text y={9} stroke="#18244d" strokeWidth={22} fill="#18244d">{text}</text>
  <text stroke={color} strokeWidth={9} fill={color}>{text}</text>
  <text fill="#942336">{text}</text>
 </g>:null;
function Slash({f,d,color='#7affff',w=15}:{f:number;d:string;color?:string;w?:number}){
 if(f<0||f>27)return null;
 return <g opacity={1-ramp(f,11,27)} fill="none" strokeLinecap="round">
 {[4,1.2,.47].map((v,i)=><path key={i} d={d} strokeWidth={w*v} stroke={i===2?'white':color} opacity={i?.95:.23}
 pathLength={1} strokeDasharray="1 2" strokeDashoffset={1-range(f,0,10)}/>)}</g>
}
function Golem({x,y,s=1,f,hit=1000,alpha=false}:{x:number;y:number;s?:number;f:number;hit?:number;alpha?:boolean}){
 const age=f-hit,p=range(age,0,21),jump=13*Math.abs(Math.sin(.12*f));
 return <g transform={tr(x,y,s)}>
 {p<1&&<g opacity={1-p*p} transform={tr(0,-jump-p*290)+turn(55*p)}>
 <ellipse rx={226} ry={24} fill="#244491" opacity=".54"/>
 <g stroke="#1e3879" strokeWidth="8" strokeLinejoin="round">
 {[-1,1].map(side=><g key={side} transform={tr(0,0,side,1)+tr(92,side*16*Math.sin(.24*f))}>
 <path d="M-64-122L46-111 86-17 68 4H-61Z" fill="url(#snowPal)"/>
 <path d="M-44-13H59L38-55 20-33 -13-72Z" fill="#71b9eb" stroke="none"/></g>)}
 <g transform={tr(0,9*Math.cos(.18*f))}>
 <path d="M-183-312L-92-375 94-375 184-313 135-133 61-87 -62-87 -132-132Z" fill="url(#snowPal)"/>
 {[-1,1].map(side=><g key={side} transform={tr(side*(176+160*p),-303,side,1)+turn(-14+side*23*Math.sin(f*.12)+p*75)}>
 <path d="M-59 0L-13-65 63-54 94 46 62 86 -40 62Z" fill="url(#snowPal)"/>
 <path d="M-34 60L-92 95 -76 186 40 218 109 198 115 103 62 72Z" fill="url(#snowPal)"/>
 <path d="M-66 98L-24 118 83 133M-26 124L-16 193M36 138L33 207" strokeWidth="5" fill="none"/>
 <path d="M-17-20L19-144 67-19Z" fill={ice}/></g>)}
 <path d="M-141-338L-164-457 -91-515 80-515 166-460 140-338 82-306 -72-306Z" fill="url(#snowPal)"/>
 <path d="M-126-428L-75-443 0-423 106-453 125-411 82-360 -86-360Z" fill="#162657"/>
 {[-1,1].map(side=><path key={side} d="M18-394L106-426 76-382 19-378Z" transform={tr(0,0,side,1)} fill={alpha?'#ff284e':'#78fcff'} stroke="none"/>)}
 {alpha&&<path d="M-120-485L-168-582 -63-534 0-630 62-528 155-588 118-481Z" fill={ice}/>}
 <path d="M0-305L96-227 0-140 -96-227Z" fill="#192d5f" stroke={ice} strokeWidth="13"/>
 <path d="M0-274L47-225 0-170 -48-225Z" fill={alpha?'#ff1b55':'#5cfbff'} stroke="#fff"/>
 <Glow x={0} y={-224} r={91+24*Math.sin(f*.27)} kind={alpha?'rose':'ice'} opacity={.74}/>
 </g></g></g>}
 <Shards age={age} x={0} y={-256} radius={675} count={44}/>
 <Ring age={age} x={0} y={-245} color="#ffffb3"/>
 </g>
}
function Gate({f,broken=0,open=0}:{f:number;broken?:number;open?:number}){
 return <g transform={tr(1509,855)}>
 <path d="M-295 0V-552L0-830 295-552V0Z" fill="#121f4b" fillOpacity={1-open} stroke={ice} strokeWidth="28"/>
 {[-1,1].map(side=><g key={side} transform={tr(0,0,side,1)}>
 <IcePillar x={326} y={0} w={129} h={801}/>
 <g transform={tr(open*325,0)} opacity={1-open}>
 <path d="M0-778L277-537V0H0Z" fill="url(#pillar)" stroke={ice} strokeWidth="14"/>
 <path d="M27-698L239-511V-39H26Z" fill="#192858" stroke="#7ce8ff" strokeWidth="6"/>
 <path d="M45-643L220-488V-59H45Z" fill="url(#pillar)"/>
 <path d="M46-412L207-303V-251L43-369ZM46-325L207-214V-201L44-309Z" fill="#98e4ff" opacity=".52"/>
 <path d="M0-454L139-534 123-500 206-509 265-568M0-454L104-309 95-292 215-199 243-121M95-292L67-217 89-158" stroke="white" strokeWidth="7" fill="none" pathLength={1} strokeDasharray="1 2" strokeDashoffset={1-broken}/>
 </g>
 </g>)}
 <g opacity={1-ramp(f,787,799)} transform={tr(0,-454)+turn(3*Math.sin(f*.09))}>
 <circle r={87} fill="#193968" stroke={gold} strokeWidth="10"/>
 <circle r={74} stroke="#bafdff" strokeWidth={4} strokeDasharray="8 12" strokeDashoffset={f} fill="none"/>
 <path d="M0-59L50 0 0 59 -50 0Z" fill="#fa4878" stroke="#ffd7ec" strokeWidth="5"/>
 <path d="M-9-1a15 15 0 1 1 18 0L17 28H-17Z" fill="#300c44"/>
 <Glow x={0} y={0} r={144} opacity={.32+.16*Math.cos(.16*f)} kind="rose"/>
 </g></g>
}
function Signal({f}:Frame){
 const hand=55+21*Math.sin((f-20)*.14)+22*arc(f,34,58),rot=hand*Math.PI/180;
 const x=327-630*(1-ramp(f,0,34))+125*ramp(f,44,82),y=844-63*arc(f,24,46);
 const fx=x+(.91*(79+30*Math.cos(rot)+126*Math.sin(rot))),fy=y+.91*(-257-30*Math.sin(rot)+126*Math.cos(rot));
 return <g>
 <Glow x={x} y={y-277} r={420} kind="warm"/>
 <Actor n={31} f={f} x={x} y={y} s={.91} pose={f<28?'run':'idle'} right={hand} left={45+17*Math.cos(f*.21)}/>
 <g transform={tr(fx,fy)+turn(69-hand*.68)}>
 <path d="M0 211V-414" stroke="#612741" strokeWidth="22" strokeLinecap="round"/>
 <path d="M-3 211V-414" stroke={gold} strokeWidth="11"/>
 <path d={`M0-388Q148 ${-470+29*Math.sin(f*.33)} 308-398T630 ${-415+52*Math.sin(f*.27)}L492 -281 649 ${-153+42*Math.sin(f*.27)}Q474-66 304-143T0-125Z`}
 fill="url(#t1flag)" stroke="#fff298" strokeWidth={10}/>
 <path transform={tr(88,-267)+turn(f)} d={starPath(64)} fill="#ffe577"/>
 <text x={182} y={-223} fontSize={106} fontWeight={900} stroke="#952137" strokeWidth={5} fill="#fffbe4">11A1</text>
 <Flare x={0} y={-415} r={33+27*pulse(f,43)} kind="warm"/>
 </g>
 <Ring x={fx} y={fy} age={f-43} radius={641} color="#ffce60"/>
 </g>
}
function Aim({f}:Frame){
 const t=ramp(f,76,94),aim=ramp(f,96,121);
 return <g>
 <Actor n={1} f={f} x={454-618*(1-ramp(f,64,85))} y={860} s={1.03} pose={f<81?'run':'cast'} right={76+18*aim} gaze={8}/>
 <g transform={tr(746,608,t)} opacity={t}>
 <path d="M-40-420H618V136H-40Z" fill="#062c57" fillOpacity={.81} stroke="#89ffff" strokeWidth={4}/>
 {seq(12).map(i=><path key={i} d={`M${i*52}-420v556M-40 ${-420+i*49}h658`} fill="none" stroke="#3d84b2" strokeWidth={1.7}/>)}
 <path d="M0 0H564L540-11V11L564 0M0 0V-388L-11-365H11L0-388" stroke="#a3ffff" strokeWidth={5} fill="#a3ffff"/>
 <g fill="#dffaff" fontWeight={800} fontSize={36}>
 <text x={-29} y={42}>O</text><text x={566} y={32}>x</text><text x={23} y={-368}>y</text><text x={108} y={-337}>y = ax² + bx</text>
 </g>
 <path d="M0 0Q332-400 763-207" fill="none" stroke="#ffbf45" pathLength={1} strokeWidth={7} strokeDasharray="1 2" strokeDashoffset={1-aim}/>
 <g transform={tr(664*aim+99*aim**2,-800*aim+593*aim**2)+turn(f*4)}>
 <circle r={65} fill="none" stroke="#ff354c" strokeWidth={8}/>{seq(4).map(i=><path key={i} transform={turn(i*90)} d="M0-30V-95" stroke="#faffff" strokeWidth={6}/>)}
 </g></g>
 <Slash f={f-114} d="M643 549Q1061 225 1509 401" color="#ff423c" w={19}/>
 <Shards x={1509} y={401} age={f-124} radius={275} count={30}/>
 <Flare x={1509} y={401} r={118*pulse(f,124)} kind="warm"/>
 </g>
}
function Saber({f}:Frame){
 const draw=ramp(f,148,171),strike=ramp(f,171,189),x=406+559*ramp(f,154,188)-72*ramp(f,192,221),y=855-175*arc(f,156,200);
 const a=68+46*draw-76*strike+18*ramp(f,198,224),theta=a*Math.PI/180;
 // Pin the sword grip to the moving mitten rather than the character's feet.
 const lean=-8*draw+14*strike,rot=lean*Math.PI/180;
 const handX=.92*(79+32*Math.cos(theta)+126*Math.sin(theta));
 const handY=.92*1.14*(-257-32*Math.sin(theta)+126*Math.cos(theta));
 const hx=x+handX*Math.cos(rot)-handY*Math.sin(rot),hy=y+handX*Math.sin(rot)+handY*Math.cos(rot);
 return <g>
 <SpeedLines f={f} x={1454} y={415} opacity={.5*arc(f,153,216)}/>
 <Actor n={35} f={f} x={x} y={y} s={.92} pose={f>155&&f<201?'jump':'attack'} right={a} angle={lean}/>
 <g transform={tr(hx,hy)+turn(16+112*strike-14*draw)}>
 <path d="M-14-48L-36-380 0-535 36-380 14-48Z" fill={ice} stroke="#edffff" strokeWidth={7}/>
 <path d="M0-48V-502" stroke="#fff" strokeWidth="7"/>
 <path d="M0-69V72M-86-70Q0-39 86-70" fill="none" stroke={gold} strokeWidth={25} strokeLinecap="round"/>
 <Flare x={0} y={-61} r={31+18*Math.sin(f*.19)}/>
 </g>
 <Slash f={f-175} d="M954 68Q1893 163 1421 826" w={32}/>
 {seq(5).map(i=><path key={i} d="M-116-211Q132 0-116 211" fill="none" stroke="#ecffff" strokeWidth={14-i*2} opacity={between(f,173+i*3,195+i*3,5)}
 transform={tr(1103+41*(f-175-i*3),440,.7+i*.14)}/>)}
 <Ring x={1509} y={401} age={f-189} radius={1040}/><Shards x={1509} y={401} age={f-189} count={93}/>
 <TextBurst x={452} y={519} text="BREAK THROUGH!" t={pop(f-178)*.82*(1-ramp(f,224,238))}/>
 </g>
}
function Couple({f}:Frame){
 const pair=ramp(f,263,283),link=ramp(f,319,346),release=ramp(f,363,392);
 const centre=960+8*Math.sin(f*.14);
 return <g>
 {[0,1,2].map((i)=><Golem key={i} x={960+(i-1)*436} y={750+i%2*40} f={f+i*4} hit={i===1?392:999} s={.38+.49*ramp(f,239,333)}/>)}
 <Ring x={961} y={779} age={f-259} radius={883} sy={.29}/>
 <g opacity={between(f,268,373,15)}>
 {[-1,1].map(side=><g key={side} transform={tr(960,0,side,1)}>
 <path d="M-86 0H1012V1100H83Z" fill={side>0?'url(#t1petal)':'url(#t1crimson)'} opacity=".26"/>
 {seq(23).map(i=><path key={i} d={`M-54 ${90+i*39}l${786+244*noise(i)} ${-140+100*noise(i,5)} -35 26Z`} fill="#ffc9da" opacity={.21+.13*Math.sin(f*.19+i)}/>)}
 </g>)}</g>
 <SpeedLines x={960} y={568} color="#ffd8e5" f={f} opacity={.42*pair}/>
 {[-1,1].map(side=>{
 const x=960+side*(1175-710*pair-91*link+206*release),y=873-71*arc(f,314,376)+11*Math.sin(f*.1);
 const s=.96+.14*link-.23*release;
 const color=side<0?'#ff1438':'#ff58b8';
 return <g key={side}>
 <Glow x={x} y={y-377} r={496} kind="rose"/>
 <Actor n={side<0?3:19} x={x} y={y} f={f} flip={side>0} s={s} pose="attack" right={63+18*link+23*release} left={32+35*link} angle={-side*6*arc(f,292,388)}/>
 <g opacity={between(f,299,397,10)}>
 <Bolt f={f} x={x-side*206*s} y={y-277*s} x2={centre} y2={536} width={15+9*link} color={color} jitter={85}/>
 <Bolt f={f+31} x={x-side*217*s} y={y-271*s} x2={centre} y2={536} width={5} color="#ffe77c" jitter={153}/>
 </g>
 </g>})}
 <g transform={tr(centre,523,Math.max(0,pop(f-314))*(1+.17*Math.sin(f*.19)+release*.81))} opacity={1-ramp(f,381,396)}>
 <Glow x={0} y={0} r={343} kind="rose"/><path d={heart} fill="#f63168" stroke="#fff" strokeWidth={8}/>
 <path d="M-17-45L-32-1H-2L-10 49 34-13H9L28-45Z" fill="#fffab9"/>
 <Flare x={58} y={-67} r={39} kind="rose"/>
 </g>
 <TextBurst x={960} y={174} text="COUPLE COMBO" t={pop(f-280)*.9*(1-ramp(f,364,380))} color="#ffe7f1"/>
 {[-1,0,1].map(side=><g key={side} opacity={between(f,374,413,10)}>
 <Bolt x={960} y={520} f={f+side*9} x2={960+side*436} y2={side===0?475:509} color="#ff276e" width={27} jitter={118}/>
 </g>)}
 <Ring age={f-346} x={960} y={504} radius={1177} color="#ffc4da" duration={41}/>
 <Shards age={f-388} x={960} y={475} radius={915} count={59} color="#fff5a1"/>
 </g>
}
function Ninja({f}:Frame){
 const run=ramp(f,450,480),xl=-311+985*run+797*ramp(f,523,557);
 const hero=(d:number)=><Actor n={16} f={f-d} x={xl-d*39} y={822-148*arc(f-d,472,535)} s={1.02} pose={f>=474?'jump':'run'} right={62+52*arc(f,481,502)} angle={10*arc(f,454,487)}/>;
 return <g>
 <Golem x={1494} y={837} s={1.06} f={f} hit={520}/>
 <g opacity={between(f,454,500,12)}>{[9,6,3].map(d=><g key={d} opacity={.46-d*.04}>{hero(d)}</g>)}</g>
 {hero(0)}
 {[0,1].map(i=>{
 const launch=495+i*8,fly=range(f,launch,launch+15),x=858+680*fly,y=430+133*i+(1-2*i)*143*fly;
 return <g key={i}>
 <g opacity={between(f,481+i*3,launch+17,4)}>
 <path d={`M849 ${430+133*i}L${x} ${y}`} stroke="#7dffff" strokeWidth={11} opacity={fly}/>
 <g transform={tr(x,y)+turn(22-44*i-63*(1-ramp(f,launch-8,launch+3)))}>
 <path d="M-32 0H-116" stroke="#1d2b4a" strokeWidth={18}/>
 <circle cx={-128} r={16} fill="none" stroke="#fff" strokeWidth="7"/>
 <path d="M-52 0L-20-34 102 0 -20 34Z" fill={ice} stroke="#fff" strokeWidth="6"/>
 <path d="M-20-34V34L93 0Z" fill="#3977c7" opacity=".64"/>
 </g></g>
 <Slash f={f-505-i*10} d={i?'M1188 821L1816 203':'M1147 190L1823 794'} w={24}/>
 </g>})}
 </g>
}
function Slip({f}:Frame){
 const fall=ramp(f,573,594),launch=ramp(f,566,618),bounce=ramp(f,616,644);
 const x=240+1293*launch-626*bounce,y=844-324*fall+366*bounce-73*arc(f,616,644);
 return <g>
 <Golem f={f} x={1517} y={874} s={1.19} hit={616} alpha/>
 <ellipse cx={690} cy={846} rx={338} ry={44} fill="url(#facet)" opacity=".78"/>
 <Actor n={7} x={x} y={y} s={.89} f={f} pose={fall>.16?'jump':'run'} expression={f<573||f>636?'happy':'surprised'} angle={-79*fall+83*bounce} right={102+22*Math.sin(f*.61)}/>
 <g transform={tr(x-118-170*fall+190*bounce,y-594+361*fall-370*bounce,pop(f-574)*(1-ramp(f,604,612)))}>
 <text fontSize={114} fontWeight={900} stroke="#561844" strokeWidth={14} paintOrder="stroke" fill="#fff176">?!</text>
 </g>
 <Shards x={637} y={826} age={f-580} radius={318} duration={31} count={23}/>
 <g opacity={between(f,625,660,7)}>
 {seq(3).map(i=><path key={i} d={starPath(26)} transform={tr(x+137*Math.cos(i*2.094+f*.2),y-599+28*Math.sin(i*2.094+f*.2))+turn(f*9)} fill="#ffe145" stroke="#ff8533" strokeWidth={4}/>)}
 </g>
 </g>
}
function Launch({f}:Frame){
 const prep=ramp(f,683,702),compress=arc(f,712,738),throwing=ramp(f,730,747),fly=ramp(f,738,787),bounce=ramp(f,787,815);
 const bx=383-550*(1-ramp(f,660,684))+39*throwing;
 const x=bx+158+737*fly-492*bounce,y=833-226*prep+53*compress-121*throwing-228*4*fly*(1-fly)+249*bounce;
 return <g>
 <Actor n={28} f={f} x={bx} y={872} s={.92} pose="guard" right={39+20*prep+50*throwing} left={26+32*throwing} squash={1-.115*compress+.045*pulse(f,742)} angle={-5*compress+3*throwing}/>
 <g opacity={between(f,734,802,7)}>
 <path d={`M479 705Q${x-320} ${y-55} ${x+93} ${y-87}Q${x-213} ${y+81} 479 705Z`} fill="#ff842e" stroke="#ffec7e" strokeWidth="9"/>
 <SpeedLines f={f} x={1510} y={401} opacity={.48}/>
 <Glow x={x} y={y-60} kind="warm" r={237}/>
 </g>
 <Actor n={24} f={f} x={x} y={y-78*arc(f,682,703)} s={.65} pose="jump" angle={9+57*throwing-62*bounce} right={127} left={11} squash={1-.17*compress+.14*pulse(f,745)}/>
 <Ring x={624} y={556} age={f-738} radius={403} color="#fff196" sy={.58}/>
 <Shards x={1509} y={401} age={f-787} count={83} radius={742}/>
 <Ring x={1509} y={401} age={f-787} color="#ffd258"/>
 </g>
}
function Balance({f}:Frame){
 const x=739-884*(1-ramp(f,798,822)),t=pop(f-813,16),exit=ramp(f,860,889);
 const cx=x+373,cy=512;
 return <g>
 <Actor n={12} f={f} x={x+734*exit} y={854-112*arc(f,814,865)-66*exit} s={.94-.49*exit} pose={exit>0?'run':'cast'} right={exit>0?undefined:93} expression={f>847?'happy':'determined'}/>
 <g opacity={1-exit}>
 <g transform={tr(cx,cy,t)+turn(f*3)}>
 <Glow x={0} y={0} r={332} kind="violet"/>
 <circle r={195} stroke="#ffd664" fill="none" strokeWidth={9}/>
 <circle r={177} stroke="#fff2ae" fill="none" strokeWidth={6} strokeDasharray="48 15"/>
 {seq(10).map(i=><path key={i} d={starPath(18)} transform={turn(36*i)+tr(0,-219)} fill="#ffeb6c"/>)}
 <circle r={131} fill="#202252" stroke="#fff" strokeWidth={6}/>
 <path d="M0-131A131 131 0 0 0 0 131Q-131 65 0 0T0-131Z" fill="#fff"/>
 <circle cy={-65} r={21} fill="#202252"/><circle cy={65} r={21} fill="#fff"/>
 </g>
 <g opacity={between(f,824,858,6)}>
 <Bolt f={f} x={1688} y={411} x2={mix(1680,cx+184,ramp(f,825,848))} y2={cy} width={19} color="#aa50fe"/>
 </g></g>
 <Ring x={cx+184} y={cy} age={f-848} radius={580} color="#ffe846"/>
 <Shards x={cx+184} y={cy} age={f-848} count={52} color="#ffec9d"/>
 </g>
}
export function Act2Team1({f}:Frame){
 const duo=f>=240&&f<450,assault=f>=450&&f<660;
 const shift=duo?94*Math.sin(f*.026):assault?mix(-9,50,arc(f,450,661)):43*Math.sin(f*.037);
 const zoom=1+.064*arc(f,0,73)+.05*arc(f,75,143)+.075*arc(f,150,191)+.085*arc(f,306,352)+.065*arc(f,450,525)+.09*arc(f,550,620)+.052*arc(f,662,772)+.33*ramp(f,868,900);
 const cut=Math.max(...[67,145,240,280,450,550,660,802].map(at=>pulse(f,at,6)));
 return <g>
 <defs><Linear id="t1flag" x2={1} y2={.15} colors={['#bd1748','#ff3f40','#a40b3b','#ff5e45']}/>
 <Linear id="t1crimson" colors={['#2a0b3f','#de143c','#4a184b']}/>
 <Linear id="t1petal" colors={['#432363','#fa5297','#791957']}/></defs>
 <MovieCamera f={f} x={957+shift*.23+369*ramp(f,868,900)} y={535+8*Math.sin(f*.05)} zoom={zoom} roll={1.24*Math.sin(f*.046)}
 hits={[[43,7],[124,11],[189,19],[259,13],[346,9],[388,22],[510,8],[520,10],[581,6],[616,20],[738,8],[787,22],[848,12],[880,9]]}>
 <Environment f={f} drift={-shift*1.5} place={f<856?'wall':'chasm'} storm={.52}/> 
 <Gate f={f} broken={.37*ramp(f,124,132)+.48*ramp(f,189,202)+.15*ramp(f,787,798)} open={ramp(f,805,859)}/>
 <Snow f={f} count={70} wind={-1.3}/>
 {f<67?<Signal f={f}/>:f<145?<Aim f={f}/>:f<240?<Saber f={f}/>:duo?<Couple f={f}/>:f<550?<Ninja f={f}/>:assault?<Slip f={f}/>:f<802?<Launch f={f}/>:<Balance f={f}/>}
 </MovieCamera>
 <Snow f={f} count={46} seed={73} wind={-3.7} opacity={.39}/>
 <Flash opacity={Math.max(.42*cut,...[124,189,346,388,520,616,787,848].map(at=>.56*pulse(f,at,5)))}/>
 </g>
}



