import {gold,goldWidth,hop,knot} from '../layout';
import {chime,cues,ramp,seq,noise,range} from '../timeline';
import {Glyph} from './Lettering';
import {tr,turn,Spark,paint} from './Ink';

// Keep the upper fold tied to the knot. The free end samples an earlier
// velocity than the waist and overshoots when the word lands.
export function streamer(f:number,sign:number) {
  const lag=sign===1?1.19:.67;
  const velocity=(delay:number)=>(hop(f-delay).y-hop(f-delay-1.6).y)/1.6;
  const breeze=Math.sin(f*.16+sign*.8)*3.3+1.4*Math.sin(f*.29+.2*sign);
  const swing=cues.landings.reduce((total,hit)=>{
    const t=f-hit-lag;
    return total+(t<0?0:Math.exp(-t*.118)*Math.sin(t*.61)*(hit===chime?17:9));
  },0);
  const lift=Math.tanh(velocity(lag)/22);
  const bend=Math.tanh(velocity(lag*.33)/27);
  const waist=1.4*bend+.64*sign*breeze;
  const dx=29*lift+sign*(breeze*2.35+swing);
  const dy=-(lift>0?40:9)*lift-.48*swing+sign*breeze*.54;
  const x=54+dx,y=144+dy;
  const shape='M1 3 C17 20 '+(15+waist)+' 40 '+(9+waist)+' 69 C'+
    (3+waist)+' 105 '+(15+dx*.57)+' '+(133+dy*.81)+' '+x+' '+y+
    ' l-11 7 5 14 C'+(-4+dx*.51)+' '+(143+dy*.75)+' '+(-9+waist)+' 110 '+(1+waist)+' 68 Q11 24-4 10Z';
  const sheen='M7 21 Q'+(15+waist)+' 35 '+(4+waist)+' 87 Q'+(-3+.46*dx)+' '+
    (134+dy*.65)+' '+(x-14)+' '+(y+8);
  return {x,y,shape,sheen};
}

const Ribbon=({f}:{f:number})=>{
  return <g transform={tr(knot,-104)} strokeLinejoin="round">
    {[-1,1].map(sign=>{
      const {shape,sheen}=streamer(f,sign);
      return <g key={sign} transform={tr(0,0,sign,sign===-1?1:.86)+turn(2.2)}>
        <path d={shape} fill="#6d1434" opacity=".43" transform={tr(.5,3)}/>
        <path d={shape} fill={paint('redSilk')} stroke="#ffbd39" strokeWidth="1.6"/>
        <path d={sheen} stroke="#ff7771" strokeWidth="2.2" strokeLinecap="round" fill="none"/>
      </g>;
    })}
    {[-1,1].map(sign=><g key={sign} transform={tr(0,0,sign,1)+turn(sign*2)}>
      <path d="M4-5Q23-37 52-40C75-41 75-18 63-4Q43 19 4 6Z" fill="#841734" opacity=".41" transform={tr(0,4)}/>
      <path d="M0-8Q18-40 49-43 C65-45 72-35 69-23 Q62 2 46 4 L5 6Z" fill={paint('ruby')} stroke="#ffce49" strokeWidth="2"/>
      <path d="M7 2Q27-15 59-19 C46 0 23 5 7 2" fill="#9a0021"/>
      <path d="M7 0Q26-8 37-15 Q52-25 57-20 Q53-10 40-7 Q24-2 7 0" fill="#6e0a22"/>
      <path d="M3 1 Q22 6 48-10 Q60-17 61-26 Q75-2 47 6 Q27 12 4 6Z" fill={paint('ruby')} stroke="#feba2c" strokeWidth="1.7"/>
      <path d="M13-14Q36-43 57-37 M32-21Q43-28 52-28" fill="none" strokeWidth="3" strokeLinecap="round" stroke="#ff857a"/>
    </g>)}
    <path d="M-10-9Q0-16 11-9Q16 2 10 11 Q-1 16-11 10 Q-16 0-10-9Z" fill={paint('ruby')} stroke="#ffcf45" strokeWidth="2.4"/>
    <path d="M-7-5Q-4-10 4-8" fill="none" stroke="#ffb7a4" strokeWidth="3" strokeLinecap="round"/>
    <Spark x={-10} y={-8} r={4+Math.sin(f*.145)**8*9} warm/>
  </g>;
};

