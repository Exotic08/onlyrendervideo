import {useLayoutEffect,useRef,useState} from 'react';
import {AbsoluteFill,Html5Audio,Sequence,cancelRender,continueRender,delayRender,staticFile,useCurrentFrame} from 'remotion';
import {C,H,W} from './paint';
import {ACT} from './timing';
import {credits,hud} from './direction';
import {impactAt,impactGraphic,motionFrame} from './fx';
import {drawOpening} from './scenes/opening';
import {drawTeam1} from './scenes/team1';
import {drawTeam2} from './scenes/team2';
import {drawTeam3} from './scenes/team3';
import {drawTeam4} from './scenes/team4';
import {drawClimax} from './scenes/climax';
import {drawFinale} from './scenes/finale';

type Painter = (c:C,f:number)=>void;
const groups:readonly {from:number;to:number;name:string;draw:Painter}[]=[
  {from:ACT.opening,to:ACT.t1,name:'I · Hàn Băng Ma Đế',draw:drawOpening},
  {from:ACT.t1,to:ACT.t2,name:'II · Tiên Phong Phá Băng',draw:drawTeam1},
  {from:ACT.t2,to:ACT.t3,name:'II · Huyền Giáp Hộ Thuẫn',draw:drawTeam2},
  {from:ACT.t3,to:ACT.t4,name:'II · Thiên Cơ Không Kích',draw:drawTeam3},
  {from:ACT.t4,to:ACT.climax,name:'II · Phá Ấn Thời Quang',draw:drawTeam4},
  {from:ACT.climax,to:ACT.finale,name:'III · Đại Pháp Trận 11A1',draw:drawClimax},
  {from:ACT.finale,to:ACT.end,name:'IV · Giao Thừa 11A1',draw:drawFinale},
];

let fontLoad:Promise<unknown>|undefined;
function loadFonts() {
  return fontLoad??=Promise.all(
    (['latin','latin-ext','vietnamese'] as const).flatMap((set,i)=>[400,700,800,900].map(async weight=>{
      const url=staticFile('fonts/roll/be-vietnam-pro-'+set+'-'+weight+'-normal.woff2');
      const ff=await new FontFace('Be Vietnam Remake'+(i?String(i):''),'url("'+url+'")',{weight:String(weight)}).load();
      document.fonts.add(ff);
    }))
  );
}
function FilmCanvas({f,paint,overlay=false}:{f:number;paint:Painter;overlay?:boolean}){
  const ref=useRef<HTMLCanvasElement>(null);
  const impact=impactAt(f);
  useLayoutEffect(()=>{
    const c=ref.current?.getContext('2d',{alpha:overlay});
    if(!c)return;
    c.resetTransform();
    c.globalAlpha=1;c.globalCompositeOperation='source-over';
    c.lineJoin='round';c.lineCap='round';
    if(overlay)c.clearRect(0,0,W,H);
    c.save();
    try {paint(c,overlay?f:motionFrame(f))}
    catch(e){cancelRender(e instanceof Error?e:new Error(String(e)))}
    finally{c.restore()}
  },[f,paint,overlay]);
  const frame=impact?f-impact[0]:-1;
  return <canvas aria-hidden width={W} height={H} ref={ref} style={{
    position:'absolute',inset:0,width:W,height:H,
    filter:frame<0?undefined:overlay?'grayscale(1)':frame%2===0?'grayscale(1) contrast(2.29) brightness(1.22)':'grayscale(1) contrast(2.66) invert(1) brightness(1.13)',
  }}/>;
}
const annotation:Painter=(c,f)=>{
  impactGraphic(c,f);
  credits(c,f);
  hud(c,f);
};

export function Remake25D(){
  const frame=useCurrentFrame();
  const [handle]=useState(()=>delayRender('Loading the remake lettering'));
  const [ready,setReady]=useState(false);
  useLayoutEffect(()=>{
    let open=true;
    loadFonts().then(()=>{if(open)setReady(true)}).catch(cancelRender);
    return ()=>{open=false};
  },[]);
  useLayoutEffect(()=>{if(ready)continueRender(handle)},[ready,handle]);
  return <AbsoluteFill style={{background:'#050718',overflow:'hidden'}}>
    {ready&&groups.map(({from,to,name,draw})=>
      <Sequence key={from} durationInFrames={to-from} from={from} name={name} layout="none">
        <FilmCanvas f={frame} paint={draw}/>
      </Sequence>)}
    {ready&&frame<ACT.finale+45&&<FilmCanvas f={frame} paint={annotation} overlay/>}
    <Html5Audio src={staticFile('sfx/remake25d/main_mix.flac')}/>
  </AbsoluteFill>;
}

