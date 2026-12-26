import {useLayoutEffect, useRef} from 'react';
import {sky, castle} from '../poc25d/sky';
import {ground, project, surface, type C} from '../poc25d/paint';
import {tr} from '../../components/Ink';
import {mod, noise, seq} from './MovieCamera';

export type Place25D = 'village'|'wall'|'bridge'|'chasm'|'tower';

let backdrop: C | undefined;
let skyline: C | undefined;
function plate(architecture: boolean) {
  if (architecture) {
    if (!skyline) {
      skyline = surface(1280, 480);
      skyline.scale(2/3, 2/3);
      castle(skyline);
    }
    return skyline.canvas;
  }
  if (!backdrop) {
    backdrop = surface(1280, 480);
    backdrop.scale(2/3, 2/3);
    sky(backdrop);
  }
  return backdrop.canvas;
}

/** The same painted plates as the proof of concept. Cached once per browser tab. */
export function Vista25D({f, drift, storm, aurora, depth}: {
  f:number; drift:number; storm:number; aurora:number; depth:number;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current?.getContext('2d', {alpha:false});
    if (!c) return;
    const dx = drift/1920;
    c.fillStyle = '#080d2f';
    c.fillRect(0,0,1280,480);
    c.globalAlpha = 1;
    c.drawImage(plate(false), -71 + 34*dx + 6*Math.sin(f*.009), -11, 1414, 502);
    c.fillStyle = '#241039';
    c.globalAlpha = Math.min(.82, storm*.52 + (1-aurora)*.22);
    c.fillRect(0,0,1280,480);
    if (depth > 0) {
      c.globalAlpha = depth;
      c.drawImage(plate(true), -62+124*dx, 0, 1404, 480);
    }
    c.globalAlpha = 1;
  }, [f,drift,storm,aurora,depth]);
  return <foreignObject x={-630} y={-180} width={3180} height={925} pointerEvents="none">
    <div style={{position:'absolute',inset:0,background:'#080d2f',overflow:'hidden'}}>
      <canvas ref={ref} width={1280} height={480} style={{position:'absolute',left:420,top:76,width:2340,height:852}}/>
    </div>
  </foreignObject>;
}

const surfacePath = (w:number, z0:number, z1:number, y=0) =>
  [project(-w,y,z0),project(w,y,z0),project(w,y,z1),project(-w,y,z1)]
    .map((p,i)=>(i?'L':'M')+p.join(' ')).join('')+'Z';

const tiles = (w:number, back:number, phase:number, height:number) => {
  const near=173, strips:string[] = [], facets:string[] = [];
  for(let z=near;z<back;z+=111){
    strips.push('M'+project(-w,height,z).join(' ')+'L'+project(w,height,z).join(' '));
    for(let i=-Math.ceil(w/111);i<Math.ceil(w/111);i++){
      if (noise(i+Math.floor(z),phase)>.75) {
        const a = Math.max(i*111,-w), b=Math.min(w,a+108), e=Math.min(back,z+108);
        const ps=[project(a,height,z),project(b,height,z),project(b,height,e),project(a,height,e)];
        facets.push('M'+ps.map(p=>p.join(' ')).join('L')+'Z');
      }
    }
  }
  for(let i=-Math.floor(w/111);i<=Math.floor(w/111);i++){
    strips.push('M'+project(i*111,height,near).join(' ')+'L'+project(i*111,height,back).join(' '));
  }
  return [strips.join(' '),facets.join(' ')] as const;
};
const court=tiles(1020,2810,13,0);
const bronze=tiles(900,1920,35,0);
const rail=tiles(660,1600,18,0);

