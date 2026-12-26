import {AbsoluteFill} from 'remotion';
import type {CSSProperties, ReactElement} from 'react';
import {ChibiCharacter} from '../components/CharacterArt';
import type {EntranceRendererProps} from '../types';

const clamp = (value:number) => Math.max(0, Math.min(1, value));
const ease = (value:number) => {
  const t = clamp(value);
  return t*t*(3-2*t);
};
const arc = (value:number) => {
  const t = clamp(value);
  return 4*t*(1-t);
};
const sequence = (n:number) => Array.from({length:n}, (_,i)=>i);
const board: CSSProperties = {position:'absolute', inset:0, width:'100%', height:'100%', zIndex:0};
const char = (p:EntranceRendererProps, style:CSSProperties) =>
  <ChibiCharacter student={p.student} localFrame={p.localFrame} style={style}/>;
const sparkle = 'M0-22Q2-3 17 0Q3 2 0 22Q-2 2-17 0Q-2-3 0-22Z';
const star = 'M0-100 26-35 95-31 42 14 59 81 0 46-59 81-42 14-95-31-26-35Z';

const AuroraCurtain = (p:EntranceRendererProps) => {
  const f=p.localFrame, open=ease((f-7)/11), reveal=ease((f-7)/8);
  const fade=1-ease((f-18)/27);
  return <AbsoluteFill>
    <svg viewBox="0 0 1920 1080" style={board}>
      <defs>
        <linearGradient id="t2-silk" x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="#ffe970" stopOpacity="0"/>
          <stop offset=".55" stopColor="#ffd038" stopOpacity=".49"/>
          <stop offset=".95" stopColor="#fff7ad" stopOpacity=".87"/>
          <stop offset="1" stopColor="#fffbd7" stopOpacity="0"/>
        </linearGradient>
      </defs>
      <g opacity={fade}>
        {[-1,1].map(s=><g key={s} transform={`translate(1390 0) scale(${s} 1)`}>
          {sequence(6).map(i=>{
            const drop=ease((f-i*.52)/7);
            const x=29+i*59+open*(249-i*37);
            const y=35+drop*(860-i*40)+Math.sin(i+f*.19)*14;
            const wave=Math.sin(f*.28+i*.7)*16;
            return <g key={i} transform={`translate(${x} 0)`} opacity={drop}>
              <path d={`M-35 0H35Q${35+wave} ${y*.61} 32 ${y}L-34 ${y-36}Q${-39+wave} ${y*.5}-35 0Z`} fill="url(#t2-silk)"/>
              <path d={`M-27 34Q${-27+wave} ${y*.53}-26 ${y-34}`} stroke="#ffef9c" strokeWidth="4" opacity=".65" fill="none"/>
              <path d={sparkle} fill="#fffce6" transform={`translate(-26 ${y-32}) scale(${.66+.23*Math.cos(f*.31+i)})`}/>
            </g>;
          })}
        </g>)}
        <ellipse cx="1390" cy="934" rx={54+open*314} ry="42" stroke="#ffeca4" strokeWidth="5" fill="#ffdf78" fillOpacity=".26" opacity={reveal}/>
      </g>
    </svg>
    {char(p,{opacity:reveal,transform:`translateY(${(1-open)*42}px) scale(${.9+.1*open+.037*arc((f-11)/7)})`})}
  </AbsoluteFill>;
};

