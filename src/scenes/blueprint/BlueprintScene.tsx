import React from 'react';
import {AbsoluteFill} from 'remotion';
import {CameraRig} from '../../core/CameraRig';
import {FONTS, PALETTE, SceneProps} from '../../core/DesignContract';
import {LyricText} from '../../core/LyricText';
import {SafeStage} from '../../core/SafeStage';
import {LightSweep, Paper, SchoolImage, SmallLabel} from '../../core/Surfaces';
import {useSceneMotion} from '../../core/audioHooks';

const smooth=(v:number)=>{const t=Math.min(1,Math.max(0,v));return t*t*(3-2*t);};

/** An artistic tracing of the supplied main facade, with no invented measurements. */
const FacadeTrace:React.FC<{progress:number;opacity?:number;style?:React.CSSProperties}> = ({progress,opacity=.35,style}) => (
  <svg viewBox="0 0 1700 510" style={{position:'absolute',width:'100%',height:'100%',inset:0,
    pointerEvents:'none',opacity,...style}} fill="none" stroke={PALETTE.bgSurface} strokeWidth="1.1">
    <g style={{clipPath:`inset(0 ${100*(1-smooth(progress))}% 0 0)`}}>
      <path d="M34 190 L690 194 L690 172 L759 171 L759 151 Q849 79 939 151 L939 175 L1014 178 L1014 203 L1664 216"/>
      <path d="M34 207 L1656 235 M58 220 V483 L1631 489 V242 M58 338 L1633 351 M58 449 L1632 456"/>
      <path d="M848 82 V22 M849 24 L885 37 L850 51 M808 149 L848 111 L890 153 L848 193 Z"/>
      {Array.from({length:13},(_,i)=>{
        const x=101+i*117;
        return <g key={i}><path d={`M${x} 224 V485 M${x+12} 225 V485`}/>
          <path d={`M${x+33} 259 H${x+81} V318 H${x+33} Z M${x+33} 372 H${x+81} V431 H${x+33} Z`}/>
          <path d={`M${x+58} 259 V318 M${x+58} 372 V431`}/></g>;
      })}
      <path d="M68 323 L1633 337 M70 433 L1633 441" opacity=".5"/>
    </g>
  </svg>
);

