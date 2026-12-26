import {seq,noise} from '../timeline';
import {tr,turn,paint,Spark} from './Ink';
import {Glyph} from './Lettering';

const cap1='M4-117 Q-1-126 4-135 Q7-142 13-142 Q11-151 24-156 Q30-169 39-169 Q47-182 64-176 C78-177 91-164 87-154 Q95-147 88-138 C85-132 79-138 77-127 C76-117 69-116 66-124 Q63-132 53-129 C42-126 40-119 36-121 Q26-127 19-119 Q9-109 4-117Z';
const capA='M31-120C29-130 36-134 37-139 Q34-149 41-153 Q40-164 52-165 Q61-178 73-174 Q84-181 95-171 Q110-171 111-156 Q121-153 118-140 C131-129 119-119 111-124 Q104-127 102-117 C100-107 94-108 92-121 C90-132 80-123 74-131 Q64-124 56-130 Q52-132 49-123 C47-114 36-113 31-120Z';
const oneFoot='M-1-21 Q-5-29 3-36 Q6-45 16-44 Q27-51 37-42 L37-31 Q30-26 26-30 Q21-25 16-27 Q11-29 7-23 Q3-18-1-21Z';
const snow=[{x:0,kind:'one'}, {x:113,kind:'one'}, {x:223,kind:'A'}, {x:387,kind:'one'}] as const;

const PowderLift=({f}:{f:number})=>{
  if(f<146||f>=179)return null;
  return <g color="white">
    {seq(158).map(i=>{
      const {x,kind}=snow[i%4], cap=i%7<5;
      const birth=146+x*.011+noise(i,12)*9;
      const t=(f-birth)/(10+noise(i,31)*9);
      if(t<0||t>1)return null;
      const px=x+(kind==='A'?74:53)+(noise(i,42)-.5)*75+(45+noise(i,66)*136)*(1-(1-t)**2);
      const py=(cap?-162:-30)+noise(i,1)*25-(11+noise(i,8)*71)*Math.sin(2.6*t)+8*t;
      const r=(.93+noise(i,17)*3.5)*(1-.58*t);
      const alpha=Math.sin(Math.PI*t)**.68;
      return i%12===0?<use key={i} href="#crystal" opacity={alpha}
        transform={tr(px,py,r*2.82)+turn(t*88+i)}/>:
        <circle key={i} cx={px} cy={py} r={i%4?r:r*3.4} opacity={alpha} fill={i%4?'white':paint('soft')}/>;
    })}
  </g>;
};

export const SnowLetters=({f}:{f:number})=><g>
  {snow.map(({x,kind},i)=>{
    const a=kind==='A', cap=a?capA:cap1;
    const base=a?73:56;
    const shine=Math.sin(f*.093+i*3.27)**6;
    return <g key={i} transform={tr(x,0)}>
      <Glyph name={kind} powder/>
      <path d={a?'M10-24L30-77 M34-87L36-93 M100-95L115-54':
        'M45-100V-61 M45-51V-47 M12-16Q13-9 25-10M75-73V-54'} fill="none"
        stroke="white" strokeLinecap="round" strokeWidth="5.8" opacity=".8"/>
      <path d={cap} fill="#7badde" transform={tr(0,6)} opacity=".49"/>
      <path d={cap} fill={paint('topSnow')} stroke="#faffff" strokeWidth="1.4"/>
      {!a?<><path d={oneFoot} fill="#74bbea" opacity=".47" transform={tr(0,3.7)}/>
        <path d={oneFoot} fill={paint('topSnow')}/></>:null}
      <path d={a?'M47-147Q46-162 60-161 Q66-171 79-168':
        'M11-132 Q10-138 22-140 Q22-149 32-150 M38-156Q45-171 62-168'}
        fill="none" stroke="white" strokeLinecap="round" strokeWidth="6"/>
      <g color="#fffffe">
        {seq(3).map(k=><use key={k} href="#crystal" transform={tr(base-26+k*22,
          (k===1?-181:-164)+noise(i,k)*5,7+noise(k,i)*7.7)+turn(k*29+i*8)} opacity=".98"/>)}
      </g>
      {seq(7).map(k=><circle key={k} cx={base-38+70*noise(k,i)} cy={-156-27*noise(i,k)}
        r={.78+noise(i,k+7)*2.2} fill="white"/>)}
      <use href="#crystal" transform={tr(a?120:60,a?-36:-67,10.5)+turn(23*i)}
        color="#85c6ea" opacity=".67"/>
      <use href="#crystal" transform={tr(a?39:77,-20,6.25)+turn(10)} color="#ffffff" opacity=".96"/>
      <Spark x={base-26} y={-154} r={5+14*shine} angle={17} alpha={.56+.43*shine}/>
      <Spark x={a?135:86} y={-16} r={3+8*(1-shine)} alpha={.66}/>
    </g>;
  })}
  <PowderLift f={f}/>
</g>;