const SnowballBurst = (p:EntranceRendererProps) => {
  const f=p.localFrame, roll=ease((f+.9)/10), burst=ease((f-9)/4);
  const x=330+1060*roll, y=628-33*arc(roll);
  const emerge=ease((f-9)/7), hop=arc((f-10)/8), fade=1-ease((f-17)/17);
  return <AbsoluteFill>
    <svg viewBox="0 0 1920 1080" style={board}>
      <defs><radialGradient id="t2-snowball" cx=".35" cy=".3" r=".72">
        <stop stopColor="white"/><stop offset=".64" stopColor="#e8fbff"/><stop offset="1" stopColor="#85cef5"/>
      </radialGradient></defs>
      <g opacity={fade}>
        <ellipse cx={x} cy="934" rx={289+burst*92} ry="30" fill="#214e84" opacity=".24"/>
        <g transform={`translate(${x} ${y}) rotate(${roll*219}) scale(${1+arc((f-7)/5)*.045-burst*.89})`} opacity={1-burst}>
          <circle r="300" fill="url(#t2-snowball)" stroke="#ccfaff" strokeWidth="11"/>
          <path d="M-251-67Q-213-240-47-259M-7-264L34-263" stroke="#fff" strokeWidth="24" strokeLinecap="round" fill="none"/>
          <path d="M-269 53Q-132-114-17-6T231-88M-93 180q38 27 95 6" stroke="#a5dbf5" fill="none" strokeWidth="15" strokeLinecap="round"/>
          <path d="M-242 181-84 106-95 17 18-7 32-134 125-272M18-7 146 72 161 142 251 159" fill="none" stroke="#4885ad" strokeWidth="10" opacity={ease((f-6)/3)}/>
        </g>
        {sequence(29).map(i=>{
          const a=i*2.4, run=ease((f-8-i%3*.4)/11);
          const dist=132+run*(215+(i%4)*36);
          const px=x+Math.cos(a)*dist, py=y+Math.sin(a)*dist*.65-103*arc(run)+83*ease((f-18)/17);
          return <g key={i} transform={`translate(${px} ${py}) rotate(${i*65+f*11})`} opacity={burst}>
            <circle r={10+(i%5)*5} fill={i%2?'#effcff':'#a0e5ff'} stroke="#fff" strokeWidth="4"/>
            <circle cx="-7" cy="-6" r="5" fill="#fff"/>
          </g>;
        })}
      </g>
    </svg>
    {char(p,{opacity:ease((f-9)/3),transform:`translate(${-55*(1-emerge)}px,${36*(1-emerge)-69*hop}px) rotate(${-12*(1-emerge)+4*hop}deg) scale(${.36+.64*emerge+.035*hop})`})}
  </AbsoluteFill>;
};

const HexMirrorFlip = (p:EntranceRendererProps) => {
  const f=p.localFrame, phase=ease(f/17), flip=Math.cos(phase*Math.PI);
  const reveal=ease((f-8)/8), fade=1-ease((f-19)/23);
  const width=Math.max(.035,Math.abs(flip));
  return <AbsoluteFill>
    <svg viewBox="0 0 1920 1080" style={board}>
      <defs><linearGradient id="t2-prism" x1="0" x2="1" y1="0" y2="1">
        <stop stopColor="#6d92d8"/><stop offset=".42" stopColor="#acf9ff"/><stop offset=".43" stopColor="#66c7ea"/><stop offset=".84" stopColor="#4877c8"/><stop offset="1" stopColor="#bbf7ff"/>
      </linearGradient></defs>
      <g transform={`translate(1390 523) scale(${width} 1)`} opacity={fade}>
        <path d="M0-429 363-218 363 218 0 429-363 218-363-218Z" fill="url(#t2-prism)" fillOpacity={.94-.69*reveal} stroke="#eaffff" strokeWidth="12"/>
        <path d="M0-391 327-193 327 193 0 391-327 193-327-193Z" fill="none" stroke="#6edcff" strokeWidth="8"/>
        <path d="M-363-218-327-193M363-218 327-193M-363 218-327 193M363 218 327 193M0-429V-391M0 429V391" stroke="white" strokeWidth="6"/>
        <g opacity={1-reveal} transform={`translate(${95*flip} 0)`}>
          <path d="M-232 88 106-205M-167 158 166-130" stroke="#fff" strokeWidth="21" strokeLinecap="round" opacity=".54"/>
        </g>
        <path d={sparkle} fill="white" transform={`translate(337 ${-173+373*phase}) scale(2.2)`}/>
      </g>
      <ellipse cx="1390" cy="520" rx={25+42*arc(phase)} ry="427" fill="#dcfcff" opacity={arc((f-5)/7)*.9}/>
    </svg>
    {char(p,{opacity:.68*ease(f/3)+.32*reveal, filter:reveal<1?`brightness(${1.6-.6*reveal}) saturate(${.18+.82*reveal})`:undefined,
      transformOrigin:'50% 49%', transform:`scale(${(flip>0?-1:1)*width*(.67+.33*reveal)},${.67+.33*reveal})`})}
  </AbsoluteFill>;
};

