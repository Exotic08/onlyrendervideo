import type {ReactNode} from 'react';
import {tr,turn,tint,Linear,starPath} from '../../components/Ink';
import {Cabin,DecoratedSpruce,VillageDefs} from '../../components/Village';
import {seq,noise,mod} from './MovieCamera';
import {Glow,Flare} from './VfxPrimitives';

import {Vista25D, Floor25D} from './Stage25D';

type Place='village'|'wall'|'bridge'|'chasm'|'tower';
type SetProps={f:number;place?:Place;drift?:number;storm?:number;aurora?:number;midnight?:number;frozen?:number;castle?:number;clock?:boolean;gear?:number;children?:ReactNode};
export const Gear=({x,y,r,angle=0,color='url(#goldEdge)',teeth=20}:{x:number;y:number;r:number;angle?:number;color?:string;teeth?:number})=>
<g transform={tr(x,y,r/100)+turn(angle)} stroke={color} fill="none">
 <path d={seq(teeth*4).map(i=>{const a=i*Math.PI/(teeth*2),rad=i%4<2?102:88;return `${i?'L':'M'}${Math.sin(a)*rad} ${Math.cos(a)*rad}`}).join(' ')+'Z'} strokeWidth={8}/>
 <circle r="80" strokeWidth={13}/><circle r="69" strokeWidth="2"/>
 {seq(8).map(i=><path key={i} transform={turn(i*45)} d="M-4 20L-9 70H9L4 20Z" fill={color} strokeWidth="1"/>)}
 <circle r="18" strokeWidth={10}/><circle r="8" fill="#201b42" strokeWidth="2"/>
</g>;
/** midnight=0 is 23:55, midnight=1 is 00:00. */
export const Clock=({x,y,r,midnight=0,frozen=0,second=-1}:{x:number;y:number;r:number;midnight?:number;frozen?:number;second?:number})=>
<g transform={tr(x,y,r/200)}>
 <Glow x={0} y={0} r={365} kind={frozen>.6?'ice':'warm'}/>
 <circle r="202" fill="#331f43" stroke="url(#goldEdge)" strokeWidth="14"/>
 <circle r="180" fill={tint('#fff5c1','#abedff',frozen)} stroke="#edad41" strokeWidth="8"/>
 {seq(60).map(i=><path key={i} d={i%5?'M0-171v8':'M0-172v18'} stroke="#56354e" strokeWidth={i%5?2:6} transform={turn(i*6)}/>)}
 {['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'].map((s,i)=><text key={i} x={134*Math.sin(i*Math.PI/6)} y={11-134*Math.cos(i*Math.PI/6)} textAnchor="middle" fontSize={33} fontFamily="Georgia, serif" fontWeight="bold" fill="#3e2945">{s}</text>)}
 <g fill="#241535" stroke="#291d3b" strokeLinejoin="round" strokeWidth="3">
 <path transform={turn((midnight-1)*2.5)} d="M0 28L-11-69 -17-66 0-106 17-66 11-69Z"/>
 <path transform={turn((midnight-1)*30)} d="M-4 26L-7-108 -13-106 0-155 13-106 7-108 4 26Z"/>
 {second>=0&&<path transform={turn(second)} d="M0 36V-146" stroke="#db314f" strokeWidth="4"/>}
 <circle r="12" fill="#ffce46"/></g>
 {frozen>0&&<g opacity={frozen}>
 {[1,-1].map(s=><path key={s} transform={`scale(${s} 1)`} d="M-15-200L99-193 164-134 210-54 191 49 142 136 93 183 7 202 91 153 139 92 189 17 166-78 96-157Z" fill="url(#facet)" stroke="#ebffff" strokeWidth={4}/>)}
 {seq(11).map(i=><path key={i} d={`M-104 166l${9+i%5} ${55+noise(i)*65} 19 -55Z`} transform={turn((i-9)*6)} fill="url(#facet)" stroke="#cdffff" strokeWidth="2"/>)}
 <path d="M-173-75L-129-65 -95-23 -113-32 -79 27M174-63L126-30 105-32 78-8M99 166L65 99 74 82 53 52" stroke="#fff" strokeWidth="5" fill="none"/></g>}