const gleams=[
  'M7-78Q6-99 24-92 M37-85Q52-104 74-91 M7-61V-54 M68-52V-41',
  'M11-65Q17-96 49-96 M59-94L66-91 M24-40Q24-19 44-18',
  'M11-65Q18-96 47-96 M59-95L65-93 M27-47H74',
  'M9-123Q9-145 25-138 M9-107V-89',
];

export const BellWord=({f}:{f:number})=>{
  if(f<cues.peek)return null;
  const {x,y,sx,sy,angle}=hop(f);
  const streak=-78+(goldWidth+147)*(.7*range(f,326,359)+.3*ramp(f,326,359));
  const impact=f-chime;
  const ping=Math.sin(Math.PI*range(impact,0,17));
  return <g>
    {seq(cues.hops.length).map((n)=>{
      const age=f-cues.hops[n];
      if(age<0||age>=15)return null;
      const t=age/15;
      const anchor=hop(cues.hops[n]);
      return <g key={n} opacity={1-t}>
        {seq(12).map(i=>{
          const dx=(i%2?1:-1)*(83+noise(i,5+n)*115);
          const yy=anchor.y-15-53*t-65*Math.sin(t*Math.PI)*noise(i,2+n);
          return <Spark key={i} x={anchor.x+dx*(.55+t*.7)} y={yy} r={(1-t)*(3+noise(i,3+n)*8)} warm/>;
        })}
      </g>;
    })}
    <g transform={tr(x,y)+turn(angle)+' '+tr(0,0,sx,sy)+' '+tr(-goldWidth/2,0)}>
      <defs>
        <clipPath id="goldInk">
          {gold.map(g=><use key={g.char} href={'#letter-'+g.char} transform={tr(g.left,0)}/>)}
        </clipPath>
      </defs>
      <ellipse cx={goldWidth/2} cy="-51" rx="319" ry="152" fill={paint('shade')} opacity={.76*(1-ramp(f,305,317))}/>
      <ellipse cx={goldWidth/2} cy="-57" rx="368" ry="182" fill={paint('warm')} opacity={.16+.32*ping}/>
      {gold.map(({char,left},i)=><g key={char} transform={tr(left,0)}>
        <Glyph name={char} metal/>
        <path d={gleams[i]} stroke="#fffed1" fill="none" strokeWidth="4.5"
          strokeLinecap="round" opacity=".96"/>
      </g>)}
      <g clipPath="url(#goldInk)">
        <path d="M-7-63 Q142-99 390-68 L390-56Q198-84-9-49Z" fill="#ffffea" opacity=".23"/>
        {f>=326&&<g transform={tr(streak,-52)+turn(19)}>
          <rect x="-53" y="-156" width="106" height="310" fill={paint('reflection')}/>
          <rect x="-37" y="-156" width="6" height="310" fill="#fffdee" opacity=".54"/>
          <rect x="13" y="-156" width="2.8" height="310" fill="#fff" opacity=".71"/>
        </g>}
      </g>
      <Ribbon f={f}/>
      {[[24,-93],[165,-98],[281,-21],[355,-138]].map(([x,y],i)=><Spark key={i}
        x={x} y={y} r={5+Math.sin(i*1.32+f*.092)**10*13+10*ping+17*Math.exp(-(((x-streak)/24)**2))}
        angle={17} warm/>)}
      {impact>=0&&impact<22?seq(18).map(i=>{
        const t=impact/22,a=i*Math.PI/9;
        return <Spark key={i} x={goldWidth/2+Math.cos(a)*(151+117*t)}
          y={-69+Math.sin(a)*(69+110*t)} r={5+noise(i,9)*8} alpha={Math.sin(Math.PI*t)} warm/>;
      }):null}
    </g>
  </g>;
};