const TripleSpikeDodge = (p:EntranceRendererProps) => {
  const f=p.localFrame;
  const left=arc((f-1)/6), right=arc((f-6)/6), jump=arc((f-11)/7);
  const lean=right-left;
  return <AbsoluteFill>
    <svg viewBox="0 0 1920 1080" style={board}>
      {sequence(3).map(i=>{
        const age=f-(1+i*5), travel=ease(age/6);
        const x=i===0?1710-310*travel:i===1?850+520*travel:873+823*travel;
        const y=i===0?270+295*travel:i===1?337+243*travel:901;
        return <g key={i} opacity={ease(age/1.5)*(1-ease((age-5)/5))} transform={`translate(${x} ${y}) rotate(${i===0?141:i===1?25:0})`}>
          <path d="M-142-16H-42M-190 8H-55M-87 30H-33" stroke="#88eaff" strokeWidth="6" strokeLinecap="round"/>
          <path d="M-61-39 118 0-61 39-94 0Z" fill="#68caff" stroke="#ecffff" strokeWidth="6"/>
          <path d="M-58-33 108 0-33 4-87 0Z" fill="#d5f9ff"/>
          <path d="M-33 4-61 36-86 0" fill="#3b8dd7"/>
        </g>;
      })}
      <g fill="none" stroke="#96efff" strokeWidth="8" strokeLinecap="round">
        <path d="M1027 708Q933 557 1071 364" opacity={left}/>
        <path d="M1684 681Q1800 508 1646 386" opacity={right}/>
        <path d="M1090 872Q1032 784 1094 702M1670 872Q1728 784 1666 702" opacity={jump}/>
        <ellipse cx="1390" cy="933" rx={112+254*ease((f-17)/10)} ry="39" opacity={arc((f-16)/14)}/>
      </g>
    </svg>
    {char(p,{transform:`translate(${lean*62}px,${-113*jump}px) rotate(${lean*9+jump*4}deg) scale(${1-.058*jump})`})}
  </AbsoluteFill>;
};

const GiftboxConfettiPop = (p:EntranceRendererProps) => {
  const f=p.localFrame, shake=Math.sin(f*2.3)*5*(1-ease((f-5)/3));
  const pop=ease((f-7)/5), rise=ease((f-8)/8), jump=arc((f-9)/9);
  const colors=['#ffe268','#ff7389','#59ddff','#bb9bff','#74ffd4'];
  return <AbsoluteFill>
    <svg viewBox="0 0 1920 1080" style={board}>
      <g transform={`translate(${960+430*rise} 920) rotate(${shake})`} opacity={1-ease((f-14)/8)}>
        <ellipse rx="235" ry="31" fill="#0c4181" opacity=".28"/>
        <rect x="-190" y="-293" width="380" height="293" rx="22" fill="#bf2045" stroke="#ffe58b" strokeWidth="9"/>
        <path d="M-178-244H178V-215H-178Z" fill="#771131" opacity=".5"/>
        <path d="M0-282V-6M-185-121H185" stroke="#ffd259" strokeWidth="49"/>
        <g transform={`translate(${-313*pop} ${-285*pop-120*arc(pop)}) rotate(${-24*pop} 0 -295)`}>
          <rect x="-212" y="-331" width="424" height="83" rx="15" fill="#e73653" stroke="#fff4bd" strokeWidth="8"/>
          <path d="M0-327V-252" stroke="#ffdf55" strokeWidth="53"/>
          <path d="M0-334C-269-311-130-523 0-334C130-523 269-311 0-334Z" fill="#ec9b2e" stroke="#ffdc66" strokeWidth="22"/>
          <circle cy="-340" r="29" fill="#ffdc66"/>
        </g>
      </g>
      {sequence(52).map(i=>{
        const t=ease((f-7-i%3)/12), age=clamp((f-14-i%4)/32);
        const x=1000+t*(274+Math.sin(i*2.4)*(377+i%5*46))+Math.sin(f*.23+i)*27;
        const y=586-t*(120+(i%8)*48)-137*arc(t)+age*536;
        return <g key={i} transform={`translate(${x} ${y}) rotate(${f*(9+i%7)+73*i})`} opacity={pop*(1-ease(age))}>
          <rect x="-8" y="-17" width={12+5*Math.sin(f*.31+i)} height="32" rx="3" fill={colors[i%5]}/>
          {i%3===0&&<path d={sparkle} transform="translate(24 -10) scale(.53)" fill="#fffdc3"/>}
        </g>;
      })}
    </svg>
    {char(p,{opacity:ease((f-8)/3),transform:`translate(${-430*(1-rise)}px,${-86*jump-171*(1-rise)}px) scale(${.25+.75*rise}) rotate(${jump*7}deg)`})}
  </AbsoluteFill>;
};