</g>;
export const ClockTower=({x,y,s=1,frozen=0,midnight=0}:{x:number;y:number;s?:number;frozen?:number;midnight?:number})=>
<g transform={tr(x,y,s)}>
 <path d="M-166 325V-145H166V325Z" fill="url(#timber)" stroke="#151740" strokeWidth="11"/>
 <path d="M-154 325V-149H112V325Z" fill="url(#wall)"/>
 <path d="M-141 336V130M136 336V130M-175 169H179M-162 196H162" stroke="#ffba67" strokeWidth="11"/>
 {[-74,0,74].map(i=><path key={i} transform={tr(i,0)} d="M-21 320V242Q0 201 21 242V320Z" fill="url(#pane)" stroke="#42234b" strokeWidth="6"/>)}
 <path d="M-204-150Q-59-241 0-405Q57-230 204-150Z" fill="url(#roof)" stroke="#301839" strokeWidth="10"/>
 <path d="M-204-150Q-59-241 0-405L-49-187 56-193 0-405Q57-230 204-150Z" fill="url(#eaves)"/>
 <path d="M-200-145H200" stroke="white" strokeWidth="22" strokeLinecap="round"/>
 <Glow x={0} y={-401} r={110} kind="warm"/><path transform={tr(0,-401)} d={starPath(46)} fill="#ffe98c" stroke="#fffad6" strokeWidth="4"/>
 <Clock x={0} y={0} r={143} midnight={midnight} frozen={frozen}/>
</g>;
export function Castle({x,y,s=1,f=0}:{x:number;y:number;s?:number;f?:number}){
 return <g transform={tr(x,y,s)}>
 <Glow x={0} y={-260} r={590} kind="skyblue"/>
 {[-305,296,-185,164,0,-115,113].map((u,i)=>{
 const h=[295,333,415,449,605,258,243][i],w=i===4?88:51;
 return <g key={i} transform={tr(u,0,w/60,h/360)}>
 <path d="M-57 0V-239L0-376 57-239V0Z" fill="url(#fort)" stroke="#acebff" strokeWidth="4"/>
 <path d="M0-372L54-238V0H0Z" fill="#16174d" opacity=".55"/>
 <path d="M-72-231L0-381 72-231 0-249Z" fill="url(#facet)"/>
 <path d="M-60-217H60M-60-58H60" stroke="#bceaff" strokeWidth="8"/>
 {[-24,19].map(dx=><path key={dx} d={`M${dx-8}-136v-43l9-16 9 16v43Z`} fill="#affcff"/>)}
 <Flare x={0} y={-376} r={10+4*Math.sin(f*.13+i)}/>
 </g>})}
 <path d="M-505 52L-328-119 -281-53 -211-117 -143-48 -82-108 84-123 192-74 258-107 494 52Z" fill="url(#fort)" stroke="#66caff" strokeWidth="4"/>
 <path d="M-66 32V-72L0-155 66-72V32Z" fill="#121944" stroke="url(#facet)" strokeWidth="13"/>
 </g>
}
export const IcePillar=({x,y,w,h,lean=0}:{x:number;y:number;w:number;h:number;lean?:number})=>
 <g transform={tr(x,y)+turn(lean)+tr(0,0,w/100,h/300)}>
 <path d="M-46 0L-51-225 -6-300 48-238 47 0Z" fill="url(#pillar)" stroke="#befaff" strokeWidth="3"/>
 <path d="M-51-225L-6-300 5-213 48-238 19-7 4-168 -22 0Z" fill="#e0fcff" opacity=".39"/>
 <path d="M-47-220L7-203 48-238M7-203L-9-14" fill="none" stroke="#cdf9ff" strokeWidth="2"/>
 </g>;
