import {cues, noise, mod, seq, ramp, weather, mix, W, H} from '../timeline';
import {tr, turn, Linear, paint, Stops, tint} from './Ink';

const flakes=seq(690).map(i=>({
  x:noise(i,228)*2120, y:noise(i,61)*1280, speed:.57+noise(i,40)*.97,
  amp:noise(i,16)*.56+.35, drift:noise(i,21)*.88+.45,
  radius:1.55+4.1*noise(i,80)**2,start:cues.chill+noise(i,42)*36,
}));

export const GentleSnow=({f,front=false}:{f:number;front?:boolean})=>{
  const time=f-cues.clear;
  return <g opacity={ramp(time,0,18)} color="#f3fdff">
    {flakes.slice(front?292:0,front?349:292).map(({x,y,speed,drift,radius,amp},i)=>{
      const far=!front&&i<154;
      const d=front?1.72:far?.47:.95;
      const wind=1.13*time+15*Math.sin(time*.036)+25*Math.sin(time*.042*drift+i);
      const cx=mod(x+wind*d*drift,2120)-100;
      const cy=mod(y+time*d*speed*2.12+Math.sin(i+time*.057)*6*d,1280)-100;
      const r=radius*d;
      let alpha=amp*(.81+.19*Math.sin(i+f*.071))*(front?.77:far?.75:1);
      // Let nearby out-of-focus flakes pass over the logo without hiding a stroke.
      if(front)alpha*=1-.61*ramp(cy,314,435)*(1-ramp(cy,626,704));
      if(!far&&!front&&i%9===0)return <use key={i} href="#crystal" opacity={alpha}
        transform={tr(cx,cy,r*3.9)+turn(i+time*(.48+speed*.37))}/>;
      if(front)return <circle key={i} cx={cx} cy={cy} r={r*(i%4?1.57:2.68)}
        opacity={alpha} fill={paint(i%4?'nearSnow':'soft')}/>;
      return <circle key={i} cx={cx} cy={cy} r={r} opacity={alpha} fill="#efffff"/>;
    })}
  </g>;
};

// Edge hoarfrost, anchored to the glass rather than the trees in the distance.
const Rime=({f}:{f:number})=>{
  const {frost}=weather(f);
  if(frost===0)return null;
  return <g opacity={frost}>
    <defs>
      <radialGradient id="frozenGlass" r=".69">
        <Stops colors={[[0,'#d6eaff',.05],[.66-.33*frost,'#d2edff',.09],
          [.82-.17*frost,'#ebf8ff',.50],[1,'#ffffff',.98]]}/>
      </radialGradient>
      <g id="frostFern" stroke="#f5ffff" strokeLinecap="round" fill="none">
        <path d="M0 6 V-178" strokeWidth="3.3"/>
        {seq(7).map(i=>{
          const h=1-i*.108;
          return <g key={i} transform={tr(0,-i*23,h)}>
            {[-1,1].map(sign=><path key={sign} transform={tr(0,0,sign,1)}
              d="M0 0 L49-58 M13-16L15-42 M21-25L42-28 M30-35L32-53 M37-44L51-45"
              strokeWidth={i%2?2.3:3.7}/>)}
          </g>;
        })}
      </g>
    </defs>
    <rect width={W} height={H} fill={paint('frozenGlass')}/>
    {seq(112).map(i=>{
      const edge=i%4, along=noise(i,37);
      const x=[along*W,-10,along*W,W+10][edge];
      const y=[H+10,along*H,-10,along*H][edge];
      const k=ramp(f,71+noise(i,13)*16,94+noise(i,45)*11);
      if(!k)return null;
      const scale=(.32+noise(i,74)*1.27)*k;
      return <g key={i} transform={tr(x,y)+turn(90*edge+noise(i,53)*67-33)}
        opacity={.36+.5*noise(i,54)}>
        <use href="#frostFern" transform={tr(0,0,scale)}/>
        <use href="#crystal" color="white" transform={tr(-12,-63*scale,scale*28)+turn(24*i)}/>
      </g>;
    })}
    {seq(9).map(i=><ellipse key={i} cx={mod(noise(i,76)*3220+f*(4+noise(i,92)*9),3220)-650}
      cy={370+noise(i,53)*608+30*Math.sin(f*.09+i)} rx={490+noise(i,71)*144} ry={78+noise(i,17)*125}
      fill={paint('soft')} opacity=".47"/>)}
  </g>;
};

