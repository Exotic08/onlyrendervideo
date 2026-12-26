import {layout, letterMotion, word, slots} from '../layout';
import {cues, noise, ramp, seq, W, H} from '../timeline';
import {paint, tr, Spark, Shadow, Stops} from './Ink';
import {Glyph, TypeDefs} from './Lettering';
import {SnowLetters} from './SnowLetters';
import {Pine, Star, PineDefs} from './PineLetters';
import {BellWord} from './BellWord';

const SnowWake=({f}:{f:number})=>{
  if(f<=cues.slide||f>cues.open+4)return null;
  const {edge,base}=layout(f);
  const glow=ramp(f,180,193)*(1-ramp(f,209,224));
  return <g>
    <ellipse cx={edge+9} cy={base-66} rx="88" ry="162" fill={paint('ice')} opacity={.56*glow}/>
    {seq(104).map(i=>{
      const birth=181+noise(i,16)*34;
      const t=(f-birth)/(8+noise(i,39)*7);
      if(t<=0||t>=1)return null;
      const start=layout(birth);
      const x=start.edge+14+(82+noise(i,28)*194)*(1-(1-t)**2);
      const y=start.base+(i%3?-128:4)+(noise(i,21)-.5)*64-
        (i%3?32:-22)*Math.sin(Math.PI*t)+noise(i,53)*24*t;
      const opacity=.79*Math.sin(t*Math.PI);
      const r=1.4+noise(i,44)*4.6;
      return i%6===1?<Spark key={i} x={x} y={y} r={r*1.9} angle={34*t} alpha={opacity}/>:
        <circle key={i} cx={x} cy={y} r={r*(1-.42*t)} fill="white" opacity={opacity}/>;
    })}
  </g>;
};

const AnimationWord=({f}:{f:number})=>{
  if(f<=cues.slide)return null;
  const {edge,wordX,base,size}=layout(f);
  const sliding=f<cues.open;
  const chars=word.map(({left,char},i)=>{
    const slot=char==='i'?(i===2?0:1):-1;
    const k=slot===-1?1:1-ramp(f,cues.trees[slot]-2,cues.trees[slot]);
    const {dx,y,skew}=letterMotion(f,i);
    return {char,k,transform:tr(left+dx,y)+' skewX('+skew+') '+tr(0,0,1,1.08*k)};
  });
  return <g>
    {sliding&&<defs>
      <linearGradient id="feather" gradientUnits="userSpaceOnUse" x1={edge} x2={edge+43} y1="0" y2="0">
        <Stops colors={[[0,'white',0],[.16,'white',.05],[.53,'white',.59],[1,'white']]}/>
      </linearGradient>
      <mask id="endOfSnow" maskUnits="userSpaceOnUse" x={edge} y="0" width={W-edge} height={H}>
        <rect x={edge} y="0" width={W-edge} height={H} fill={paint('feather')}/>
      </mask>
    </defs>}
    <g mask={sliding?paint('endOfSnow'):undefined}>
      <g transform={tr(wordX,base,size)}>
        <Shadow y={13} opacity={.48}>
          {chars.map(({k,transform,char},i)=>k>0&&<use key={i} href={'#letter-'+char}
            transform={transform} opacity={k}/>)}
        </Shadow>
        {chars.map(({char,k,transform},i)=>k>0&&<g key={i} transform={transform} opacity={k}>
          <Glyph name={char}/>
          {char==='n'||char==='m'?<path d="M7-78Q6-96 20-93 M40-86Q51-99 68-94" stroke="white"
            strokeWidth="4.2" strokeLinecap="round" fill="none"/>:null}
        </g>)}
        {slots.map((x,i)=><g key={i} transform={tr(x,0)}>
          <Pine f={f} i={i}/>
          <Star f={f} i={i}/>
        </g>)}
      </g>
    </g>
    <SnowWake f={f}/>
  </g>;
};

export const TitleSequence=({f}:{f:number})=>{
  const {left,snowScale,snowBase,slide,spread}=layout(f);
  return <g>
    <TypeDefs/>
    <PineDefs/>
    <ellipse cx="960" cy="532" rx={716+274*slide+181*spread} ry={296-slide*52} opacity=".57" fill={paint('shade')}/>
    <AnimationWord f={f}/>
    <g transform={tr(left,snowBase,snowScale)}>
      <SnowLetters f={f}/>
    </g>
    <BellWord f={f}/>
  </g>;
};