const Sky=({f,storm=0,aurora=1,drift=0}:SetProps)=><>
 <rect x="-650" y="-670" width="3290" height="2340" fill="url(#nightSet)"/>
 <g transform={tr(drift*.1,0)}>
 {seq(154).map(i=><circle key={i} cx={noise(i,1)*2650-350} cy={noise(i,7)*1040-280} r={.7+noise(i)*2.1} fill="#e3fcff" opacity={.56+.43*Math.sin(f*.057+i)}/>)}
 <g opacity={aurora*(1-.86*storm)}>
 {seq(3).map(i=><g key={i} transform={tr(0,i*82+52*Math.sin(f*.018+i*2))+turn(-7+i*6,960,310)}>
 <path d={`M-480 ${410+i*49}C356 ${-260+Math.cos(f*.013)*145} 589 681 1321 215S2189 330 2615 62V-520H-480Z`} fill={`url(#skyCurtain${i})`}/>
 </g>)}</g>
 <g transform={tr(441,215)} opacity={1-storm}>
 <Glow x={0} y={0} r={290} kind="ice"/><circle r="82" fill="#faffdf"/><path d="M-61-55A82 82 0 0 0 75 35Q-56 110-61-55Z" fill="#c6ddff"/>
 </g></g>
 <rect x="-520" y="-600" width="2970" height="2090" fill="url(#stormSet)" opacity={storm}/>
 {seq(3).map(i=><g key={i} transform={tr(-300+mod(f*(.31+i*.39),310)+drift*.22,0)} opacity={.15+storm*.34}>
 {seq(10).map(j=><path key={j} transform={tr(j*310-620,i*95-30+noise(j,i)*128)} fill={['#080f32','#1b194b','#423577'][i]} d="M-326 30Q-121 26-71-32Q43-170 166-42Q227-64 299-4L467 20Q290 5 168 32T-326 30"/>)}
 </g>)}
 {seq(2).map(k=><g key={k} transform={tr(drift*(.25+.15*k),0)}>
 {seq(13).map(i=>{const h=230+noise(i,39+k)*400;return <g key={i} transform={tr(i*253-473,801+k*85,1,h/600)}>
 <path d="M-422 0L-103-416 -88-402 0-600 89-427 109-459 424 0Z" fill={k?'#172c64':'#3c51a1'}/>
 <path d="M-153-352L-103-416 -88-402 0-600 89-427 109-459 176-363 106-393 85-364 22-473 -17-407 -33-443 -91-335 -92-384Z" fill={k?'#648ed6':'#8cd7ff'}/>
 <path d="M0-600L89-427 109-459 424 0H-42L35-269 -19-235 28-389Z" fill="#0f1d50" opacity=".55"/>
 </g>})}</g>)}
 <Glow x={935} y={643} sy={.39} r={1735} kind="ice" opacity={.43}/>