const SuperheroGroundSlam = (p:EntranceRendererProps) => {
  const f=p.localFrame, fall=clamp(f/10), down=fall*fall;
  const squash=arc((f-10)/4), rebound=arc((f-14)/4);
  const wave=ease((f-9)/9), fade=1-ease((f-18)/19);
  return <AbsoluteFill>
    <svg viewBox="0 0 1920 1080" style={board}>
      {sequence(11).map(i=><path key={i} d={`M${1100+i*58} ${83+i%3*52}v${177+down*345}`} stroke="#b7f5ff" strokeLinecap="round" strokeWidth={i%2?3:8} opacity={arc(f/13)*.76}/>)}
      <g transform="translate(1390 929)" opacity={fade*ease((f-9)/2)}>
        <ellipse rx={101+wave*328} ry={18+wave*75} fill="#8cdfff" fillOpacity=".4" stroke="#fff" strokeWidth="8"/>
        <ellipse rx={155+wave*304} ry={25+wave*91} stroke={p.team.accentColor} strokeWidth="5" strokeDasharray="36 17" strokeDashoffset={f*3} fill="none"/>
        {sequence(11).map(i=>{
          const a=i*32.72;
          return <g key={i} transform={`scale(1 .265) rotate(${a}) scale(${.33+.65*wave})`}>
            <path d="M56 0 168-12 223 15 276-23 391 4M223 15 273 43 329 39" fill="none" stroke="#cbfaff" strokeWidth="9" strokeLinejoin="round"/>
          </g>;
        })}
        {sequence(22).map(i=>{
          const x=(i%2?1:-1)*(131+wave*(132+i%5*38)), y=-arc((f-9)/15)*(55+i%7*26);
          return <path key={i} d="M-10 8 5-18 14 9Z" transform={`translate(${x} ${y}) rotate(${i*32+f*13})`} fill="#edffff" opacity={1-ease((f-17)/8)}/>;
        })}
      </g>
    </svg>
    {char(p,{opacity:ease((f+1)/4),transform:`translateY(${-425*(1-down)}px) scale(${.44+.56*down+.105*squash-.026*rebound},${.44+.56*down-.17*squash+.043*rebound})`})}
  </AbsoluteFill>;
};

const WarmLanternBloom = (p:EntranceRendererProps) => {
  const f=p.localFrame, bloom=ease((f-6)/10), fade=1-ease((f-25)/28);
  const y=161+ease(f/11)*318+Math.sin(f*.19)*11;
  return <AbsoluteFill>
    <svg viewBox="0 0 1920 1080" style={board}>
      <defs><radialGradient id="t2-lantern">
        <stop stopColor="#fffbd6"/><stop offset=".48" stopColor="#ffcf4d" stopOpacity=".61"/><stop offset="1" stopColor="#ff9a36" stopOpacity="0"/>
      </radialGradient></defs>
      <circle cx="1390" cy={y+40} r={163+bloom*347} fill="url(#t2-lantern)" opacity={fade}/>
      <g transform={`translate(${1390-322*ease((f-10)/10)} ${y}) rotate(${7*Math.sin(f*.17)}) scale(${1-.31*bloom})`} opacity={fade}>
        <path d="M-32-88V-114Q0-145 32-114V-88M0 93V143" stroke="#ffe697" strokeWidth="10" fill="none" strokeLinecap="round"/>
        <path d="M-49-83C-156-41-116 78-41 93H41C116 78 156-41 49-83Z" fill="#e88e21" stroke="#fff0b4" strokeWidth="8"/>
        <path d="M-24-83Q-101 12-24 93H24Q101 12 24-83Z" fill="#ffe276" stroke="#fff8d8" strokeWidth="6"/>
        <path d="M-54-88H54M-50 96H50" stroke="#90452e" strokeWidth="16" strokeLinecap="round"/>
        <path d={star} transform="scale(.4)" fill="#fffbe1"/>
      </g>
      {sequence(15).map(i=>{
        const angle=i*2.4+f*.03, radius=137+bloom*(167+i%4*21);
        return <path key={i} d={sparkle} transform={`translate(${1390+Math.cos(angle)*radius} ${y+Math.sin(angle)*radius}) scale(${.53+.31*Math.cos(f*.29+i)})`} fill="#fff5ba" opacity={fade*bloom}/>;
      })}
    </svg>
    {char(p,{opacity:ease((f-8)/9), transform:`translateY(${28*(1-bloom)}px) scale(${.93+.07*bloom})`})}
  </AbsoluteFill>;
};