/** Exposure-paper memories: actual school architecture revealed by light. */
export const BlueprintScene:React.FC<SceneProps> = ({scene}) => {
  const {frame,p,globalFrame,beat}=useSceneMotion(scene);
  const reveal=smooth(frame/18);
  const mode=((scene.variation%3)+3)%3;
  const first=scene.photos[0]??11;
  const second=scene.photos[1]??Math.min(32,first+1);
  const trace=smooth((p-.1)/.68);

  if(mode===2){
    const develop=smooth((p-.08)/.72);
    return <AbsoluteFill style={{overflow:'hidden'}}>
      <Paper blue/>
      <CameraRig strength={.55} drift={scene.index*.3}>
        <div style={{position:'absolute',left:-30,right:-30,top:26,height:727,overflow:'hidden',
          transform:`scale(${1.04+p*.035}) translateX(${-p*18}px)`}}>
          <SchoolImage n={first} tone="blue" style={{opacity:.73,mixBlendMode:'luminosity'}}/>
          <SchoolImage n={first} tone="warm" style={{position:'absolute',inset:0,
            clipPath:`inset(0 ${100*(1-develop)}% 0 0)`}}/>
          <div style={{position:'absolute',left:`${develop*100}%`,top:0,bottom:0,width:3,
            background:'rgba(255,244,208,.25)',opacity:develop<.99?.7:0}}/>
          <LightSweep/>
        </div>
        <div style={{position:'absolute',left:-35,right:-35,top:715,bottom:-30,background:PALETTE.bgSurface,
          transform:'rotate(-.65deg)',boxShadow:'0 -6px 14px rgba(6,37,44,.09)'}}/>
        <SafeStage>
          <SmallLabel style={{position:'absolute',left:0,top:7,color:PALETTE.white,
            fontSize:15,letterSpacing:3.5,textShadow:'0 1px 8px rgba(0,0,0,.3)',opacity:reveal}}>{scene.kicker}</SmallLabel>
          <div style={{position:'absolute',left:0,top:633,width:590,fontFamily:FONTS.display,
            fontSize:83,lineHeight:.98,fontWeight:500,letterSpacing:-1.7,color:PALETTE.inkPrimary,
            opacity:reveal,transform:`translateY(${(1-reveal)*15}px)`}}>{scene.title}</div>
          <div style={{position:'absolute',left:692,top:631,width:910,opacity:reveal}}>
            <div style={{width:58,height:2,background:PALETTE.accentPrimary,marginBottom:16}}/>
            <LyricText globalFrame={globalFrame} size={53} style={{minHeight:0,lineHeight:1.18}}/>
          </div>
          <SmallLabel style={{position:'absolute',left:1,bottom:3,fontSize:12,letterSpacing:3,
            color:PALETTE.inkMuted,opacity:reveal}}>TỪ KÝ ỨC, MỘT MÙA NẮNG MỚI</SmallLabel>
        </SafeStage>
      </CameraRig>
    </AbsoluteFill>;
  }

  if(mode===1){
    return <AbsoluteFill style={{overflow:'hidden'}}>
      <Paper blue/>
      <CameraRig strength={.7} drift={scene.index*.17}>
        <div style={{position:'absolute',left:766,top:170,width:1008,height:593,
          transform:`perspective(2300px) rotateY(${-5+p*6}deg) rotate(${-2.5+p*3.3}deg) translateY(${Math.sin(frame/170)*6}px)`,
          transformOrigin:'55% 55%',boxShadow:'10px 20px 27px rgba(3,25,35,.28)',
          background:PALETTE.bgSurface,padding:14,boxSizing:'border-box',opacity:reveal}}>
          <div style={{position:'relative',width:'100%',height:'100%',overflow:'hidden',background:PALETTE.blue}}>
            <SchoolImage n={first} tone="blue" style={{mixBlendMode:'luminosity',opacity:.76,
              transform:`scale(${1.01+p*.045})`}}/>
            <div style={{position:'absolute',inset:0,background:'rgba(18,65,88,.21)',mixBlendMode:'color'}}/>
            <FacadeTrace progress={trace} opacity={.23} style={{top:82,height:470}}/>
            <LightSweep warm={false}/>
          </div>
        </div>
        <div style={{position:'absolute',left:1231,top:705,width:435,height:193,
          background:PALETTE.bgSurface,padding:9,boxSizing:'border-box',
          transform:`rotate(${4.3-p*1.2}deg) translateY(${(1-reveal)*22}px)`,
          boxShadow:'3px 12px 20px rgba(3,25,35,.25)',opacity:reveal}}>
          <div style={{position:'relative',width:'100%',height:'100%',overflow:'hidden'}}>
            <SchoolImage n={second} tone="warm" style={{transform:`scale(${1.04+p*.028})`}}/>
          </div>
        </div>
        <svg width="1920" height="1080" style={{position:'absolute',inset:0,pointerEvents:'none'}}>
          <path d="M165 178 H626 M165 188 H325" stroke={PALETTE.accentGlow} opacity=".38" strokeWidth="1"/>
          <path d="M630 670 Q765 674 807 627" stroke={PALETTE.bgSurface} opacity=".16" strokeWidth="1" fill="none"/>
        </svg>
        <SafeStage>
          <SmallLabel style={{position:'absolute',left:0,top:22,fontSize:14,letterSpacing:3.4,
            color:PALETTE.accentGlow,opacity:reveal}}>{scene.kicker}</SmallLabel>
          <div style={{position:'absolute',left:0,top:114,width:580,fontFamily:FONTS.display,
            fontSize:104,lineHeight:.99,fontWeight:500,letterSpacing:-2,color:PALETTE.bgSurface,
            opacity:reveal,transform:`translateY(${(1-reveal)*19}px)`}}>{scene.title}</div>
          <div style={{position:'absolute',left:1,top:437,width:570,opacity:reveal}}>
            <div style={{width:68,height:2,background:PALETTE.accentGlow,marginBottom:24}}/>
            <LyricText globalFrame={globalFrame} size={56} color={PALETTE.bgSurface}
              style={{minHeight:0,lineHeight:1.28}}/>
          </div>
          <SmallLabel style={{position:'absolute',left:1,bottom:12,fontSize:12,letterSpacing:2.8,
            color:PALETTE.paper,opacity:.66*reveal}}>NHỮNG Ô CỬA CÒN GIỮ NẮNG</SmallLabel>
        </SafeStage>
      </CameraRig>
    </AbsoluteFill>;
  }

  return <AbsoluteFill style={{overflow:'hidden'}}>
    <Paper blue/>
    <CameraRig strength={.5} drift={scene.index*.2}>
      <div style={{position:'absolute',left:-42,right:-42,top:332,height:719,overflow:'hidden',
        transform:`translateX(${-p*18}px) scale(${1.025+p*.035})`}}>
        <SchoolImage n={first} tone="blue" style={{mixBlendMode:'luminosity',opacity:.6}}/>
        <div style={{position:'absolute',inset:0,background:'linear-gradient(180deg,rgba(25,78,105,.6),rgba(25,78,105,0) 29%,rgba(16,47,56,.08))'}}/>
        <FacadeTrace progress={trace} opacity={.24+beat*.025} style={{top:148,height:514}}/>
      </div>
      {/* A photographic exposure veil gives the words a coherent print surface. */}
      <div style={{position:'absolute',inset:0,background:'linear-gradient(90deg,rgba(18,58,76,.97) 0%,rgba(18,58,76,.91) 21%,rgba(18,58,76,.40) 52%,transparent 76%)'}}/>
      <svg width="1920" height="1080" style={{position:'absolute',inset:0,pointerEvents:'none'}}>
        <path d="M157 205 H467 M157 213 H279" stroke={PALETTE.accentGlow} opacity=".5" strokeWidth="1"/>
        <path d="M1065 183 H1737 V279 M1737 191 V183 H1641" stroke={PALETTE.bgSurface} opacity=".14" strokeWidth="1" fill="none"/>
        <path d="M160 948 H428 M159 940 V948 H170" stroke={PALETTE.bgSurface} opacity=".14" strokeWidth="1"/>
      </svg>
      <LightSweep warm={false}/>
      <SafeStage>
        <SmallLabel style={{position:'absolute',left:0,top:26,fontSize:15,letterSpacing:4,
          color:PALETTE.accentGlow,opacity:reveal}}>{scene.kicker}</SmallLabel>
        <div style={{position:'absolute',left:0,top:141,width:820,fontFamily:FONTS.display,
          fontSize:116,lineHeight:.99,fontWeight:500,letterSpacing:-2.3,color:PALETTE.bgSurface,
          opacity:reveal,transform:`translateY(${(1-reveal)*16}px)`}}>{scene.title}</div>
        <div style={{position:'absolute',left:3,top:473,width:805,opacity:reveal}}>
          <div style={{height:2,width:83,background:PALETTE.accentGlow,marginBottom:26}}/>
          <LyricText globalFrame={globalFrame} size={64} color={PALETTE.bgSurface}
            style={{minHeight:0,lineHeight:1.25}}/>
        </div>
        <SmallLabel style={{position:'absolute',right:0,top:27,fontSize:13,letterSpacing:3,
          color:PALETTE.paper,opacity:.75*reveal}}>THPT ĐÌNH LẬP</SmallLabel>
        <SmallLabel style={{position:'absolute',left:2,bottom:17,fontSize:12,letterSpacing:3,
          color:PALETTE.paper,opacity:.65*reveal}}>MÁI TRƯỜNG IN VÀO NĂM THÁNG</SmallLabel>
      </SafeStage>
    </CameraRig>
  </AbsoluteFill>;
};
