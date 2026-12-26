import type {ReactNode} from 'react';
import {mix, seq} from '../timeline';

export const paint=(name:string)=>'url(#'+name+')';
export const tr=(x:number,y:number,sx=1,sy=sx)=>'translate('+x+' '+y+') scale('+sx+' '+sy+')';
export const turn=(r:number,x=0,y=0)=>' rotate('+r+' '+x+' '+y+')';
export const tint=(a:string,b:string,t:number)=>{
  const c=[1,3,5].map(k=>Math.round(mix(parseInt(a.slice(k,k+2),16),parseInt(b.slice(k,k+2),16),t)));
  return 'rgb('+c.join(',')+')';
};

type Point=string | [offset:number,color:string,alpha?:number];
export const Stops=({colors}:{colors:Point[]})=><>
  {colors.map((c,i)=>typeof c==='string'?
    <stop key={i} offset={i/(colors.length-1)} stopColor={c}/>:
    <stop key={i} offset={c[0]} stopColor={c[1]} stopOpacity={c[2]??1}/>)}
</>;
export const Linear=({id,colors,x2=0,y2=1}:{id:string;colors:Point[];x2?:number;y2?:number})=>
  <linearGradient id={id} x1="0" y1="0" x2={x2} y2={y2}><Stops colors={colors}/></linearGradient>;
export const Bloom=({id,color,mid=color}:{id:string;color:string;mid?:string})=>
  <radialGradient id={id}>
    <Stops colors={[[0,color,.95],[.21,color,.61],[.52,mid,.215],[1,mid,0]]}/>
  </radialGradient>;

export const SharedDefs=()=><defs>
  <Bloom id="warm" color="#fff7bb" mid="#ffb52f"/>
  <Bloom id="ice" color="#ffffff" mid="#76ecff"/>
  <Bloom id="soft" color="#ffffff" mid="#e1f8ff"/>
  <radialGradient id="nearSnow">
    <Stops colors={[[0,'#fff'],[.45,'#fff',.84],[.76,'#ecfbff',.39],[1,'#d8f4ff',0]]}/>
  </radialGradient>
  <Bloom id="skyblue" color="#28deff" mid="#2187fb"/>
  <Bloom id="shade" color="#030f36" mid="#06153d"/>
  <filter id="softInk" x="-35%" y="-55%" width="170%" height="210%" colorInterpolationFilters="sRGB">
    <feGaussianBlur stdDeviation="4.3"/>
  </filter>
  <filter id="velvet" x="-20%" y="-30%" width="140%" height="160%" colorInterpolationFilters="sRGB">
    <feGaussianBlur stdDeviation="11"/>
  </filter>
  <path id="glint" d="M0-1 C.089-.175 .112-.124 .71 0 C.125 .096 .09 .193 0 1 C-.087 .188-.11 .108-.71 0 C-.104-.111-.087-.184 0-1Z"/>
  <path id="twinkle" d="M0-1 Q.08-.10 .91 0 Q.08 .1 0 1 Q-.08 .1-.91 0 Q-.08-.10 0-1Z"/>
  <g id="crystal" stroke="currentColor" strokeWidth="0.104" fill="none" strokeLinecap="round" strokeLinejoin="round">
    {seq(6).map(k=><path key={k} d="M0 0 V-1 M-.218-.79 L0-.577 .218-.79 M-.145-.462 L0-.339 .145-.462" transform={turn(k*60)}/>)}
  </g>
</defs>;

export const Spark=({x,y,r,angle=0,alpha=1,warm=false}:{x:number;y:number;r:number;angle?:number;alpha?:number;warm?:boolean})=>
  <g opacity={alpha} transform={tr(x,y)+turn(angle)}>
    <circle r={r*1.91} fill={paint(warm?'warm':'ice')} opacity=".65"/>
    <use href="#glint" transform={tr(0,0,r)} fill={warm?'#fffad1':'white'}/>
  </g>;

export function starPath(r:number,inside=.51) {
  return seq(10).map(i=>{
    const a=i*Math.PI/5,d=i%2?r*inside:r;
    return (i?'L':'M')+Math.sin(a)*d+' '+(-Math.cos(a)*d);
  }).join(' ')+'Z';
}

export const Shadow=({children,y=8,opacity=.38}:{children:ReactNode;y?:number;opacity?:number})=>
  <g opacity={opacity} transform={tr(0,y)} filter={paint('softInk')} fill="#030e38">{children}</g>;