export function StageDefs25D(){
  return <defs>
    <linearGradient id="stageFloor" x2=".16" y2="1">
      <stop stopColor="#9ac4dc"/><stop offset=".28" stopColor="#476698"/><stop offset=".76" stopColor="#243b71"/><stop offset="1" stopColor="#15193d"/>
    </linearGradient>
    <linearGradient id="stageBronze" x2=".12" y2="1">
      <stop stopColor="#5c486d"/><stop offset=".39" stopColor="#393050"/><stop offset="1" stopColor="#131b36"/>
    </linearGradient>
    <linearGradient id="stageFog" x2="0" y2="1">
      <stop stopColor="#83bffa" stopOpacity="0"/><stop offset=".6" stopColor="#8acdff" stopOpacity=".29"/><stop offset="1" stopColor="#b7ecff" stopOpacity="0"/>
    </linearGradient>
    <radialGradient id="stageWarm"><stop stopColor="#ffe695" stopOpacity=".44"/><stop offset="1" stopColor="#ffc675" stopOpacity="0"/></radialGradient>
    <radialGradient id="stageSnow"><stop stopColor="#fffbed" stopOpacity=".81"/><stop offset=".32" stopColor="#d3f8ff" stopOpacity=".39"/><stop offset="1" stopColor="#80c8ff" stopOpacity="0"/></radialGradient>
    <radialGradient id="stageEmber"><stop stopColor="#fff8d2" stopOpacity=".97"/><stop offset=".31" stopColor="#ffc37d" stopOpacity=".62"/><stop offset="1" stopColor="#ff9e47" stopOpacity="0"/></radialGradient>
    <radialGradient id="stageShadow"><stop stopColor="#060a28" stopOpacity=".76"/><stop offset=".49" stopColor="#101235" stopOpacity=".44"/><stop offset="1" stopColor="#141c42" stopOpacity="0"/></radialGradient>
    <radialGradient id="stageLens"><stop offset=".57" stopColor="#04061e" stopOpacity="0"/><stop offset="1" stopColor="#050817" stopOpacity=".52"/></radialGradient>
    <clipPath id="stageBridgeMask"><path d="M-650 784L2540 758V944H-650Z"/></clipPath>
    <clipPath id="stageTowerMask"><path d="M-650 761H2540V1690H-650Z"/></clipPath>
    <clipPath id="stageCourtMask"><path d="M-650 724H2540V1690H-650Z"/></clipPath>
    <clipPath id="stageRavineMask"><path d="M-650 950L492 830 702 764 885 730 790 842 515 1130H-650ZM2540 950L1428 830 1218 764 1035 730 1130 842 1405 1130H2540Z"/></clipPath>
  </defs>;
}

export function Floor25D({place,drift,warm=0}:{place:Place25D;drift:number;warm?:number}) {
  const tower=place==='tower', bridge=place==='bridge', chasm=place==='chasm';
  const mask=tower?'Tower':bridge?'Bridge':chasm?'Ravine':'Court';
  const [lines,facets]=tower?bronze:bridge?rail:court;
  return <g data-plane="projected-floor" clipPath={`url(#stage${mask}Mask)`}>
    <rect x="-850" y={692} width="3600" height="1200" fill={tower?'url(#stageBronze)':'url(#stageFloor)'} opacity={bridge?.78:chasm?.74:.91}/>
    <g transform={tr(drift*.79,tower?24:bridge?52:0)+ (bridge?'translate(0 616) scale(1 .27)':'')}>
      <path d={surfacePath(1500,191,1800)} fill="#b2dfff" opacity=".06"/>
      <path d={facets} fill={tower?'#efbe88':'#ccf0ff'} opacity={tower?.085:.13}/>
      <path d={lines} fill="none" stroke={tower?'#c99079':'#b4dcff'} opacity={bridge?.68:.32} strokeWidth={bridge?4:1.8}/>
    </g>
    <ellipse cx={975+drift*.65} cy={907} rx={1085} ry={194} fill="url(#stageWarm)" opacity={warm}/>
  </g>;
}

export function Air25D({f, warm=0, strength=1}:{f:number;warm?:number;strength?:number}) {
  return <g data-plane="foreground-lens" pointerEvents="none">
    <rect width={1920} height={1080} fill="url(#stageLens)" opacity={.77*strength}/>
    {seq(35).map(i=>{
      const z=noise(i,69), a=noise(i,29), v=.9+z*4.6;
      const x=mod(i*381.61-f*v*(.66+warm*.2),2060)-68;
      const y=mod(noise(i,11)*1175+f*v*.88,1175)-46;
      const edge=.32+.68*Math.max(Math.abs(x-960)/960,Math.abs(y-540)/540);
      const r=5+33*z**2;
      return <ellipse key={i} cx={x} cy={y} rx={r*(1.05+z*.7)} ry={r*.85} fill={a<warm?'url(#stageEmber)':'url(#stageSnow)'}
        transform={`rotate(-28 ${x} ${y})`} opacity={edge*(.21+.7*z)*strength}/>;
    })}
    {seq(17).map(i=>{
      const x=mod(i*571.1-f*(.8+noise(i,52)),2020)-50;
      const y=mod(noise(i,17)*1130+f*(.21+noise(i,81)*1.8),1130)-25;
      return <path key={i} d={`M${x} ${y}l-5 3`} stroke={warm>.59?'#ffedbb':'#ddfdff'} strokeWidth={1+noise(i)*1.8} opacity={.22*strength} strokeLinecap="round"/>;
    })}
  </g>;
}

/** Lower screen coordinates are physically nearer to the lens. */
export function depthOf(y:number){
  const d=ground(960,Math.max(675,Math.min(1100,y)))[1];
  return Math.max(0,Math.min(1,(d-283)/3090));
}
