import {students} from '../data';
import {Actor,TeacherMai,Snowman,Scarf} from './Cast';
import {Environment,Clock} from './Environments';
import {ramp,seq,noise,mix,pulse} from './MovieCamera';
import {Snow,Firework,Flash,Flare} from './VfxPrimitives';

const shutter=810, card=840, handoff=520, scale=.245;
const rows=[students.slice(0,13),[...students.slice(13,19),null,...students.slice(19,25)],students.slice(25)];
const poseFrame=shutter-1;
function Group({f,still=false}:{f:number;still?:boolean}){
 return <g data-group-photo={still?'captured':'live'}>
 {rows.flatMap((row,r)=>row.map((student,i)=>{
   const dx=(i-(row.length-1)/2)*133+(r===1?13:r===2?-19:0);
   const end=960+dx,start=f<600?ramp(f,260+i*5+r*10,475+i*5+r*10):1;
   const settle=ramp(f,605+i*3,710+i*3);
   const x=mix(end+Math.sign(dx)*205,end,start),y=736+r*112+Math.abs(dx)*.044*(1-settle);
   if(!student)return <TeacherMai key="mai" x={x} y={y-319*(1-ramp(f,270,430))} s={scale*1.08} f={f}
     hasScarf={f>=handoff} expression="happy" pose="idle" shadow={f>=430}/>;
   return <Actor key={student.id} n={student.stt} x={x} y={y} s={scale} f={f}
     pose={start<1?'run':r===2&&settle>.5?'kneel':settle>.5?'idle':'cheer'} expression="happy"/>;
 }))}
 </g>;
}
function Plaza({f,photo=false}:{f:number;photo?:boolean}){
 return <g>
  <Environment f={f} place="village" storm={0} aurora={1} frozen={1-ramp(f,0,55)} midnight={ramp(f,0,65)} castle={.3} clock={false}/>
  <Clock x={1450} y={405} r={118} frozen={1-ramp(f,0,50)} midnight={ramp(f,0,65)} second={0}/>
  {!photo&&seq(13).map(i=><Firework key={i} x={135+i%6*325+90*Math.sin(i*4)} y={118+i%4*96}
     age={f-i*17-8} color={['#ffe16c','#8efcff','#ff98bd','#bfb1ff','#9fffc2'][i%5]}/>)}
  <path d="M0 699Q960 621 1920 709V1080H0Z" fill="#b9d9f6"/>
  <path d="M0 762Q960 644 1920 764V1080H0Z" fill="#e3eaff"/>
  {seq(22).map(i=><ellipse key={i} cx={noise(i,6)*1920} cy={743+noise(i,18)*320} rx={24+noise(i)*70} ry="3" fill="#abc7e5" opacity=".35"/>)}
  {(photo||f>=260)&&<Group f={f} still={photo}/>}
  {!photo&&f<260&&<><TeacherMai x={973} y={285+f*.55} s={scale*1.08} f={f} hasScarf={false} shadow={false} expression="soft"/>
   <Snowman x={1530} y={935} f={f} s={.62}/><Scarf x={1492} y={876} s={.19} f={f}/></>}
  {!photo&&f>=260&&(()=>{
    const approach=ramp(f,340,490),transfer=ramp(f,495,handoff),t=ramp(f,605,675);
    const x=mix(mix(1530,1081,approach),1770,t),y=mix(952,880,approach);
    return <><Snowman x={x} y={y} f={f} s={.59} flip={f<605}/>
      {f<handoff&&<Scarf x={mix(x-38,973,transfer)} y={mix(y-66,760,transfer)} s={mix(.19,.085,transfer)} f={f}/>}
      {f>=610&&<g transform="translate(1700 927)">
       <path d="M0-80L-43 0M0-80L44 0M0-80V5" stroke="#253658" strokeWidth="8"/>
       <rect x="-42" y="-135" width="90" height="59" rx="8" fill="#263658" stroke="#cde9ff" strokeWidth="3"/>
       <circle cx="0" cy="-105" r="19" fill="#11172e" stroke="#7fa8ce" strokeWidth="5"/>
       <circle cx="29" cy="-121" r="5" fill={f>=720&&f<shutter&&(f-720)%30<19?'#ff4256':'#742330'}/>
       {f>=720&&f<shutter&&<text y="-156" textAnchor="middle" fontSize="42" fontWeight="900" fill="#b71943">{3-Math.floor((f-720)/30)}</text>}
      </g>}
    </>;
  })()}
 </g>;
}
export function Act4Finale({f}:{f:number}){
 const float=7*Math.sin((f-card)*.027),sheen=ramp(f,927,1110);
 return <g>
 <defs>
  <radialGradient id="finale-warm"><stop stopColor="#b65a54"/><stop offset="1" stopColor="#22142d"/></radialGradient>
  <clipPath id="finale-photo"><rect x="258" y="105" width="1404" height="667"/></clipPath>
  <linearGradient id="finale-sheen"><stop stopColor="#fff2ab" stopOpacity="0"/><stop offset=".5" stopColor="#fff2ab" stopOpacity=".34"/><stop offset="1" stopColor="#fff2ab" stopOpacity="0"/></linearGradient>
 </defs>
 {f<card?<><Plaza f={f}/><Snow f={f} count={65} opacity={.62}/><Flash opacity={pulse(f,shutter,4)} color="#fffbed"/></>:<>
  <rect width="1920" height="1080" fill="url(#finale-warm)"/>
  {seq(34).map(i=><circle key={i} cx={noise(i)*1920+19*Math.sin(f*.013+i)} cy={noise(i,44)*1080}
    r={9+noise(i,88)*70} fill={i%2?'#ffb755':'#ffd492'} opacity={.10+.075*Math.sin(f*.039+i)}/>)}
  <g transform={`translate(0 ${float}) rotate(${.48*Math.sin(f*.017)} 960 540)`}>
   <rect x="214" y="77" width="1496" height="921" rx="29" fill="#170e24" opacity=".44"/>
   <rect x="212" y="60" width="1496" height="911" rx="10" fill="#fff8e5" stroke="#eed4a8" strokeWidth="4"/>
   <g clipPath="url(#finale-photo)">
    <g transform="translate(258 -20) scale(.73125)"><Plaza f={poseFrame} photo/></g>
    <path d={`M${-60+1600*sheen} 100h190l-268 680h-190Z`} fill="url(#finale-sheen)"/>
   </g>
   <rect x="258" y="105" width="1404" height="667" fill="none" stroke="#d5b58e" strokeWidth="3"/>
   <text x="960" y="848" fontSize="54" textAnchor="middle" fontWeight="900" fill="#8f213e">MERRY CHRISTMAS 11A1 —</text>
   <text x="960" y="909" fontSize="38" textAnchor="middle" fontWeight="800" fill="#825126">Chúc Cô Mai và cả lớp một mùa Giáng sinh rực rỡ!</text>
  </g>
  <Snow f={f} count={72} opacity={.6} fall={.53}/>
  {seq(8).map(i=><Flare key={i} x={83+i*251} y={140+noise(i,2)*800} r={16*pulse((f+i*21)%149,42,18)} kind="warm"/>)}
 </>}
 </g>;
}
