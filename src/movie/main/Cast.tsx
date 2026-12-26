import {Hair} from '../components/CharacterArt';
import {Signature} from '../components/Signature';
import {students,teacher} from '../data';
import raw from '../../data/class11a1.json';
import {SnowFriend} from '../../components/WinterScene';
import {Linear,tr,turn,starPath} from '../../components/Ink';
import {Glow,Flare} from './VfxPrimitives';
import {depthOf} from './Stage25D';
import {pulse,mod,ramp,seq,mix,noise} from './MovieCamera';

const ink='#142442', rim='#e3f7ff',tones=['#211b2d','#382231','#40271f','#17223a','#43282d'];
const shine='M0-24 4-5 23 0 4 5 0 24-4 5-23 0-4-5Z';
const byNumber=new Map(students.map(s=>[s.stt,s]));
export const pupil=(n:number)=>{
 const s=byNumber.get(n);if(!s)throw Error('No student '+n);return s;
};
export const CastDefs=()=><defs>
 <Linear id="actorRim" x2={1} y2={.16} colors={[[0,'#88dcff',.9],[.28,'#589fe7',.27],[.66,'#ead7ad',.22],[1,'#ffdd85',.99]]}/>
 <Linear id="mainCoat" x2={.9} colors={[[0,'#fff',.35],[.48,'#fff',0],[1,'#03172e',.34]]}/>
 <Linear id="kingCape" x2={.36} colors={['#80f1ff','#3276d9','#312987','#10113d']}/>
 <Linear id="kingEclipse" x2={.56} colors={['#9d5dd5','#501460','#170e3d','#030b23']}/>
 <Linear id="cageGlass" x2={1} y2={.4} colors={[[0,'#caffff',.8],[.26,'#8beaff',.23],[.45,'#e5ffff',.04],[.77,'#59d5ff',.2],[1,'#abebff',.85]]}/>
 <radialGradient id="prop-glow"><stop stopColor="#fff"/><stop offset=".56" stopColor="#62ebff" stopOpacity=".52"/><stop offset="1" stopColor="#62ebff" stopOpacity="0"/></radialGradient>
</defs>;
type At={f:number;x:number;y:number;s?:number;angle?:number;flip?:boolean};
export const Emblem=({n,x,y,s=1,angle=0,f}:At&{n:number})=><g transform={tr(x,y,s)+turn(angle)+tr(-432,-410)}><Signature name={pupil(n).appearance.prop} f={f}/></g>;
type Pose='idle'|'attack'|'run'|'cheer'|'down'|'jump'|'guard'|'cast'|'typing'|'kneel';
type Mood='happy'|'determined'|'hurt'|'surprised'|'soft';
type Rig=At&{pose?:Pose;expression?:Mood;glint?:number;prop?:boolean;left?:number;right?:number;squash?:number;gaze?:number;scarf?:boolean;hasScarf?:boolean;hope?:number;shadow?:boolean;profile?:number;depth?:number;compact?:boolean;grip?:boolean};
export const Actor=(props:Rig&{n:number})=><Figure {...props}/>;
export const TeacherMai=(props:Rig)=><Figure expression="soft" {...props} n={0}/>;
export const Snowman=({x,y,s=1,f,angle=0,flip=false}:At)=><g transform={tr(x,y,flip?-s:s,s)+turn(angle)}><SnowFriend f={f+140}/></g>;

