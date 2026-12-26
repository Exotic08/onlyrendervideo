import {noise, seq, weather} from '../timeline';
import {paint, tint, tr, turn, Linear} from './Ink';
import {MeadowDefs, Linden, Grass} from './Meadow';
import {VillageDefs, Cabin} from './Village';
import {Sun, DayClouds, FirLine, Peaks} from './Skyline';

const Swallows=({f}:{f:number})=><g>
  {[[1083,296,1],[1182,271,.82],[1127,220,1.18],[1252,321,.7],[1011,239,.71]].map(([x,y,s],i)=>{
    const phase=f*(.417+i*.017)+i*2.14;
    const glide=.6+.4*Math.cos(f*.109+i*1.31);
    const wing=Math.sin(phase)*(.35+.65*glide);
    const path=f*.062+i*.51;
    const dx=f*(4.28+.59*s)+9*Math.sin(path);
    const dy=14*Math.sin(path)+2.2*wing-f*.98;
    return <g key={i} transform={tr(x-dx,y+dy,s)+turn(-8+7*Math.cos(path))}>
      <path d="M-14 0 Q-7-5-2-3 Q11-7 19-14 L10-4 21-4 Q6-1 0 3 Q-6 4-9 0Z" fill="#195674"/>
      <path d="M3-1 Q12-17 33-13 Q20-10 10 0Z" fill="#295e7a"
        transform={turn(17*wing)+tr(0,0,1-.11*wing,.65-.73*wing)}/>
      <path d="M-1 1 Q-10-18-28-21 Q-8-24 4-3Z" fill="#164763"
        transform={turn(-17*wing)+tr(0,0,1-.12*wing,.7-.8*wing)}/>
      <path d="M-9 0Q-5 4 5-1Q4 5-9 0" fill="white"/>
    </g>;
  })}
</g>;

const Butterfly=({f,x,y,s,flip=1}:{f:number;x:number;y:number;s:number;flip?:number})=>{
  const phase=f*.094+flip*.6;
  const flap=.23+.77*(.5+.5*Math.cos(f*.746+.79*Math.sin(phase)));
  const flightX=f*2.62+35*Math.sin(phase)+13*Math.sin(phase*1.7);
  const flightY=-f*1.05+46*Math.sin(phase)+13*Math.cos(phase*1.81);
  return <g transform={tr(x+flip*flightX,y+flightY,s*flip,s)+turn(19+26*Math.cos(phase-.54))}>
    {[-1,1].map(i=><g key={i} transform={tr(0,0,i*flap,1)}>
      <path d="M-1 4C-14-15-35-25-31-4Q-27 7-17 8C-24 11-17 31-4 14Z" fill="#f6683e" stroke="#a1482c" strokeWidth="2.5"/>
      <path d="M-4 4Q-23-16-25-9Q-28 2-4 4 M-5 9Q-20 5-16 13Q-9 18-5 9" fill="#ffd447"/>
      <circle cx="-23" cy="-7" r="3" fill="#fffaba"/>
    </g>)}
    <path d="M0-5v23M-1 0Q-3-13-8-12M1 0Q3-15 8-13" strokeWidth="3" strokeLinecap="round" fill="none" stroke="#543132"/>
  </g>;
};

