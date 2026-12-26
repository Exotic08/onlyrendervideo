import {evergreen,radius,topper,tip,treeFall,starFall} from '../layout';
import {noise,range,seq,ramp} from '../timeline';
import {paint,tr,turn,starPath,Linear,Spark} from './Ink';

export const PineDefs=()=><defs>
  <Linear id="needles" colors={[[0,'#b2f775'],[.32,'#4ae082'],[.63,'#09b975'],[1,'#007960']]} x2={.4} y2={.87}/>
  <Linear id="firShade" colors={['#3fdf81','#00a16c','#006e64']}/>
  <Linear id="ornament" colors={['#ff9978','#fa3b31','#c10e38']}/>
  <Linear id="starFace" colors={['#ffffa5','#ffea40','#ffab00']}/>
  <path id="branches" d="M-5-63Q0-74 5-63 Q15-41 28-29 Q34-25 26-21 Q30-16 38-10 C46-6 41 1 31 1 Q20 2 15-1 Q9 6-1 6 Q-11 5-17 0 Q-33 5-41-1 C-49-8-33-12-30-20 Q-35-23-28-29 Q-12-45-5-63Z"/>
  <g id="treeTier">
    <use href="#branches" transform={tr(0,3)} stroke="#133f58" strokeWidth="2.9" fill="#064e5a"/>
    <use href="#branches" fill={paint('needles')} stroke="#b6ff9b" strokeWidth="1.4"/>
    <path d="M1-66Q15-42 28-29 Q33-25 26-21 Q34-12 38-11 Q44-2 29-2 Q10-4 5-13Q21-6 25-11Q11-20 1-66Z" fill={paint('firShade')}/>
    <path d="M-34-11Q-19-22-13-38 Q-13-29-8-32Q-14-15-34-11Z" fill="#b3f67b" opacity=".76"/>
    <path d="M-41-7Q-27-10-18-15 Q-8-8 1-13 Q10-8 15-12 Q28-7 40-9 Q48-2 36 2 Q22 5 16 1 Q4 11-3 6 Q-8 7-16 1 Q-37 8-43 0Q-46-4-41-7Z"
      fill={paint('topSnow')} stroke="white" strokeWidth="1"/>
    <path d="M-29-21Q2-11 30-27" stroke="#ffd437" strokeWidth="2.35" strokeLinecap="round" fill="none"/>
  </g>
</defs>;

export const SnowBurst=({age,seed}:{age:number;seed:number})=>{
  if(age<0||age>=18)return null;
  const phase=range(age,0,10);
  const ring=15+76*(1-(1-phase)**3);
  return <g>
    <ellipse rx={ring} ry={ring*.22} strokeWidth={3.1*(1-phase)}
      stroke="#eaffff" fill="none" opacity={.84*(1-phase)**2}/>
    {seq(16).map(i=>{
      const a=i*Math.PI/8;
      return <ellipse key={i} rx={23+age*.71} ry={16+age*.51}
        cx={ring*Math.cos(a)} cy={.18*ring*Math.sin(a)-age*1.9} fill={paint('soft')}
        opacity={.76*(1-phase)}/>;
    })}
    {seq(47).map(i=>{
      const d=10+noise(i,seed)*8,t=range(age,0,d);
      const azimuth=i*2.4+seed, spread=1-(1-t)**2.6;
      const radius=10+(42+noise(i,10)*71)*spread;
      const x=radius*Math.cos(azimuth);
      const y=.17*radius*Math.sin(azimuth)+(11+noise(i,2)*34)*t-
        4*t*(1-t)*(15+noise(i,seed+6)*52);
      return <circle key={i} cx={x} cy={y} r={1+noise(i,18)*5.9*(1-t)}
        opacity={1-ramp(t,.18,1)} fill={i%5?'#faffff':paint('soft')}/>;
    })}
    <ellipse rx={17+age*4.7} ry={13+age*.64} fill={paint('soft')} opacity={1-age/18}/>
  </g>;
};

