import {noise, seq, mix} from '../timeline';
import {paint, tint, tr, turn, Linear} from './Ink';

export const Peaks=({f,cold=1,night=false}:{f:number;cold?:number;night?:boolean})=>{
  const tone=(a:string,b:string,c:string)=>night?c:tint(a,b,cold);
  const top=tone('#abdef2','#a8cbdf','#5686d0'),bottom=tone('#6fc3c9','#789db5','#275495');
  const dawn=tone('#e2f3ef','#d9ebf5','#a1d9fa');
  const shade=tone('#65b6ce','#779ebd','#364989');
  return <g transform={tr(-f*.09,night?290:0)}>
    <defs>
      <Linear id="mountain" colors={[top,bottom]}/>
      <Linear id="peakSnow" colors={[tone('#fffdea','#edf5ff','#c7ebfa'),dawn]}/>
      <g id="alps">
        <path d="M-355 309 Q-266 204-210 179 L-158 104-138 112-93 68-69 61-14 3 Q-1-8 13 4L80 69 104 82 136 117 155 118 201 167 222 175 321 288 380 379H-432Z" fill={paint('mountain')}/>
        <path d="M0 0 L81 71 104 82 136 117 155 118 201 167 222 175 321 288 381 379H136 L114 319 137 298 69 230 98 233 38 151 59 157 -9 78 16 85Z" fill={shade}/>
        <path d="M-151 116 L-92 62-72 59-13 0Q-4-10 9-3L83 68 104 78 149 129 101 107 93 121 53 90 23 85 20 105-8 72-35 102-39 94-90 127-83 103-113 110-103 96Z" fill={paint('peakSnow')}/>
        <path d="M-1-4L11 1 83 68 104 78 149 129 101 107 93 121 53 90 23 85 20 105-8 72 17 81Z" fill={tone('#c1e1ee','#a6c4db','#77aae7')}/>
        <path d="M-67 130l-31 36 12-26Z M-23 110l-24 48 5-31Z M103 146l21 16-14-25Z" fill={dawn} opacity=".63"/>
      </g>
    </defs>
    <path d="M-150 470Q-38 367 154 512L336 437Q397 401 512 460L724 531L836 461 Q868 441 917 481 L1085 581 1333 466 1478 508 1666 447 1703 458 1927 338 2120 485V890H-150Z" fill={top} opacity=".56"/>
    {[[155,405,1.18],[786,515,.88],[1052,546,.73],[1349,469,.9],[1866,385,1.28],[1548,384,1.12],[555,397,1.02]].map(([x,y,s],i)=>
      <use href="#alps" key={i} transform={tr(x,y,s*(i%2?-1:1),s)} opacity={.70+noise(i,1)*.26}/>)}
  </g>;
};

export const FirLine=({base,bow,drift,color,seed=0,count=72,scale=1}:
  {base:number;bow:number;drift:number;color:string;seed?:number;count?:number;scale?:number})=>{
  const curve=(x:number)=>base+bow*Math.sin((x+seed*11)/1940*Math.PI)+12*Math.sin(.01*x+seed);
  const steps=seq(count+1).map(i=>mix(-124,2060,i/count));
  return <g fill={color} transform={tr(drift,0)}>
    <path d={'M-124 1090 '+steps.map(x=>'L'+x+' '+curve(x)).join(' ')+'V1090Z'}/>
    {steps.map((x,i)=><use key={i} href="#firDistant" transform={tr(x,curve(x)+8,
      scale*(.26+noise(seed,i)*.50),scale*(.25+noise(i,seed)*.66))}/>)}
  </g>;
};

export const DayClouds=({f,cold}:{f:number;cold:number})=>{
  const offset=f*1.27+Math.max(0,f-66)**2*.104;
  return <>
    <defs>
      <Linear id="cloud" colors={[tint('#ffffff','#c7e1f0',cold),tint('#f9fdff','#b9d5e8',cold),tint('#c1ecf5','#8bafce',cold)]}/>
      <g id="puff">
        <path d="M-232 4 Q-227-13-188-15 C-178-52-140-56-116-44 C-108-78-79-104-40-97 C-1-162 94-141 99-68 Q147-78 161-32 C189-38 216-22 218-9 Q246-8 251 7 Q235 20 112 20 L-141 19 Q-235 19-232 4Z" fill={paint('cloud')}/>
        <path d="M-111-51 Q-94-104-36-88 Q-8-141 51-118 C19-127-16-99-19-69 Q-72-88-111-51 M-173-24 Q-159-48-121-34 Q-151-37-173-24" fill="#fff" opacity=".62"/>
        <path d="M-245 27Q-176 25-90 28 T65 26 Q32 34-140 34Z M117 30Q216 27 259 32 Q190 38 117 30Z" fill="#fff" opacity=".57"/>
      </g>
    </defs>
    {[[426,337,.66,.6],[1097,357,.45,.55],[1671,326,.59,.55],[254,196,.93,1],[1361,232,1.06,1],[1693,119,.46,.84]].map(([x,y,s,a],i)=>
      <use key={i} href="#puff" opacity={a} transform={tr(x+offset*s,y+6*Math.sin(i+f*.042),s*(i%2?-1:1),s)}/>)}
  </>;
};

export const Sun=({f,cold}:{f:number;cold:number})=>{
  const pulse=.5+.5*Math.sin(f*.103-.7);
  return <g transform={tr(797-112*cold+f*.14,219+100*cold,1-cold*.48)} opacity={1-cold}>
    <defs>
      <radialGradient id="morningHalo">
        <stop stopColor="#fffbc5"/><stop offset=".34" stopColor="#ffef83" stopOpacity=".55"/>
        <stop offset="1" stopColor="#fffbba" stopOpacity="0"/>
      </radialGradient>
      <Linear id="sunDisk" colors={['#fffca5','#ffdf41','#ffb727']}/>
    </defs>
    <circle r={365+64*pulse} fill={paint('morningHalo')} opacity={.74+.22*pulse}/>
    <circle r={179+42*pulse} fill={paint('morningHalo')}/>
    <circle r={186+60*pulse} fill={paint('warm')} opacity={.22+.22*pulse}/>
    <g transform={turn(f*.49+1.7*Math.sin(f*.06))}>
      {seq(16).map(i=>
        <g key={i} transform={turn(i*22.5)}>
          <path d={'M0 -116 V'+(-141-(i%2)*27-7*Math.sin(i+f*.07))} stroke="#fff394" strokeLinecap="round" strokeWidth={i%2?13:9}/>
          {i%2?<path d="M-10-117L-27-305H27L10-117Z" fill="#fff9ba"
            opacity={.075+.053*pulse} filter={paint('softInk')}/>:null}
        </g>)}
    </g>
    <circle r="95" fill={paint('sunDisk')} stroke="#fff7b3" strokeWidth="6"/>
    <path d="M-71-32Q-52-73-9-77 M-78-10L-77-14" stroke="#fffde0" strokeWidth="9" strokeLinecap="round" fill="none"/>
  </g>;
};