// All pivots are in the roll artist's 500 × 680 coordinate system.
function Figure({n,x,y,s=1,f,flip=false,angle=0,pose='idle',expression='determined',glint:flash=0,prop=false,left,right,squash=1,gaze:look,scarf=true,hasScarf=scarf,hope=0,shadow=true,profile,depth,compact=false,grip}:Rig&{n:number}){
 const student=n?pupil(n):null;
 const v=n||39,m=student?.appearance??{...teacher.appearance,coatColor:teacher.appearance.outfitColor,mask:false,prop:''};
 const hair=n?tones[n%5]:teacher.appearance.hairColor,female=!n||student?.gender==='female';
 const down=pose==='down',run=pose==='run',cheer=pose==='cheer',attack=pose==='attack';
 const smile=expression==='happy',determined=expression==='determined',hurt=expression==='hurt',surprise=expression==='surprised';
 const time=f*.14+v*2.4,breath=Math.sin(time),step=Math.sin(f*.45+v),zoom=m.heightScale;
 const blink=pulse(mod(f+13*v,92+v%41),62,2.9);
 const glint=Math.max(flash,pulse(mod(f+v*7,128),64,5));
 const gaze=look??(attack||run?6:2.5*Math.sin(f*.066+v)), wind=(run?29:14)*Math.sin(f*.23+v);
 const hp={kind:m.hairStyle,hair,sway:wind*.53,tie:m.scarfColor};
 const asym=Math.sin(v*2.39996), secondary=Math.sin(v*1.439);
 const hazed=depth??(s<.72?depthOf(y):0);
 const yaw=profile??(compact?0:run?.59:attack?.44:pose==='cast'?.36:pose==='typing'?.5:asym*.18);
 const tilt=(down?14:attack?-6:smile?(v%2?5:-6):!n?-4:0)+2.3*Math.sin(time*.81);
 const lift=down?0:run?-15*Math.abs(step):cheer?-8*(1+breath):3*breath;
 const arm=(side:number)=>{
 const base={idle:12,attack:side>0?76:24,run:20-side*step*57,cheer:112+11*Math.sin(f*.27+side+v),down:5,jump:side>0?119:70,guard:side>0?77:58,cast:83+13*Math.sin(time+side),typing:38+5*Math.sin(f*.64+side),kneel:18}[pose];
 const a=(side>0?right:left)??(base+breath*4+(side>0?asym:secondary)*(cheer?23:18)+(cheer&&side<0?-42:0)+glint*(side<0&&m.glasses&&!cheer?92:0));
 const bend=pose==='typing'?62:down?48:run?35+30*side*step:attack?12+22*(1-side):pose==='guard'?47+12*asym:16+side*secondary*12;
 const closed=grip??(prop||attack||run||down||pose==='guard'||(v+side)%3===0);
 const handColor=!n?'#ffcead':m.prop==='heavy_gloves'?'#ad2645':'#263959';
 return <g transform={tr(250+side*(compact?60:79),379+asym*side*9,side,1)+turn(-a)}>
 <path d="M-23 8Q-25-31 22-24Q46-18 44 16L42 70Q22 90-10 72Z" stroke={ink} fill={m.coatColor} strokeWidth="6"/>
 <path d="M-22 11Q-25-26 14-25L36-15M41 24L39 64Q29 77 14 77" stroke="url(#actorRim)" strokeWidth="6" fill="none"/>
 <g transform={tr(17,65)+turn(-bend)}>
 <path d="M-25 0Q0-20 25 0L30 55-25 58Z" fill={m.coatColor} stroke={ink} strokeWidth="6"/>
 <path d="M-25 44L27 40 32 64-21 69Z" fill={rim} stroke={ink} strokeWidth="5"/>
 <path d={closed?'M-15 57Q-24 65-18 86Q-16 96 7 94Q27 92 30 77L27 65Q21 57 8 62L1 56Z':'M-17 59Q-24 76-15 89Q-9 99 8 97Q21 97 27 85L31 74Q32 68 27 68L20 77L22 65Q22 61 18 62L13 73L13 61Q11 56 7 59L3 71L0 61Q-4 55-7 58L-10 73L-14 58Z'} fill={handColor} stroke={ink} strokeWidth="4" strokeLinejoin="round"/>
 {prop&&n!==0&&side>0&&<g transform={tr(5,76)+turn(a+bend)+tr(-432,-410)}><Signature name={m.prop} f={f}/></g>}
 {closed&&<path d="M-16 70Q-7 61 4 74L11 79Q8 87-1 83M10 65l5 7m2-9 5 6" fill="none" stroke={n?'#8294b7':'#a25a4c'} strokeWidth="3.2" strokeLinecap="round"/>}
 </g></g>
 };
 return <g data-actor={student?.id??teacher.id} data-pose={pose} data-mood={expression} transform={tr(x,y)}>
 {shadow&&pose!=='jump'&&<g data-contact-shadow="">
 <ellipse cx={down?asym*41*s:0} rx={(down?328:208)*s} ry={(down?39:27)*s} opacity={.95-hazed*.33} fill="url(#stageShadow)"/>
 {[-1,1].map(side=><ellipse key={side} cx={side*(49+12*asym)*s} cy={-4*s} rx={(down?118:73)*s} ry={15*s} fill="url(#stageShadow)"/>)}
 </g>}
 {down&&seq(9).map(i=><ellipse key={i} cx={(i-4)*62*s} cy={(i%3-1)*13*s} rx={(9+i%4*3)*s} ry={4*s} fill="#def5ff" opacity={.8}/>)}
 <g transform={tr(0,down?(-112-18*Math.abs(asym))*s:pose==='kneel'?92*s:0)+turn(angle+(down?(v%2?1:-1)*(69+v%19):0))+tr(0,0,(flip?-s:s)*(compact?.84:1)/Math.sqrt(squash),s*squash*zoom)+tr(-250,-636)}>
 {[-1,1].map(side=><g key={side} transform={tr(250,down?50:0,side,1)+turn(down?-49+side*20:run?side*38*step-9:pose==='jump'?side*30-22:pose==='kneel'?side*31-25:attack?-16+asym*side*19:-7+asym*side*16,40,520)}>
 <path d="M8 492H75L74 563H12Z" fill="#314562" stroke={ink} strokeWidth="6"/>
 <g transform={turn(run?31*Math.max(0,side*step):pose==='kneel'?49:down?42:pose==='jump'?27:8+side*asym*8,41,554)}><path d="M12 551H74L78 609H13Z" fill="#314562" stroke={ink} strokeWidth="6"/>
 <path d="M18 579H74L88 592 103 612 99 632Q60 642 9 630Z" fill={ink} stroke={rim} strokeWidth="5" strokeLinejoin="round"/>
 <path d="M18 618H95M25 594H64" fill="none" stroke="#7d9ebd" strokeWidth="6" strokeLinecap="round"/>
 </g></g>)}
 <g transform={tr(0,lift)+turn(down?15:run?10+asym*5:attack?5+asym*9:asym*4,250,515)}>
 <Hair {...hp} back/>
 <path d="M219 311Q247 335 281 309L284 368Q250 389 217 360Z" fill="#dc987c" stroke={ink} strokeWidth="5"/>
 {hasScarf&&<g transform={turn(run?86:attack?57:wind*.41,309,364)}>
 <path d={`M312 367Q362 407 390 ${449+wind}L${416+wind} 498 360 519Q350 445 289 395Z`} fill={m.scarfColor} stroke={ink} strokeWidth="5"/>
 <path d={`M358 492L${403+wind} 475`} stroke="#fff7cb" strokeWidth="9"/>
 </g>}
 <path d="M155 354Q250 303 345 354L363 522Q250 558 137 522Z" fill={m.coatColor} stroke={ink} strokeWidth="7"/>
 <path d="M155 354Q250 303 345 354L363 522Q250 558 137 522Z" fill="url(#mainCoat)" stroke="url(#actorRim)" strokeWidth={compact?5:7}/>
 {hazed>.01&&<path d="M155 354Q250 303 345 354L363 522Q250 558 137 522Z" fill="#7cc4ff" opacity={hazed*.25}/>}
 <path d="M141 514Q250 547 359 514M250 373V528" stroke={rim} strokeWidth="12" fill="none"/>
 <path d="M160 479 194 463M306 463 340 479" stroke={ink} strokeWidth="8" opacity=".5" strokeLinecap="round"/>
 {[417,452,487].map(cy=><circle key={cy} cx="250" cy={cy} r="8" fill="#ffc841" stroke="#835021" strokeWidth="2.5"/>)}
 {hope<.01&&<>{arm(1)}{arm(-1)}</>}
 <g transform={tr(250+yaw*24,335,1-Math.abs(yaw)*.18,1/Math.pow(zoom,.48))+turn(tilt)+tr(-250,-335)}>
 {[119, 381].map((x) => (
              <ellipse key={x} cx={x} cy="221" rx="25" ry="32" fill="#f2a27e" stroke={ink} strokeWidth="5" />
            ))}
            <path
              d={yaw>.34?'M119 193Q123 71 251 68Q374 76 381 188Q380 215 395 236Q396 241 376 250Q362 326 268 343Q153 332 130 251Z':'M119 193Q119 70 250 68Q381 70 381 193L370 252Q354 327 250 343Q146 327 130 252Z'}
              fill="#ffd5b9"
              stroke={ink}
              strokeWidth="5"
            />
            <path d="M134 235Q163 365 307 321Q181 380 134 235" fill="#f09c82" opacity=".72" />
            <Hair {...hp} back={false} />
            {[-1, 1].map((s) => (
              <g key={s} transform={`translate(${250 + s * 54+20*yaw} 216) scale(${s*(1-Math.abs(yaw)*(s>0?.14:.48))} 1)`}>
                <ellipse cx="33" cy="40" rx="19" ry="9" fill="#ef6680" opacity=".42" />
                <path
                  d={surprise?'M-20-47Q0-65 22-52':hurt?'M-23-54Q-12-31 25-35':determined ? 'M-26-32Q4-39 24-49' : 'M-22-39Q0-51 23-41'}
                  fill="none"
                  stroke={hair}
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                {hurt || (smile && v%3===1) ? <path d={hurt?'M-21 0L20-12M-21 0L20 9':'M-22 4Q0-23 24 4'} stroke={ink} strokeWidth={8} strokeLinecap="round" fill="none"/> : <g transform={`scale(1 ${Math.max(0.06, 1 - blink)})`}>
                  <ellipse rx="30" ry="34" fill="#fff" />
                  <ellipse
                    rx="20"
                    ry="28"
                    cy="2"
                    cx={-3+s*gaze}
                    fill={['#316489', '#80412c', '#18565c', '#453b77'][v % 4]}
                  />
                  <ellipse rx="12" ry="21" cy="-2" cx={-3+s*gaze} fill="#13213a" />
                  <circle r="7.5" cx={-10+s*gaze} cy="-11" fill="#fff" />
                  <circle r="4" cx="5" cy="14" fill="#aff6ff" />
                  <path
                    d="M-28-10Q-11-42 26-25L32-19"
                    fill="none"
                    stroke={hair}
                    strokeWidth={female ? 8 : 5}
                    strokeLinecap="round"
                  />
                  {female && <path d="M18-26L38-33 28-18Z" fill={hair} />}
                </g>}
              </g>
            ))}
            {m.mask ? (
              <g fill="none" stroke="#edffff" strokeWidth="5">
                <path d="M163 260 127 234M337 260 373 234" />
                <path
                  d="M158 258Q250 240 342 258L325 300Q251 349 175 300Z"
                  stroke={ink}
                  strokeWidth="4"
                  fill="#49bcdf"
                />
                <path d="M176 269Q250 286 324 269M181 284Q250 305 319 284" />
              </g>
            ) : surprise ? <ellipse cx="250" cy="286" rx="17" ry="22" fill="#8c2b42" stroke="#63213a" strokeWidth="4"/> : hurt ? <path d="M226 293Q250 269 277 290" fill="none" stroke="#873537" strokeWidth="7" strokeLinecap="round"/> : smile ? (
              <>
                <path
                  d="M214 277Q246 285 286 277Q250 342 214 277Z"
                  fill="#9d3143"
                  stroke="#772b38"
                  strokeWidth="4"
                />
                <path d="M236 299Q250 293 264 299" stroke="#f78b89" strokeWidth="8" />
              </>
            ) : (
              <path
                d={determined ? 'M228 282Q254 294 275 273' : 'M222 278Q250 303 278 278'}
                fill="none"
                stroke="#963f46"
                strokeWidth="6"
                strokeLinecap="round"
              />
            )}
            {m.glasses && (
              <g transform={`translate(0 ${-4 * glint})`} stroke={ink} strokeWidth="7" fill="none">
                {[154, 260].map((x) => (
                  <g key={x}>
                    <rect x={x} y="184" width="86" height="65" rx={v % 2 ? 18 : 28} />
                    <path
                      d={`M${x + 12} 215l19-23h14l-30 36Z`}
                      stroke="none"
                      fill="#fff"
                      opacity={0.22 + 0.69 * glint}
                    />
                  </g>
                ))}
                <path d="M240 209Q250 202 260 209M154 208 135 196M346 208 365 196" />
                <path
                  d={shine}
                  fill="#fff"
                  stroke="#a8efff"
                  strokeWidth="2"
                  transform={`translate(${300 + 38 * glint} 190) scale(${glint * 1.35})`}
                />
              </g>
            )}

 </g>
 {hasScarf&&<g>
 <path d="M152 337Q251 366 348 337L340 389Q250 420 160 389Z" fill={m.scarfColor} stroke={ink} strokeWidth="5" strokeLinejoin="round"/>
 <path d="M163 351Q250 380 338 350" fill="none" stroke="#fff" strokeWidth="7" opacity=".49"/>
 <path d="M165 382Q248 407 337 378" fill="none" stroke="#25173d" strokeWidth="6" opacity=".17"/></g>}
 {hope>=.01&&[-1,1].map(side=><g key={side} transform={tr(250,380,side,1)+turn(37*(1-hope),90,30)}>
 <path d="M105-4Q156 102 21 83L24 31 58 27 68 5" fill={m.coatColor} stroke={ink} strokeWidth={6}/>
 <path d="M39 21V89" stroke={rim} strokeWidth="15"/>
 <path d="M31 56Q-1 78 0 39L6-4Q16-12 18 9Q39-19 42 2L49 26Q54 53 31 56" fill="#ffcfab" stroke={ink} strokeWidth="5"/>
 </g>)}
 </g></g></g>
}

