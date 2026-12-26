import type {ReactNode} from 'react';
import {seq,mod,range,noise,ramp,clamp,mix} from './MovieCamera';
import {Linear,Bloom,SharedDefs} from '../../components/Ink';
export const VfxDefs=()=> <>
<SharedDefs/>
<defs>
  <Bloom id="rose" color="#ffeaef" mid="#ff2864"/>
  <Bloom id="mint" color="#b1fff9" mid="#0dffa6"/>
  <Bloom id="violet" color="#ebbbff" mid="#9e40ff"/>
  <Linear id="facet" x2={.92} y2={.4} colors={['#2a53b5','#94edff','#ffffff','#4edfff','#4548a4']}/>
  <Linear id="goldEdge" x2={.75} y2={.9} colors={['#fffdd1','#ffad44','#fff6ad','#e67221','#ffe087']}/>
  <Linear id="snowPal" x2={.63} y2={.92} colors={['#ffffff','#e6f8ff','#9ec9f4','#77a2ea']}/>
  <Linear id="beamLight" x2={0} y2={1} colors={[[0,'#13bfff',0],[.17,'#1ffaff',.72],[.34,'#ffde5e'],[.45,'#fffacf'],[.55,'#fff'],[.66,'#fffba0'],[.82,'#41faff',.88],[1,'#2fbeff',0]]}/>
  <radialGradient id="edgeShadow"><stop offset=".46" stopColor="#061231" stopOpacity="0"/><stop offset="1" stopColor="#04091e" stopOpacity=".84"/></radialGradient>
</defs></>;
type Point={x:number;y:number};
type Motion={f:number};
export const Glow=({x,y,r,kind='ice',opacity=1,sy=1}:Point&{r:number;kind?:string;opacity?:number;sy?:number})=>
 <ellipse cx={x} cy={y} rx={r} ry={r*sy} fill={`url(#${kind})`} opacity={opacity}/>;