// Integrate wind speed so particles keep their paths as the storm accelerates.
function travel(f:number) {
  const t=Math.max(0,f-cues.chill), duration=cues.cover-cues.chill;
  const a=Math.min(t,duration);
  const coast=Math.max(0,t-duration);
  const brake=Math.max(0,f-cues.clear+1);
  const distance=a**3/(3*duration**2)+coast-.5*brake**2/(cues.reveal+5-cues.clear);
  return {t,dx:1.62*t+87*distance,dy:3.4*t+17*distance};
}

const SnowSquall=({f}:{f:number})=>{
  const {t,dx,dy}=travel(f);
  const {gale}=weather(f);
  return <g color="white" fill="white" opacity={1-ramp(f,cues.clear+1,cues.reveal+3)}>
    {flakes.map(({x,y,speed,amp,radius,start},i)=>{
      const alpha=ramp(f,start,start+8)*amp;
      if(alpha<.01)return null;
      const z=[.65,1,1.45][i%3];
      const r=radius*z*(.87+.83*gale);
      const wave=t*.115+i*3;
      const cx=mod(x+dx*speed*z+Math.sin(t*.09+i)*16,2120)-100;
      const cy=mod(y+dy*speed*z+Math.sin(wave)*(18+33*gale),1280)-100;
      const rot=57-46*gale+12*gale*Math.cos(wave);
      const blue=i%5===0;
      const opacity=alpha*(blue?.88:1);
      if(i%11===1)return <use key={i} href="#crystal" transform={tr(cx,cy,r*2.94)+turn(i+t*2.2)}
        opacity={opacity} color={i%4?'white':'#d0ecff'}/>;
      if(i%5===3)return <circle key={i} cx={cx} cy={cy} r={r*3.7} fill={paint('soft')} opacity={opacity}/>;
      return <ellipse key={i} rx={r*(1+3.67*gale*speed)} ry={r} opacity={opacity}
        fill={blue?paint('iceWhisk'):paint('snowWhisk')} transform={tr(cx,cy)+turn(rot)}/>;
    })}
  </g>;
};

const whiteBands=seq(14).map(i=>({
  y:i*106-140, x:noise(i,64)*318, v:.72+.56*noise(i,53), h:.71+.9*noise(i,54),
}));

// The *trailing* edge of the same rolling cloud uncovers the new scene.
// The underlying scene changes only while the wall is completely opaque.
const SnowWall=({f}:{f:number})=>{
  if(f<93||f>cues.reveal)return null;
  const leaving=f>=cues.clear;
  if(f>=cues.cover&&!leaving)return <rect width={W} height={H} fill={paint('snowWall')}/>;
  const t=leaving?ramp(f,cues.clear-1,cues.reveal):ramp(f,93,cues.cover);
  const line=mix(-433,W+433,t);
  const side=leaving?W+500:-500;
  const front=(y:number)=>line+115*Math.sin(y*.008+f*.189)+58*Math.sin(y*.014-f*.216)+.19*(540-y);
  const curve=seq(20).map(i=>{
    const y=i*84-273;
    return ' Q'+front(y+42)+' '+(y+42)+' '+(front(y+42)+front(y+126))*.5+' '+(y+84);
  }).join('');
  return <>
    <path d={'M'+side+' -273 L'+front(-273)+' -273'+curve+' H'+side+'Z'}
      fill={paint('snowWall')} filter={paint('cloudEdge')}/>
    {seq(36).map(i=>{
      const y=i*36-69+33*Math.cos(i+f*.163);
      return <ellipse key={i} cx={front(y)+noise(i,4)*134-67} cy={y}
        rx={154+noise(i,22)*309} ry={47+noise(i,17)*127} fill={paint('soft')} opacity=".87"/>;
    })}
  </>;
};