export function Scarf({x,y,s=1,angle=0,f}:At){
 const w=27*Math.sin(f*.094),tail=47*Math.sin(.12*f+1);
 const d=`M-197 ${tail} Q-124 ${-88+w} -18 ${-6+w}Q86 ${74-w} 176 ${-26+tail}`;
 return <g transform={tr(x,y,s)+turn(angle)} fill="none">
 <path d={d} stroke="#9c552d" strokeWidth="65"/><path d={d} stroke={teacher.appearance.scarfColor} strokeWidth="57"/>
 <path d={d} transform={tr(0,-10)} stroke="#fff8d3" strokeWidth="10"/>
 {seq(6).map(i=><path key={i} d={`M${158+i*7} ${-48+tail+i*7}l22 -20 M${-215+i*7} ${tail-15+i*6}l-16 27`} stroke="#ffc458" strokeWidth="5"/>)}
 </g>
}

export function IceCrystalCage({x,y,s=1,angle=0,f,crackProgress=0,seal=1,hope=0,scarf=false}:At&{crackProgress?:number;seal?:number;hope?:number;scarf?:boolean}){
 const outline="M0-425L187-334 290-129 247 236 0 425 -247 236 -290-129 -187-334Z";
 return <g transform={tr(x,y,s)+turn(angle)}>
 <Glow x={0} y={0} r={613} sy={1.27} kind="skyblue" opacity={seal}/>
 <path d={outline} fill="#183581" fillOpacity={.66*seal} stroke="#9afcff" strokeWidth={12*seal}/>
 <Glow x={0} y={-78} r={310} opacity={.56+hope*.4} kind={hope>.2?'warm':'ice'}/>
 <TeacherMai f={f} x={0} y={273} s={.85} shadow={false} scarf={scarf} hope={hope} pose="idle" expression={hope>.12?'soft':'surprised'}/>
 <g opacity={seal}><path d={outline} fill="url(#cageGlass)" stroke="#d7ffff" strokeWidth="6"/>
 {[-1,1].map(d=><g key={d} transform={tr((1-seal)*d*252,0,d,1)}>
 <path d="M0-425L187-334 290-129 247 236 0 425 166 190 206-134 157-268Z" fill="url(#facet)" opacity=".67" stroke="#fff" strokeWidth="5"/>
 <path d="M0-425L187-334 157-268 0-318ZM247 236L166 190 290-129 206-134 187-334M0 425L0 323 166 190" fill="#29b4f5" fillOpacity=".36" stroke="#ceffff" strokeWidth="4"/>
 <path d="M152-237L204-138 171 53 169-145ZM-5 384L73 291 174 214Z" fill="#fff" opacity=".65"/>
 <Flare x={d===1?198:243} y={d===1?-304:225} r={31+15*Math.sin(f*.16+d)}/>
 </g>)}
 {crackProgress>0&&seq(9).map(i=><g key={i} transform={tr(0,78)+turn(i*40-12)} fill="none" strokeLinejoin="bevel">
 {[10,4].map((w,k)=><path key={k} d={`M0 0L41 ${-20+noise(i)*39} 72 11 91-12 140 7 174-28 230 6 261-27M91-12L108-54 143-66`} stroke={k?'#fff':'#225ca2'} strokeWidth={w} pathLength="1" strokeDasharray={`${crackProgress*(i%2?.7:1)} 2`}/> )}
 </g>)}</g>
 {hope>0&&<Flare x={0} y={78} r={hope*(67+7*Math.sin(f*.21))} kind="warm"/>}
 </g>
}