export function Flare({x,y,r,color='#fff',kind='ice',opacity=1}:Point&{r:number;color?:string;kind?:string;opacity?:number}){
 return <g transform={`translate(${x} ${y})`} opacity={opacity}>
 <Glow x={0} y={0} r={r*2.5} kind={kind}/><Glow x={0} y={0} r={r*7} kind={kind} sy={.048}/>
 <use href="#glint" fill={color} transform={`scale(${r*2.5} ${r})`}/></g>;
}
export const Flash=({opacity,color='#f0ffff'}:{opacity:number;color?:string})=>opacity>0?<path d="M-600-600H2520V1680H-600Z" fill={color} opacity={clamp(opacity)}/>:null;
export const Vignette=({opacity=.55}:{opacity?:number})=><rect width={1920} height={1080} opacity={opacity} fill="url(#edgeShadow)"/>;
export function Snow({f,count=98,wind=1,fall=1,opacity=1,color='#f7ffff',seed=0}:Motion&{count?:number;wind?:number;fall?:number;opacity?:number;color?:string;seed?:number}){
 return <g opacity={opacity} fill={color}>
 {seq(count).map(i=>{
 const d=noise(i,seed+63),t=f*(1+d*3.4);
 const x=mod(noise(i,17+seed)*2300+t*wind+22*Math.sin(f*.042+i),2300)-190;
 const y=mod(noise(i,91+seed)*1310+t*fall*.97,1310)-115;
 const r=1.1+d*d*3.4;
 return Math.abs(wind)>2?<path key={i} opacity={.14+.56*d} d={`M${x} ${y}l${wind*tan(d)} ${fall*tan(d)}`} stroke={color} strokeLinecap="round" strokeWidth={r*.8}/>:<circle key={i} cx={x} cy={y} opacity={.44+.3*Math.cos(f*.054+i)} r={d>.9?r*3:r} fill={d>.9?'url(#nearSnow)':color}/>
 })}
 </g>
}
const tan=(d:number)=>3+12*d*d;
export function SpeedLines({f,x=960,y=540,color='#e7ffff',opacity=.52,count=72}:Motion&Partial<Point>&{color?:string;opacity?:number;count?:number}){
 return <g opacity={opacity} fill={color}>{seq(count).map(i=>{
 const a=i*2.39996,u=Math.cos(a),v=Math.sin(a)*.58, t=mod(noise(i)+f*.041,1);
 const r=495+700*t,r2=r+290+noise(i,19)*570,w=2+noise(i,8)*13;
 return <path key={i} opacity={Math.sin(Math.PI*t)} d={`M${x+r*u} ${y+r*v}L${x+r2*u-w*v} ${y+r2*v+w*u}l${2*w*v} ${-2*w*u}Z`}/>
 })}</g>
}
type Burst=Point&{age:number;color?:string;duration?:number;radius?:number};
export const Ring=({x,y,age,duration=25,radius=650,color='#9ffeff',sy=1}:Burst&{sy?:number})=>{
 const p=range(age,0,duration);if(p<=0||p>=1)return null;
 return <g transform={`translate(${x} ${y}) scale(1 ${sy})`} opacity={(1-p)**1.5} fill="none" stroke={color}>
 {[1,.82,1.04].map((k,i)=><circle key={k} r={radius*(1-(1-p)**2)*k} strokeWidth={[22,4,8][i]} strokeDasharray={i===2?'210 78 85 15':undefined}/>)}
 </g>
};
export const Shards=({x,y,age,radius=690,duration=46,count=56,color='url(#facet)',seed=1}:Burst&{count?:number;seed?:number})=>{
 if(age<0||age>duration+6)return null;
 return <g>{seq(count).map(i=>{
 const a=2.39996*i,p=range(age-noise(i,seed)*6,0,duration),r=radius*noise(i,seed+1)**.58*(1-(1-p)**2.6);
 const tx=x+Math.cos(a)*r,ty=y+Math.sin(a)*r*.78+radius*(p*p*.85-p*.28);
 const s=(.18+noise(i,seed+78)**3*1.45)*(1-p*.7);
 return p>0&&p<1?<path key={i} transform={`translate(${tx} ${ty}) rotate(${i*43+age*(i%17-8)}) scale(${s})`} opacity={1-ramp(p,.45,1)}
 d={i%4?'M-8-9 2-33 11 3 -4 29Z':'M0-19 4-3 16 0 4 3 0 19 -4 3 -16 0 -4-3Z'} fill={color} stroke="#f5ffff" strokeWidth={1.4}/>:null;
 })}</g>
};
export function Bolt({f,x,y,x2,y2,color='#55eeff',width=9,jitter=39}:Motion&Point&{x2:number;y2:number;color?:string;width?:number;jitter?:number}){
 const points=seq(17).map(i=>{const t=i/16,b=jitter*Math.sin(Math.PI*t);return [mix(x,x2,t)+b*(noise(i,Math.floor(f/3))-.5),mix(y,y2,t)+b*(noise(i+93,Math.floor(f/3))-.5)*2].join(',')}).join(' ');
 return <g strokeLinejoin="miter" strokeMiterlimit="2" fill="none">{[5,1.9,.65].map((s,i)=><polyline key={i} points={points} strokeWidth={width*s} stroke={i===2?'#fff':color} opacity={[.16,.78,1][i]}/>)}</g>
}
export function Beam({x,y,x2,y2,f,width=175}:Point&Motion&{x2:number;y2:number;width?:number}){
 const length=Math.hypot(x2-x,y2-y);
 return <g transform={`translate(${x} ${y}) rotate(${Math.atan2(y2-y,x2-x)*180/Math.PI})`}>
 <path d={`M0 ${-width}L${length} ${-.82*width}v${1.64*width}L0 ${width}Z`} fill="url(#beamLight)"/>
 {seq(9).map(i=><path key={i} d={seq(50).map(j=>`${j?'L':'M'}${length*j/49} ${width*(.6+.025*i)*Math.sin(j*.23-f*.19+i*.87)}`).join(' ')}
 fill="none" stroke={i%3===0?'#fff69d':'#99ffff'} opacity={.8} strokeWidth={i%3+2} strokeDasharray={i%2?'136 60':undefined} strokeDashoffset={-f*15}/>)}
 {seq(29).map(i=><path key={i} d={`M${mod(i*193+f*(24+i%19),length||1)} ${(noise(i)-.5)*width*2}h${25+i*3}`} stroke="#fff" strokeWidth={2+i%4}/>)}
 <Flare x={0} y={0} r={width*.9} kind="warm"/><Flare x={length} y={0} r={width}/></g>
}
export function Firework({x,y,age,radius=280,duration=70,color='#ffdc65'}:Burst){
 const p=range(age,0,duration);
 if(age< -24||age>=duration)return null;
 if(age<0){const dy=age*age*1.4;return <g><path d={`M${x} ${y+dy}v160`} stroke={color} strokeWidth={3}/><Flare x={x} y={y+dy} r={16}/></g>}
 return <g transform={`translate(${x} ${y})`} opacity={1-ramp(p,.58,1)}>
 <Glow x={0} y={0} r={radius} kind="warm" opacity={.6*(1-p)}/>
 {seq(64).map(i=>{
 const a=2.4*i,l=radius*(.46+noise(i,11)*.54),at=(t:number)=>{const r=l*(1-(1-t)**3.6);return `${r*Math.cos(a)} ${r*Math.sin(a)+t*t*radius*.59}`};
 return <g key={i} opacity={.75+.25*Math.sin(age*.7+i)}><path d={`M${at(Math.max(0,p-.13))}L${at(p)}`} stroke={color} strokeWidth={3.5} strokeLinecap="round"/>
 <use href="#glint" fill={i%3?color:'#fff'} transform={`translate(${at(p)}) scale(${4+7*noise(i)})`}/></g>
 })}</g>
}
export const Polaroid=({children,width=1700,height=780,footer=188}:{children:ReactNode;width?:number;height?:number;footer?:number})=>
<g><rect x={-19} y={-14} width={width+52} height={height+footer+26} fill="#080e2a" opacity=".65" rx="6"/>
<rect x={-26} y={-26} width={width+52} height={height+footer+26} fill="#fffaed" rx="6"/>
<rect width={width} height={height} fill="#102451"/>{children}</g>;