const Gust=({f}:{f:number})=>{
  const {gale,white}=weather(f);
  const {dx}=travel(f);
  return <g opacity={gale}>
    <g filter={paint('mistBlur')}><g transform={turn(7,960,540)}>
      {whiteBands.map(({x,y,h,v},i)=>{
        const move=mod(400*x+dx*.65*v,5850)-3370;
        const yy=y+58*Math.cos(f*.118*v+i);
        return <g key={i} opacity={.58-.14*white} transform={tr(move,yy,1,h)}>
          <path fill={paint('gustFade')}
            d="M0 24Q103 7 293-31 Q833-123 1854-50 Q2495 52 2830-85 Q3220-99 3410 17 Q3110-8 2898 48 Q2613 137 1919 82 Q1064 40 734 90 Q234 158 0 24Z"/>
          <path d="M0 24 Q433-48 1110-20 T3142-29 Q2352 105 1110-11 T0 24Z"
            fill={paint('streak')} opacity=".72"/>
        </g>;
      })}
    </g></g>
    <g filter={paint('snowBlur')}><g transform={turn(7,960,540)}>
      {seq(96).map(i=>{
        const speed=.61+noise(i,8)*1.29;
        const x=mod(noise(i,1)*3650+dx*speed,3650)-1109;
        const y=noise(i,7)*1710-335+54*Math.sin(f*.139+i);
        const scale=.38+noise(i,11)*1.27;
        return <path key={i} d="M0 12Q270-9 563 8 Q650 17 451 19Q280 2 0 12Z"
          transform={tr(x,y,scale,scale*1.7)+turn(6*Math.sin(f*.087+i))} opacity={.55-.18*white}
          fill={i%4?paint('streak'):paint('iceWhisk')}/>;
      })}
    </g></g>
    {seq(29).map(i=>{
      const x=mod(noise(i,24)*3300+dx*(.5+noise(i,42)),3300)-690;
      const y=90+(i%7)*164+101*Math.cos(i+f*.096);
      return <ellipse key={i} transform={tr(x,y)+turn(8+9*Math.sin(f*.12+i))}
        rx={312+noise(i,7)*292} ry={38+noise(i,29)*84} fill={paint('soft')}
        opacity={.39+.28*Math.sin(i+f*.16)**2}/>;
    })}
  </g>;
};

export const SnowAndBlizzard=({f}:{f:number})=>f<cues.chill||f>cues.reveal+4?null:<>
  <defs>
    <Linear id="snowWall" colors={['#e5f5ff','#f2fbff','#ffffff','#e8f7ff']}/>
    <Linear id="gustFade" colors={[[0,'#d9f4ff',0],[.36,'#d0ebff',.62],[.67,'white',.96],[1,'white',0]]}/>
    <Linear id="streak" colors={[[0,'white',0],[.65,'white',.91],[1,'#effcff',0]]} x2={1} y2={0}/>
    <Linear id="snowWhisk" colors={[[0,'white',0],[.64,'white',.68],[.84,'white'],[1,'white',.28]]} x2={1} y2={0}/>
    <Linear id="iceWhisk" colors={[[0,'#e4f7ff',0],[.77,tint('#f7ffff','#bfdef7',weather(f).white),.76],
      [1,'#e1f6ff',.42]]} x2={1} y2={0}/>
    <filter id="mistBlur" filterUnits="userSpaceOnUse" x="-70" y="-70" width="2060" height="1220"
      colorInterpolationFilters="sRGB"><feGaussianBlur stdDeviation="16 11"/></filter>
    <filter id="snowBlur" filterUnits="userSpaceOnUse" x="-60" y="-60" width="2040" height="1200"
      colorInterpolationFilters="sRGB"><feGaussianBlur stdDeviation="8 2.6"/></filter>
    <filter id="cloudEdge" filterUnits="userSpaceOnUse" x="-205" y="-205" width="2330" height="1490"
      colorInterpolationFilters="sRGB"><feGaussianBlur stdDeviation="57"/></filter>
  </defs>
  {f<cues.cover&&<Rime f={f}/>}
  <SnowWall f={f}/>
  <Gust f={f}/>
  <SnowSquall f={f}/>
</>;
