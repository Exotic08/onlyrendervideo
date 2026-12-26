import {cues, FPS, noise, seq, range} from '../timeline';
import {Linear, Stops, tr, turn, paint, Spark} from './Ink';

const NightDefs=()=><defs>
  <Linear id="midnight" colors={[[0,'#081441'],[.27,'#09265a'],[.53,'#08447e'],[.69,'#0d82af'],[.83,'#5dc8df'],[1,'#529ed0']]}/>
  <radialGradient id="twilight">
    <Stops colors={[[0,'#86fcf0',.81],[.46,'#009ccd',.19],[1,'#0c499c',0]]}/>
  </radialGradient>
  <radialGradient id="halo">
    <Stops colors={[[0,'#ffe399',.95],[.23,'#ffefb6',.21],[.5,'#fbdd92',.09],[1,'#fff4c1',0]]}/>
  </radialGradient>
  <radialGradient id="vignette">
    <Stops colors={[[0,'#081038',0],[.62,'#091746',0],[1,'#000327',.40]]}/>
  </radialGradient>
  <Linear id="aurora" colors={[[0,'#2fa6de',0],[.46,'#34eae4',.087],[.84,'#2ce6db',.58],[1,'#8bffee',.11]]}/>
  <Linear id="ripple" colors={[[0,'#459bff',0],[.65,'#398bff',.32],[1,'#8780ff',.15]]}/>
  <Linear id="fireball" colors={[[0,'white',0],[.64,'#8cffff',.31],[1,'white']]} x2={1} y2={0}/>
  <Linear id="moon" colors={['#ffffff','#fffbcc','#ffdb82']}/>
</defs>;

const Aurora=({f}:{f:number})=>{
  const t=(f-cues.clear)/FPS;
  const x=-32+37*Math.sin(.51*t),y=16*Math.cos(.71*t);
  // Offsets at different wavelengths move the folds through the sky.
  const wave=(k:number)=>Math.sin(1.17*t-k)*27+Math.sin(.59*t+k*1.58)*16;
  const a=wave(0), b=wave(1.34), c=wave(2.55), d=wave(3.84), e=wave(5.4);
  const lip='M-149 '+(330+a)+' Q132 '+(388+a)+' 381 '+(290+b)+
    ' C609 '+(212+b)+' 636 '+(147+c)+' 949 '+(158+c)+' Q1268 '+(169+d)+' 1516 '+(34+d);
  return <g transform={tr(x,y)} opacity={.67+.049*Math.sin(t*.98)}>
    <g filter={paint('velvet')}>
      <path d={lip+' L1510-420 -186-236Z'} fill={paint('aurora')} opacity=".89"/>
      <path d={'M-102-133 L1172-395 1188 '+(68-c)+' C824 '+(24-c)+' 653 '+(78+a)+
        ' 417 '+(222+a)+' Q76 '+(433+b)+' -122 '+(283+b)+'Z'} fill={paint('ripple')}/>
      <path d={'M610-197L2111-441 2111 '+(345+e)+' C1900 '+(133+e)+' 1757 '+(284+d)+
        ' 1397 '+(257+d)+' Q1028 '+(252+c)+' 667-22Z'} fill={paint('ripple')}/>
      <path d={'M467-292L1969-158 2023 '+(149+e)+' C1848 '+(68+e)+' 1616 '+(207+d)+
        ' 1397 '+(202+d)+' Q1012 '+(196+c)+' 847-43Z'} fill={paint('aurora')} opacity=".54"/>
    </g>
    <path d={lip+' Q1153 '+(181+d)+' 926 '+(167+c)+' C634 '+(156+c)+' 590 '+(232+b)+
      ' 402 '+(293+b)+' Q126 '+(401+a)+' -149 '+(330+a)} fill="#95fff7" opacity=".23"/>
    {seq(91).map(i=>{
      const b=noise(i,69);
      const x=-90+b*1510, y=267-90*Math.tanh((x-482)*.005)-59*b+
        18*Math.sin(.0068*x+1)+wave(x*.00278)+9*Math.sin(t*.8+x*.01);
      return <path key={i} transform={tr(x,y)+turn(13+4*Math.sin(t*.68+b*7))} d="M-3-250H12L2 0H-2Z"
        fill={paint('aurora')} opacity={.041+noise(i,81)*.095+.026*Math.cos(x*.063-t*2.1)}/>;
    })}
  </g>;
};

const Comet=({f,start,x,y}:{f:number;start:number;x:number;y:number})=>{
  const t=range(f,start,start+29);
  if(t===0||t===1)return null;
  return <g transform={tr(x+t*721,y-t*184)+turn(-15)} opacity={Math.sin(t*Math.PI)**1.35}>
    <path d="M-270 3 Q-117-3-10-3 Q6 0-10 2 Q-116 0-270 3" fill={paint('fireball')}/>
    <Spark x={0} y={0} r={19} angle={47}/>
    <circle r="4" fill="#fff"/>
    {seq(12).map(i=><circle key={i} cx={-4-167*noise(i,8)} cy={15*noise(i,16)-5}
      r={.8+1.8*noise(i,4)} fill="#d1ffff" opacity=".74"/>)}
  </g>;
};

export const NightSky=({f}:{f:number})=><g>
  <NightDefs/>
  <rect width="1920" height="1080" fill={paint('midnight')}/>
  <ellipse cx="960" cy="803" rx="1380" ry="577" fill={paint('twilight')}/>
  <Aurora f={f}/>
  <rect width="1920" height="1080" fill={paint('vignette')}/>
  {seq(230).map(i=>{
    const x=1930*noise(i,52)-f*.031, y=780*noise(i,15);
    const glow=.53+.41*Math.cos(f*(.036+.071*noise(i,94))+i);
    const s=.67+noise(i,13)**3*1.97;
    return <circle key={i} cx={x} cy={y} r={s} fill={i%5?'#cefbff':'#ffe190'} opacity={glow}/>;
  })}
  {seq(43).map(i=>{
    const x=40+noise(i,13)*1853, y=25+noise(i,28)*682;
    const t=.53+.47*Math.cos(i*3.7+(.066+noise(i,44)*.071)*f);
    if(y>357&&y<639&&x>127&&x<1802)return null;
    return <Spark key={i} x={x} y={y} r={3+noise(i,25)*10+5*t} alpha={.38+.57*t} warm={i%3===0}/>;
  })}
  <g transform={tr(1620-(f-145)*.046,183+4*Math.sin(.038*f))+turn(-11)}>
    <circle r="260" fill={paint('halo')}/>
    <circle r="135" fill={paint('halo')}/>
    <path d="M17-78 C-34-58-46 14 11 37 Q45 52 78 20 C53 110-77 90-80 3 Q-83-75 17-78Z" fill={paint('moon')}/>
    <path d="M-53-44 Q-79-2-51 36" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round"/>
    <Spark x={47} y={-26} r={18+4*Math.sin(f*.107)} warm/>
    <Spark x={8} y={5} r={8+3*Math.cos(f*.13)} warm/>
  </g>
  <Comet start={158} f={f} x={114} y={248}/>
  <Comet start={308} f={f} x={659} y={253}/>
</g>;
