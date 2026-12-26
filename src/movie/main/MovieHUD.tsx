import {fit} from '../components/RollFonts';
import {teams} from '../data';
import {pupil,Emblem} from './Cast';
import {pulse,ramp,pop,mod} from './MovieCamera';
import {tr} from '../../components/Ink';
import {Flare} from './VfxPrimitives';
import {clockAt,HUD_GONE} from './MovieTiming';

export const beats = [
 {unit:'1A',at:1050,cast:[31,1,35]}, {unit:'1B',at:1325,cast:[3,19]},
 {unit:'1C',at:1500,cast:[16,7]}, {unit:'1D',at:1710,cast:[28,24,12]},
 {unit:'2A',at:1950,cast:[4,14,6]}, {unit:'2B',at:2390,cast:[33,37]}, {unit:'2C',at:2550,cast:[2,5,22,26]},
 {unit:'3A',at:2850,cast:[18,21,17]}, {unit:'3B',at:3150,cast:[34,8,29]}, {unit:'3C',at:3450,cast:[11,10,32]},
 {unit:'4A',at:3750,cast:[15,30]}, {unit:'4B',at:4200,cast:[20,23,25]}, {unit:'4C',at:4350,cast:[9,13,36,27]},
];
export function CountdownHUD({time,danger=false,gold=false,f,x=1740,y=84,s=1,stalled=false}:{time:string;danger?:boolean;gold?:boolean;f:number;x?:number;y?:number;s?:number;stalled?:boolean}){
 const tick=pulse(mod(f,24),5,5),color=danger?'#ff516c':gold?'#ffd16e':'#9fedff';
 return <g transform={tr(x,y,s*(1+(danger?.049*tick:0)))} data-countdown={time}>
 <path d="M-123-26L-105-44H124V22L103 44H-123Z" fill={danger?'#380d27':'#091a3e'} stroke={color} strokeWidth="4" opacity=".94"/>
 <path d="M-110 30H-61M55-30H110" stroke={color} strokeWidth="3"/>
 {danger?<path d="M-117 0H-101L-94-11 -86 12 -78-22 -70 0H-61" fill="none" stroke={color} strokeWidth="4"/>:
 <use href="#crystal" color={color} transform={tr(-86,0,23)}/>}
 <text x="24" y="18" fill={danger?'#ffd7c9':'white'} textAnchor="middle" fontSize={time.length>5?35:51} fontWeight="900" style={{fontVariantNumeric:'tabular-nums'}}>{time}</text>
 {stalled&&<text y={71} textAnchor="middle" fill="#ffd0d4" fontSize={20} fontWeight={900} letterSpacing="3">ĐỒNG HỒ KẸT</text>}
 </g>;
}
export function SubtitleBar({text,y=990,opacity=1}:{text:string;y?:number;opacity?:number}){
 const lines=text.split('\n');
 const h=lines.length*56+34;
 return <g transform={tr(960,y)} opacity={opacity}>
 <path d={`M-908 ${-h/2}H926L892 ${h/2}H-935Z`} fill="#040e2f" opacity=".9"/>
 <path d={`M-908 ${-h/2}H-637 M655 ${h/2}H892`} stroke="#ffd675" strokeWidth="4"/>
 {lines.map((line,i)=><text key={line} y={15+56*(i-(lines.length-1)/2)} fontSize={Math.min(42,Math.floor(2940/line.length))} textAnchor="middle" fill="#fff9ed" fontWeight="800">{line}</text>)}
 </g>
}
const accents=['#ffaf59','#ffdc62','#69eaff','#6effbc'];
export function AnimeCutIn({f}:{f:number}){
 const index=beats.filter(b=>b.at<=f).length-1;
 const {unit,cast,at}=beats[index],end=beats[index+1]?.at??4650;
 const t=f-at,team=teams[Number(unit[0])-1],accent=accents[team.teamId-1],width=Math.min(618,1784/cast.length);
 const title=team.name.split('—')[1].trim().toLocaleUpperCase('vi');
 return <g data-unit={unit}>
 <g transform={tr(53,30,.89)}>
 <path d="M0 0H501L476 67H0Z" fill="#081937" stroke={accent} strokeWidth={2.5}/>
 <path d="M0 0H106L82 67H0Z" fill={accent}/>
 <text x={46} y={45} textAnchor="middle" fontWeight={900} fontSize={32} fill="#101732">{unit}</text>
 <text x={285} y={43} textAnchor="middle" fontWeight={900} fontSize={fit(title,26,359)} fill="#f8fbff">{title}</text>
 </g>

 {cast.map((n,i)=>{
 const age=t-3*i,show=pop(age,14),leave=ramp(age,103,116);
 const person=pupil(n);
 const sweep=ramp(age,6,34);
 return <g key={n} data-credit={person.id} transform={tr(960+(i-cast.length/2)*width+32*(show-1),966+133*(1-show)+153*leave)} opacity={ramp(age,0,9)*(1-leave)}>
 <path d={`M25 4H${width+7}L${width-25} 102H-7Z`} fill="#051025" opacity=".48"/>
 <path d={`M25 0H${width+7}L${width-25} 101H-7Z`} fill="#0a1c41" fillOpacity=".96" stroke={accent} strokeWidth="2.5"/>
 <path d="M27 2H88L55 99H-3Z" fill={team.themeColor} opacity=".65"/>
 <path d={`M33 0H${width-5}`} stroke={accent} strokeWidth={6}/>
 <Emblem f={t} n={n} x={52} y={57} s={.64}/>
 <text x={(width+66)/2} y={40} textAnchor="middle" fill="#fff" fontWeight={900} fontSize={fit(person.fullName,width<470?28:34,width-131)}>{person.fullName}</text>
 <text x={(width+56)/2} y={77} textAnchor="middle" fill={accent} fontWeight={800} fontSize={fit(person.battleRole,width<470?25:30,width-126,800)}>{person.battleRole}</text>
 {sweep<1&&<Flare x={30+sweep*(width-55)} y={2} r={19} opacity={Math.sin(sweep*Math.PI)}/>}
 </g>
 })}
 </g>
}


export function MovieHUD({f}:{f:number}){
 const c=clockAt(f);
 if(!c)return null;
 const gold=c.mode==='gold',mini=c.mode==='mini'||c.mode==='stalled';
 return <g data-clock-mode={c.mode}>
   <g opacity={gold?1-ramp(f,6660,HUD_GONE):1}><CountdownHUD f={f} time={c.time} gold={gold} danger={c.mode==='danger'} stalled={c.mode==='stalled'} x={1760} y={77} s={mini?.95:1}/></g>
   {c.mode==='mini'&&<AnimeCutIn f={f}/>}
 </g>;
}