export const LandscapeScene=({f}:{f:number})=>{
  const {cold,frost}=weather(f);
  const c=(a:string,b:string)=>tint(a,b,cold);
  const g=(a:string,b:string)=>tint(a,b,frost);
  return <g>
    <VillageDefs winter={frost}/><MeadowDefs cold={cold} frost={frost}/>
    <defs>
      <Linear id="daySky" colors={[[0,c('#2faff4','#507caa')],[.40,c('#7adaff','#89b2ce')],
        [.64,c('#fffbc6','#d9e9f3')],[1,'#fffdcf']]}/>
    </defs>
    <rect width="1920" height="1080" fill={paint('daySky')}/>
    <Sun f={f} cold={cold}/><DayClouds f={f} cold={cold}/>
    <g opacity={1-cold}><Swallows f={f}/></g>
    <Peaks f={f} cold={cold}/>
    <g transform={tr(-f*.17,0)}>
      <path d="M-70 492C273 484 588 686 904 628S1481 448 2020 519V892H-70Z" fill={paint('backHill')}/>
      <path d="M-71 545Q179 503 407 592T916 640 C1279 565 1433 630 1725 491 L2064 414 V850H-71Z" fill={c('#72bd71','#8cb7d0')}/>
    </g>
    <FirLine color={c('#53b27b','#739db6')} base={581} bow={95} drift={-f*.18} scale={.69} seed={3}/>
    <FirLine color={c('#278f69','#4f7a94')} base={607} bow={96} drift={-f*.25} scale={.66} count={88} seed={7}/>
    <g transform={tr(-f*.31,0)}>
      <path d="M-60 588Q145 537 455 609T1094 655 Q1434 568 2040 678V1080H-60Z" fill={paint('midHill')}/>
      {[[467,653,.29],[541,660,.37],[605,673,.245],[1411,631,.34],[1529,661,.4]].map(([x,y,s],i)=>
        <Linden key={i} x={x} y={y} s={s} f={f} index={i} cold={cold}/>)}
      <g transform={tr(1115,697,.98)}><Cabin f={f} snow={frost}/></g>
      <g transform={tr(1309,671,.63)}><Cabin f={f} snow={frost}/></g>
      <path d="M-68 631C423 597 781 746 1138 691S1727 584 2047 608V1100H-68Z" fill={paint('field')}/>
      <path d="M1051 687 Q765 735 1009 780 C1398 864 616 833 616 1100H1175 C1030 945 1560 824 1066 766 Q836 739 1092 687Z" fill={paint('road')}/>
      <path d="M1053 687 Q765 735 1009 780 C1398 864 616 833 616 1100" fill="none" stroke={g('#88bd39','#b6d6e9')} strokeWidth="6" opacity=".66"/>
      <path d="M1077 691 Q835 738 1065 766 C1494 816 1102 921 1110 1021" fill="none" stroke={g('#ffedac','#eafbff')} strokeWidth="5"/>
      {seq(33).map(i=>{
        const x=noise(i,31)*2020;
        if(x>765&&x<1350)return null;
        return <ellipse key={i} cx={x} cy={723+noise(i,27)*163} rx={noise(i,35)*69+13} ry={noise(i,6)*6+1}
          fill={i%3?g('#e4f880','#cbebf9'):g('#68bd40','#bbe1ee')} opacity=".48"/>;
      })}
      <Grass f={f} frost={frost}/>
    </g>
    <g transform={tr(-f*.52,0)}>
      <Linden f={f} cold={cold} index={2} x={518} y={792} s={.62}/>
      <Linden f={f} cold={cold} index={3} x={1458} y={781} s={.7}/>
      <Linden f={f} cold={cold} index={1} x={309} y={856} s={1.11}/>
      <Linden f={f} cold={cold} index={4} x={1637} y={841} s={1.15}/>
      {[[56,881,1.35],[1934,871,1.6],[475,871,.77],[1561,888,.93]].map(([x,y,s],i)=>
        <use key={i} href="#shrub" transform={tr(x,y,s)+' skewX('+(-cold*15-3*Math.sin(.116*f-x*.003))+')'}/>)}
    </g>
    <g transform={tr(-f*.83,0)}>
      <path d="M-80 845 Q393 858 590 1090 H-80Z M1270 1100 Q1569 844 2110 823V1100Z" fill={paint('nearHill')}/>
      <Grass f={f} frost={frost} near/>
    </g>
    <g opacity={1-cold}>
      <Butterfly x={633} y={796} f={f} s={.79}/>
      <Butterfly x={1395} y={830} f={f+19} s={.57} flip={-1}/>
      {seq(44).map(i=><circle key={i} cx={noise(i,72)*1920+f*.43} cy={586+noise(i,78)*490-26*Math.sin(f*.06+i)}
        r={noise(i,76)*3+1} fill="#fffeb8" opacity={.48+.34*Math.cos(.08*f+i*3)}/>)}
    </g>
  </g>;
};
