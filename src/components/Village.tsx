import {noise, seq, mix} from '../timeline';
import {tr, turn, tint, Linear, paint} from './Ink';

export const VillageDefs=({winter=1,night=false}:{winter?:number;night?:boolean})=>{
  const hue=(a:string,b:string,c:string)=>night?c:tint(a,b,winter);
  return <defs>
    <Linear id="roof" colors={[hue('#ff7b44','#b05955','#bd4056'),hue('#c43f38','#84424f','#662750')]}/>
    <Linear id="wall" colors={[hue('#ffd679','#e7c5a4','#813454'),hue('#fff0b0','#efdcbc','#cf6265')]}/>
    <Linear id="timber" colors={[hue('#bf6238','#81515c','#462450'),hue('#f3a451','#ba8781','#883f64')]}/>
    <Linear id="pane" colors={night?['#fffdd6','#ffec77','#ff9829']:['#256281','#6ab8c2']}/>
    <Linear id="eaves" colors={night?['#fffafe','#b1e2ff','#6493dc']:['#ffffff','#cceaff']}/>
    <Linear id="firBlue" colors={['#195a83','#0d2e5e']}/>
    <Linear id="firIce" colors={['#f2fdff','#9ad9fa','#457dc1']}/>
    <path id="pineBough" d="M0-112 C-14-97-22-74-40-66 Q-49-62-37-57 Q-49-44-68-39 Q-78-35-62-31 Q-71-18-94-12 C-106-9-97-1-84-1 Q-73 0-58-6 Q-66 4-47 4 Q-32 4-19-5 Q-14 6-2 8 Q11 9 21-3 Q38 6 53 4 Q65 3 58-6 Q84 4 97-3 Q105-9 93-13 Q73-22 66-33 Q77-35 65-41 Q45-50 40-60 Q51-61 40-68 Q19-81 5-110Z"/>
    <path id="pineSnow" d="M-2-112 C-13-102-20-82-38-71 Q-53-62-39-61 Q-42-49-63-41 C-77-34-64-31-65-28 Q-66-22-87-14 C-95-11-97-3-81-4 Q-58-6-42-23 C-48-10-27-15-14-30 Q-11-20 0-21 Q11-20 18-31 Q28-19 42-18 Q55-17 50-25 Q61-9 81-7 C99-4 95-14 83-19 Q65-26 60-38 Q70-42 59-46 Q42-55 38-64 Q47-66 38-72 C20-82 11-111 3-113Z"/>
    <g id="spruce">
      <path d="M-8-88H8L11 0H-12Z" fill="#152551"/>
      {[[0,-42,1.03,1.18],[-3,-90,.87,1.08],[1,-133,.70,1.03],[0,-174,.55,.94],[0,-213,.39,.87]].map(([x,y,s,h],i)=>
        <g key={i} transform={tr(x,y,s,h)}>
          <use href="#pineBough" fill={paint('firBlue')}/>
          <use href="#pineSnow" fill={paint('firIce')}/>
          <path d="M-81-11 Q-48-25-30-54 Q-38-36-27-39 Q-45-20-67-13Z M-18-62 Q-8-94 4-109 Q-7-73-18-62" fill="#e7faff" opacity=".7"/>
        </g>)}
    </g>
    <path id="firDistant" d="M0-153 Q-5-125-20-113 L-13-114 Q-14-104-30-89 L-22-91 Q-27-77-41-62 L-29-65 Q-35-51-51-40 L-38-42 Q-43-29-61-18 Q-43-13-8-17 L-6-1H6L8-18 Q30-12 61-18 Q46-26 38-43 L50-39 Q35-52 29-66 L41-62 Q28-76 22-92 L31-89 Q16-105 13-114 L20-112 Q6-129 0-153Z"/>
  </defs>;
};