export function FrostKing({x,y,f,s=1,phase=1,strike=0,angle=0,flip=false}:At&{phase?:1|2;strike?:number}){
 const dark=phase===2, boss=raw.boss, color=dark?boss.palette.phase2Glow:boss.palette.ice;
 const coat=dark?'url(#kingEclipse)':'url(#kingCape)',edge=dark?'#e487ff':'#acfcff';
 const wind=Math.sin(f*.11),float=Math.sin(f*.12)*9+strike*28;
 return <g transform={tr(x,y,flip?-s:s,s)+turn(angle)} data-form={boss.forms[phase-1]}>
 <ellipse rx="353" ry="46" fill="#100932" opacity=".45"/>
 <Glow x={0} y={-390} r={670} kind={dark?'violet':'skyblue'}/>
 <g transform={tr(0,float)}>
 {[-1,1].map(side=><g key={side} transform={tr(0,0,side,1)}>
 {dark&&seq(6).map(i=><path key={i} transform={tr(72,-391)+turn(i*15+6*wind)} d={`M-19 132Q131-101 ${311-i*24} -379L215-16 67 120Z`} fill={i%2?'#271438':'#421645'} stroke={i%2?'#834cab':color} strokeWidth="5"/>)}
 <path d={`M99-471Q256-349 266-236Q317 ${-120+wind*38} ${416+side*wind*24} -29L313-66 330 1 174-64 71-15 -41-336Z`} fill={coat} stroke={edge} strokeWidth="7"/>
 <path d={`M133-329L260-60 230-178 317-95Q${244+wind*24}-279 133-329Z`} fill={edge} opacity=".28"/>
 </g>)}
 <path d="M-171-441L-85-478H85L171-441 107-245 204-39 0 11 -204-39 -107-245Z" fill={boss.palette.primary} stroke={edge} strokeWidth="8"/>
 {[-1,1].map(side=><g key={side} transform={tr(0,0,side,1)}>
 <path d="M0-6L116-281 170-47 117-92 94-51 73-68 48-17Z" fill={coat} stroke={edge} strokeWidth="5"/>
 <path d="M0-404L140-425 97-303 0-221Z" fill={coat} stroke={edge} strokeWidth="6"/>
 <path d="M0-292L91-344 69-307Z" fill={edge}/>
 <path d="M0-414L77-528 154-480 253-554 221-465 294-488 196-347 109-375Z" fill={coat} stroke={edge} strokeWidth="7"/>
 <path d="M114-475L228-530 192-443 256-471 198-392Z" fill={edge} opacity=".72"/>
 <path d="M145-370Q188-299 223-302L274-384 318-342 274-227Q168-181 125-284Z" fill={coat} stroke={edge} strokeWidth="7"/>
 </g>)}
 <path d="M-152-623Q0-809 152-623L136-459 75-418 0-363 -75-418 -136-459Z" fill="#070e29" stroke={edge} strokeWidth="7"/>
 {[-1,1].map(side=><g key={side} transform={tr(0,0,side,1)}>
 <path d="M0-613L111-647 168-614 153-502 107-438 132-525 109-555 54-544Z" fill={coat} stroke={edge} strokeWidth="5"/>
 <Glow x={63} y={-531} r={103+wind*13} sy={.68} kind={dark?'rose':'ice'}/>
 <path d="M17-524L109-553 81-510 43-506Z" fill={color} stroke={dark?'#ff828d':'#bafcff'} strokeWidth="5"/>
 <path d="M32-523L86-537 61-518Z" fill="white"/>
 <path d="M7-444L45-472 102-481 54-446 0-410Z" fill={coat} stroke={edge} strokeWidth="4"/>
 </g>)}
 <path d="M-146-591L-211-750 -91-667 -74-742 -40-697 0-824 40-697 74-742 91-667 211-750 146-591 0-556Z" fill={dark?'url(#kingEclipse)':'url(#facet)'} stroke={edge} strokeWidth="7"/>
 <path d="M0-762L57-634 0-551 -57-634Z" fill={coat} stroke={edge} strokeWidth="7"/>
 {[[-631,42],[-379,68]].map(([cy,r],i)=><g key={i} transform={tr(0,cy)}>
 <Glow x={0} y={0} r={r*2} kind={dark?'rose':'ice'}/>
 <path d={starPath(r,.64)} fill={color} stroke={edge} strokeWidth={6}/><use href="#glint" transform={tr(0,0,r*.68)} fill="#fff"/>
 </g>)}
 <g transform={tr(286,-317-100*(1-strike)+wind*11)+turn(-7+strike*7)}>
 <path d="M0 296V-305" stroke="#15113f" strokeWidth={35} strokeLinecap="round"/>
 <path d="M0 307V-305" stroke="url(#facet)" strokeWidth={21}/>
 <path d="M0-207L-95-334 -39-313 0-431 39-313 95-334Z" fill={coat} stroke={edge} strokeWidth={6}/>
 <Glow x={0} y={-319} r={110+strike*84} kind={dark?'rose':'ice'}/>
 <use href="#crystal" transform={tr(0,-315,72)+turn(f*.94)} color="#fff"/>
 </g>
 {[-1,1].map(side=><g key={side} transform={tr(side*285,-322,side,1)}>
 <path d="M-44 14L-55-29 -25-68 43-61 62-28 49 32 10 46Z" fill="#17204a" stroke={edge} strokeWidth="7"/>
 <path d="M-27-24L-18 9M-1-30L8 6M26-31L35 1" stroke={edge} strokeWidth="6"/></g>)}
 </g></g>
}