</>;
export function Environment({f,place='village',drift=0,storm=.5,aurora=1,midnight=0,frozen=0,castle=place==='chasm'?1:0,clock=true,gear=0,children}:SetProps){
 const village=place==='village',tower=place==='tower';
 return <g>
 <VillageDefs night/>
 <defs>
 <Linear id="nightSet" colors={['#080630','#102b75','#436bc5','#a6eaff','#289bf4']}/>
 <Linear id="stormSet" colors={['#020220','#0b0a26','#532477','#7577db']}/>
 <Linear id="fort" colors={['#6eeaff','#304692','#211851']}/>
 <Linear id="pillar" x2={.96} y2={.25} colors={['#322c8c','#2485cf','#64e0ff','#2f52bd','#50abdc']}/>
 <Linear id="court" colors={['#d9faff','#aacff9','#5b80c7','#31458c']}/>
 <Linear id="abyss" colors={['#522d93','#222a70','#0b1039','#090a27']}/>
 {['#62ffe4','#2bff95','#c077ff'].map((c,i)=><Linear key={i} id={`skyCurtain${i}`} colors={[[0,c,0],[.61,c,0],[.95,c,.45],[1,c,.73]]}/>)}
 </defs>
 {tower?<g>
 <rect x={-580} y={-470} width={3050} height={2140} fill="url(#abyss)"/>
 {seq(9).map(i=><g key={i} transform={tr(-478+i*350+drift*.26,0)}>
 <path d="M-125 840V174Q-119 36 0-61Q119 36 125 174V840Z" fill="url(#fort)" stroke="#715081" strokeWidth="28"/>
 <path d="M0 0V840M-129 203H129M-128 467H128" stroke="#222059" strokeWidth="16"/>
 <path d="M-160 0L-132 0 -132 880 -160 880Z" fill="url(#goldEdge)"/>
 </g>)}
 <g opacity=".62">{[[125,366,339],[520,720,186],[1940,135,435],[1561,629,183],[760,-305,492],[921,669,168]].map(([x,y,r],i)=><Gear key={i} x={x+drift*.53} y={y} r={r} angle={(i%2?-1:1)*gear*300/r+i*27}/>)}</g>
 {clock&&<Clock x={1070+drift*.43} y={335} r={475} midnight={midnight} frozen={frozen}/>}
 <path d="M-500 760H2420V1600H-500Z" fill="url(#abyss)"/>
 {seq(17).map(i=><path key={i} d={`M${i*149-270} 760L${i*330-1710} 1480`} stroke="#a887a4" strokeWidth={4} opacity=".33"/>)}
 <path d="M-500 760H2490M-500 793H2490" stroke="url(#goldEdge)" strokeWidth="11"/>
 <Glow x={983} y={747} r={1173} sy={.53} kind="warm" opacity={.35}/>
 </g>:<>
 <Sky f={f} drift={drift} storm={storm} aurora={aurora}/>
 <g data-plane="sky-and-architecture"><Vista25D f={f} drift={drift} storm={storm} aurora={aurora} depth={place==='wall'?.39:.80}/></g>
 {castle>0&&<g opacity={castle}><Castle x={(village?1050:1380)+drift*.46} y={village?678:646} f={f} s={village?.78:.94}/></g>}
 {children}
 {village&&<>
 <g transform={tr(drift*.56,0)}>
 {seq(45).map(i=><use key={i} href="#firDistant" transform={tr(i*60-349,759,.65+noise(i)*.91)} fill={i%2?'#182e69':'#1e4675'}/>)}
 {clock&&<ClockTower x={1430} y={415} s={1.05} frozen={frozen} midnight={midnight}/>}
 {[-130,139,389,642,926,1192,1650,1919,2166].map((x,i)=><g key={i} transform={tr(x,739,1+noise(i)*.51)}><Cabin f={f} night style={i}/></g>)}
 <rect x={-440} y={417} width={2830} height={324} fill="#211357" opacity={.35*storm}/>
 </g>
 </>}
 {place==='wall'&&<g transform={tr(drift*.53,0)}>{seq(24).map(i=><IcePillar key={i} x={i*125-450} y={848} w={143+noise(i)*84} h={300+noise(i,7)*620} lean={(noise(i,9)-.5)*18}/>)}
 <path d="M-350 827H2240V310L1620 421 1030 376 730 586 375 533 -350 610Z" fill="#193574" opacity=".54"/></g>}
 {(village||place==='wall')?<g>
 <path d="M-540 644 Q504 780 1212 740T2550 655V1480H-540Z" fill="url(#court)"/>
 {seq(50).map(i=><ellipse key={i} cx={noise(i)*2880-500+drift*.95} cy={756+430*noise(i,41)} rx={23+118*noise(i,81)} ry={1+noise(i,28)*6} fill="#fff" opacity=".27"/>)}
 {village&&[-10,267,1820,2034].map((x,i)=><g key={i} transform={tr(x+drift*.8,814+i%2*53,1.25+noise(i)*.81)}><DecoratedSpruce f={f} seed={i+10}/></g>)}
 <path d="M-480 857Q5 919 549 1228H-480ZM2250 829Q1723 893 1260 1227H2250Z" fill="#c7efff"/>
 </g>:<>
 <path d="M-500 603Q940 710 2500 563V1560H-500Z" fill="url(#abyss)"/>
 <Glow x={893} y={932} r={1354} kind="violet" opacity={.41} sy={.39}/>
 {place==='bridge'?<g transform={tr(drift*.84,0)}>
 <path d="M-623 144Q950 1237 2480 144M-623 180Q950 1273 2480 180" stroke="#394a87" strokeWidth={17} fill="none"/>
 {seq(21).map(i=>{const x=i*142-456,y=696-(950-x)**2*.00045;return <g key={i} transform={tr(x,0)}><path d={`M0 ${y}V870`} stroke="#4287c8" strokeWidth={13}/><circle cy={y} r={14} fill="#a5faff"/></g>})}
 <path d="M-642 777H2530V940H-642Z" fill="url(#court)"/><path d="M-642 940H2530V1014H-642Z" fill="url(#fort)" stroke="#8adcff" strokeWidth={9}/>
 {seq(27).map(i=><path key={i} transform={tr(i*130-610,0)} d={`M0 777L${(i-12)*13} 940l-28 0 33 ${70+noise(i)*143} 19 -143Z`} fill="url(#facet)" stroke="#437ae0" strokeWidth="4"/>)}
 </g>:<g transform={tr(drift*.8,0)}>{[-1,1].map(sign=><g key={sign} transform={tr(960,0,sign,1)}>
 <path d="M492 830L690 724 1270 620 1620 1197 680 1283Z" fill="url(#pillar)"/>
 <path d="M492 830L690 724 1440 686 1440 831 848 844 702 873Z" fill="url(#court)" stroke="#dbffff" strokeWidth="6"/>
 {seq(8).map(i=><path key={i} transform={tr(525+i*109,841)} d={`M0 0L53 ${136+noise(i)*307} 90 0Z`} fill="url(#facet)" opacity=".73"/>)}
 </g>)}</g>}
 </>}
 </>}
 <Floor25D place={place} drift={drift} warm={tower?.61:midnight*.93}/>
 </g>
}