export const Pine=({f,i}:{f:number;i:number})=>{
  const p=evergreen(f,i);
  if(p.age<-treeFall)return null;
  return <>
    <g transform={tr(0,p.y)+turn(p.angle)+tr(0,0,p.sx,p.sy)}>
      <rect x="-10" y="-39" width="20" height="40" rx="6" fill="#9d411d" stroke="#fff196" strokeWidth="2.6"/>
      <path d="M-4-28V-6" fill="none" stroke="#ef9930" strokeWidth="3.7" strokeLinecap="round"/>
      {[[1,-22],[.84,-55],[.655,-86],[.477,tip+36]].map(([scale,y],j)=>
        <g key={j} transform={tr(0,y,scale,j===3?.53:.84)}>
          <use href="#treeTier"/>
          {[-1,0,1].map(k=>{
            const angle=i*2+j*2+k;
            const x=19.2*k+3*Math.sin(angle);
            const cy=-16.7-2*k*k-k;
            return <g key={k} transform={tr(x,cy,1/Math.sqrt(scale),1.1)}>
              <circle r="9.6" fill={paint('warm')} opacity={.53+.46*Math.sin(.23*f+angle)}/>
              <circle r="4.8" fill={angle%3===0?'#ffdf25':paint('ornament')} stroke="#ffe594" strokeWidth=".83"/>
              <circle r="1.44" cx="-1.34" cy="-1.4" fill="white"/>
            </g>;
          })}
        </g>)}
      <path d="M-7-139Q-3-148 0-157 Q5-147 8-142 Q4-145 1-141 Q-3-140-7-139Z" fill="#fff"/>
      <ellipse cy="2" rx="17" ry="4.3" fill="#d2eeff"/>
    </g>
    <SnowBurst age={p.age} seed={11+i}/>
  </>;
};

const facets=seq(10).map(i=>{
  const a=i*Math.PI/5,d=i%2?radius*.51:radius;
  return [Math.sin(a)*d,-Math.cos(a)*d];
});

export const Star=({f,i}:{f:number;i:number})=>{
  const {age,x,y,angle,scale}=topper(f,i);
  if(age<-starFall)return null;
  const flare=age<0?0:(1-ramp(age,1,13))*(.63+.37*ramp(age,0,2));
  const pulse=.52+.34*Math.sin(.177*f+i*3.94)+.13*Math.sin(.306*f+i*.93);
  return <g transform={tr(x,y,scale)}>
    <circle r={66+39*pulse+46*flare} fill={paint('warm')} opacity={.64+.33*pulse}/>
    {age<3&&seq(13).map(j=>{
      const lag=.36+j*.27, prev=topper(f-lag,i);
      return <circle key={j} cx={prev.x-x+noise(j,i)*18-9} cy={prev.y-y-5}
        r={1.2+noise(i+3,j)*2.5} fill="#ffea7b" opacity={(1-j/14)*.89*(1-ramp(age,-1,3))}/>;
    })}
    {flare>0&&<g opacity={flare} transform={turn(age*2)}>
      {seq(12).map(j=>{
        const h=(j%2?42:70)*(1-.76*(1-range(age,0,9))**3);
        return <path key={j} d={'M-3 -21Q0 -31 0 '+(-26-h)+' Q1 -33 3 -21Z'}
          transform={turn(j*30)} fill="#fff6ac"/>;
      })}
    </g>}
    <g transform={turn(angle)}>
      <path d={starPath(radius)} transform={tr(0,3)} fill="#fb8603" stroke="#e56d08" strokeLinejoin="round" strokeWidth="3.6"/>
      <path d={starPath(radius)} fill={paint('starFace')} stroke="#fffaa7" strokeLinejoin="round" strokeWidth="3"/>
      {facets.map(([x,y],j)=><path key={j} d={'M0 0L'+x+' '+y+'L'+facets[(j+1)%10].join(' ')+'Z'}
        fill={j%2?'#fffab1':'#f58605'} opacity={j%2?.54:.32}/>)}
    </g>
    <Spark x={-7} y={-9} r={5+11*pulse+23*flare} angle={22} warm/>
    {age>=0&&[-1,1].map(sign=>{
      const twinkle=(.5+.5*Math.sin(f*.254+i*2.28+sign*1.7))**3;
      return <Spark key={sign} x={sign*(23+6*pulse)} y={sign*14-3} warm
        angle={sign*14+f*.32} r={3+twinkle*15} alpha={.33+.65*twinkle}/>;
    })}
    {age>=0&&age<=23?seq(11).map(j=>{
      const a=Math.PI*2*j/11,t=range(age,0,17+noise(j,i)*6);
      const d=22+(51+noise(j,13)*52)*(1-(1-t)**2);
      return <Spark key={j} x={d*Math.cos(a)} y={d*Math.sin(a)} r={2+noise(j,41)*13}
        alpha={Math.sin(t*Math.PI)**.7} angle={t*45} warm/>;
    }):null}
  </g>;
};