const HexShieldGlint = (p:EntranceRendererProps) => {
  const f=p.localFrame, part=ease((f-10)/8), reveal=ease((f-10)/7);
  const fade=1-ease((f-23)/24);
  return <AbsoluteFill>
    <svg viewBox="0 0 1920 1080" style={board}>
      <g transform="translate(1390 496)" opacity={fade}>
        {sequence(7).map(i=>{
          const count=[5,6,5,6,5,4,1][i];
          return sequence(count).map(j=>{
            const x=(j-(count-1)/2)*96, y=(i-3)*84;
            const build=ease((f-.56*i-.65*Math.abs(j-(count-1)/2))/5);
            const move=(x<0?-1:1)*(116*part+53*(1-build));
            return <g key={i*10+j} transform={`translate(${x+move} ${y+(1-build)*(i%2?97:-97)}) scale(${build})`}>
              <path d="M0-54 47-27 47 27 0 54-47 27-47-27Z" fill={p.team.accentColor} fillOpacity={.58-.35*part} stroke="#a3f2ff" strokeWidth="4"/>
              <path d="M-39 0V-22L0-45 39-22" fill="none" stroke="white" strokeWidth="5" opacity=".8"/>
            </g>;
          });
        })}
        <path d="M-302-262 0-344 302-262 302 53Q264 263 0 360Q-264 263-302 53Z" fill="none" stroke="#ffe69b" strokeWidth="10" opacity={ease((f-5)/5)*(1-part)}/>
        <path d={sparkle} transform={`translate(${-278+556*ease((f-7)/7)} -187) scale(${2.7*arc((f-6)/10)})`} fill="#fff"/>
      </g>
    </svg>
    {char(p,{opacity:reveal,transform:`translateX(${28*(1-part)}px) scale(${.935+.065*part})`})}
  </AbsoluteFill>;
};

const TripleHopStarburst = (p:EntranceRendererProps) => {
  const f=p.localFrame, first=clamp(f/5), second=clamp((f-5)/5), third=clamp((f-10)/8);
  const x=355+266*first+306*second+463*third;
  const y=54*arc(first)+115*arc(second)+159*arc(third);
  const spin=ease(third)*360, grow=.35+.11*first+.18*second+.36*third;
  const lift=ease((f-12)/6), fade=1-ease((f-21)/19);
  // Spin about the torso. Correct the baseline while scaling around that pivot.
  const baseline=306*(1-grow);
  return <AbsoluteFill>
    <svg viewBox="0 0 1920 1080" style={board}>
      {[355,621,927,1390].map((cx,i)=>{
        const t=clamp((f-[0,5,10,17][i])/10);
        return <ellipse key={cx} cx={cx} cy="935" rx={40+200*ease(t)} ry={9+32*ease(t)} fill="none" stroke="#d4faff" strokeWidth="7" opacity={arc(t)}/>;
      })}
      <g transform={`translate(1390 519) rotate(${-28*(1-lift)}) scale(${lift*(3.77+.15*Math.sin(f*.32))})`} opacity={fade}>
        <path d={star} fill="#ffc637" stroke="#fff6be" strokeWidth="4"/>
        <path d={star} transform="scale(.8)" fill="#ffe986"/>
      </g>
      {sequence(14).map(i=>{
        const a=i*Math.PI/7+f*.042;
        return <path key={i} d={sparkle} fill="#fff7a6" transform={`translate(${1390+Math.cos(a)*(155+lift*260)} ${521+Math.sin(a)*(155+lift*260)}) scale(${.89+.28*Math.sin(f*.33+i)})`} opacity={fade*lift}/>;
      })}
    </svg>
    {char(p,{transformOrigin:'50% 59%', transform:`translate(${x-1390}px,${baseline-y}px) rotate(${spin}deg) scale(${grow})`})}
  </AbsoluteFill>;
};

export const team2Entrances: Record<string, (props: EntranceRendererProps) => ReactElement> = {
  t2_02_aurora_curtain_part: AuroraCurtain,
  t2_04_giant_snowball_burst: SnowballBurst,
  t2_05_hex_mirror_flip: HexMirrorFlip,
  t2_06_triple_spike_dodge: TripleSpikeDodge,
  t2_14_giftbox_confetti_pop: GiftboxConfettiPop,
  t2_22_superhero_ground_slam: SuperheroGroundSlam,
  t2_26_warm_lantern_bloom: WarmLanternBloom,
  t2_33_hex_shield_glint: HexShieldGlint,
  t2_37_triple_hop_starburst: TripleHopStarburst,
};
