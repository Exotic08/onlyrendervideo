import {useLayoutEffect, useRef} from 'react';
import {sky,castle} from './sky';
import {plaza,seal} from './plaza';
import {eclipse} from './king';
import {cage} from './cage';
import {cast,shadow,student,channel} from './casting';
import {beam,finish,signatures} from './light';

export function Hero25DTest(){
  const ref=useRef<HTMLCanvasElement>(null);
  useLayoutEffect(()=>{
    const start=performance.now();
    const c=ref.current!.getContext('2d',{alpha:false})!;
    const lineup=cast();
    c.lineJoin='round';
    sky(c);
    castle(c);
    eclipse(c);
    cage(c);
    plaza(c);
    seal(c);
    for(const o of lineup)shadow(c,o);
    for(const o of lineup)if(!o.near)student(c,o);
    channel(c);
    beam(c);
    for(const o of lineup)if(o.near)student(c,o);
    signatures(c);
    finish(c);
    console.info(`Hero25DTest canvas draw: ${Math.round(performance.now()-start)} ms`);
  },[]);
  return <canvas ref={ref} width={1920} height={1080}/>;
}
