import type {ReactNode} from 'react';
import {ramp, response, mix, range, seq, mod, noise, clamp} from '../../timeline';
export {ramp,response,mix,range,seq,mod,noise,clamp};
export const pulse=(f:number,center:number,width=8)=>Math.max(0,1-Math.abs(f-center)/width);
export const pop=(age:number,peak=12)=>response(age,peak,2.6/peak);
export const between=(f:number,a:number,b:number,fade=9)=>ramp(f,a,a+fade)*(1-ramp(f,b-fade,b));
/** x and y are the world coordinates at screen centre. Each impact is [frame,amplitude]. */
export function MovieCamera({f,x=960,y=540,zoom=1,roll=0,hits=[],children}:{
  f:number;x?:number;y?:number;zoom?:number;roll?:number;hits?:number[][];children:ReactNode
}){
  let dx=0,dy=0;
  for(const [hit,strength=12] of hits){
    const a=f-hit;if(a<0||a>26)continue;
    const impulse=strength*Math.exp(-a*.18);
    dx+=impulse*Math.sin(a*2.38+hit);dy+=impulse*Math.cos(a*1.81);
    roll+=.025*impulse*Math.sin(a*1.36);zoom+=.002*impulse;
  }
  return <g transform={`translate(${960+dx} ${540+dy}) rotate(${roll}) scale(${zoom}) translate(${-x} ${-y})`}>{children}</g>
}