export const Cabin=({night=false,snow=1,f,style=0}:{night?:boolean;snow?:number;f:number;style?:number})=>{
  const stroke=night?'#4d2346':'#833e32';
  const trim=night?'#ffae56':'#fcdb8e';
  const phase=f*.127+style*2.72;
  const light=(x:number)=>.55+.25*Math.sin(phase+x*.046)+
    .14*Math.sin(f*.37+style+x*.14)+.06*Math.sin(f*.68+x*.17);
  const pane=(x:number,y:number,w=21,h=29)=>(
    <g key={x} transform={tr(x,y)}>
      {night?<ellipse rx={w*(1.73+light(x)*.58)} ry={h*(1.21+.39*light(x))}
        fill={paint('warm')} opacity={.56+.42*light(x)}/>:null}
      <rect x={-w/2} y={-h/2} width={w} height={h} rx="3" fill={paint('pane')} stroke={stroke} strokeWidth="4"/>
      {night&&<rect x={-w/2+2} y={-h/2+2} width={w-4} height={h-4} rx="1"
        fill="#ff8021" opacity={.52*(1-light(x))}/>}
      <path d={'M0 '+(-h/2)+'v'+h+' M'+(-w/2)+' -2h'+w} fill="none" stroke={stroke} strokeWidth="2.3"/>
      <rect x={-w/2-4} y={h/2} width={w+8} height="5" rx="2" fill={trim}/>
      <rect x={-w/2-4} y={h/2-1} width={w+8} height="6" rx="3" fill={paint('eaves')} opacity={snow}/>
    </g>
  );
  return <g>
    <ellipse rx="149" ry="10" fill={night?'#152656':'#193f5a'} opacity=".28"/>
    {night?<g opacity=".31">
      {seq(6).map(k=>{
        const u=((f*1.08+k*16+style*39)%96)/96;
        return <ellipse key={k} cx={55+54*u+12*Math.sin(u*6.2)} cy={-172-u*125}
          rx={8+u*26} ry={10+u*20} opacity={Math.sin(u*Math.PI)*.74} fill={paint('soft')}/>;
      })}
    </g>:null}
    <path d="M43-127V-168H69V-113Z" fill={stroke}/>
    <rect x="39" y="-174" width="34" height="12" rx="2" fill={night?'#ad4161':'#e56649'}/>
    <rect x="38" y="-178" width="36" height="9" rx="5" fill="white" opacity={snow}/>
    <path d="M-101-87L-42-154 23-87V0H-101Z" fill={paint('wall')}/>
    <path d="M19-90H109V0H19Z" fill={paint('timber')}/>
    <path d="M-101-88L-42-155 23-89H109V-65H15L-43-127-96-67Z" opacity=".43" fill={stroke}/>
    <path d="M-42-158 L61-158 123-83 20-83Z" fill={paint('roof')}/>
    {seq(4).map(i=><path key={i} d="M-26-153l54 64" transform={tr(i*21,0)} stroke="#621f37" strokeWidth="3" opacity=".21"/>)}
    <path d="M-112-81L-42-160 21-83H122" stroke={stroke} strokeWidth="14" strokeLinejoin="round" strokeLinecap="round" fill="none"/>
    <path d="M-112-85L-42-164 21-87" stroke={trim} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" fill="none"/>
    <path d="M-118-89Q-120-96-111-103L-60-161Q-54-174-37-173 L57-173 Q67-174 77-160 L127-98 Q136-80 120-81 Q111-81 109-87 Q98-80 88-86 Q76-79 69-85 Q58-81 49-86 Q39-81 24-85 L-43-155-102-89 Q-114-78-118-89Z" fill={paint('eaves')} opacity={snow}/>
    <path d="M-108-98L-54-161Q-47-169-36-169H53" stroke="white" strokeWidth="6" strokeLinecap="round" opacity={snow} fill="none"/>
    <path d="M-92-77V-2M12-76V-1M105-75V-2" stroke={stroke} strokeWidth="7"/>
    <path d="M-66 0V-45C-66-73-23-73-23-45V0" fill={stroke} stroke={trim} strokeWidth="3"/>
    {pane(-45,-35,20,28)}{pane(42,-40,22,33)}{pane(82,-40,22,33)}
    <circle cx="-43" cy="-100" r="15" fill={paint('pane')} stroke={stroke} strokeWidth="5"/>
    {night&&<circle cx="-43" cy="-100" r={39+12*light(9)} fill={paint('warm')} opacity={.48+.49*light(9)}/>}
    <path d="M-57-100h28M-43-114v28" stroke={stroke} strokeWidth="3"/>
    <path d="M-74 0h59 M-80 6h70" stroke={stroke} strokeWidth="6" strokeLinecap="round"/>
    <path d="M-127 5 Q-125-7-110-6 Q-103-22-85-11 Q-72-12-65-2 Q-60 5-127 5 M-22 0 Q-8-20 18-10 Q26-17 43-11 Q61-8 65-4 Q117-27 129 4Z"
      fill={paint('eaves')} opacity={snow}/>
    {night?<g>
      {seq(12).map(i=><circle key={i} cx={21+i*8.8} cy={-78+4*Math.sin(i*Math.PI/11)}
        r={2+.5*Math.sin(f*.1+i)} fill={i%3?'#fff1a1':'#ff6e39'}/>)}
      <path d="M-53 0L-118 30H12L-31 0" fill="#ffe1a1" opacity={.22+.19*light(-45)}/>
    </g>:null}
  </g>;
};

export const DecoratedSpruce=({f,seed}:{f:number;seed:number})=><g>
  <use href="#spruce"/>
  {seq(4).map(j=>{
    const y=-237+j*51,w=31+13*j;
    return <g key={j}>
      <path d={'M'+(-w)+' '+y+'q'+(w*.86)+' 47 '+(2*w)+' 8'} fill="none" stroke="#174965" strokeWidth="2"/>
      {seq(5+j*2).map(i=>{
        const t=i/(4+j*2),x=mix(-w,w,t);
        const lum=.5+.5*Math.sin(f*.083+i*1.23+j*.7+seed);
        const color=['#fff99b','#ff7753','#74faff','#ffb732'][Math.floor(noise(i,j+seed)*4)];
        return <g key={i} transform={tr(x,y+94*t*(1-t)+8*t*t)+turn(4)}>
          <circle r={12+5*lum} fill={paint(i%3?'warm':'ice')} opacity={.5+.31*lum}/>
          <circle r="3.8" fill={color}/><circle cy="-1" r="1.8" fill="#fffbd5"/>
        </g>;
      })}
    </g>;
  })}
</g>;
