import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {CameraRig} from '../../core/CameraRig';
import {FONTS, PALETTE, SceneProps} from '../../core/DesignContract';
import {SafeStage} from '../../core/SafeStage';
import {Paper, SchoolImage, SmallLabel, LightSweep} from '../../core/Surfaces';
import {useSceneMotion} from '../../core/audioHooks';
import {LyricText} from '../../core/LyricText';
import timing from '../../data/word-timing.json';

const smooth=(v:number)=>{const t=Math.min(1,Math.max(0,v));return t*t*(3-2*t);};
const lastLyricEnd = Math.max(0,...timing.phrases.filter(phrase=>phrase.words.length>0).map(phrase=>phrase.endFrame));
const dedicationStart = Math.max(279*30,lastLyricEnd+38);

/** The same gate returns as a sunlit keepsake, held open rather than closed. */
export const ClosingScene:React.FC<SceneProps> = ({scene}) => {
  const {frame,p,globalFrame}=useSceneMotion(scene);
  const text=smooth((p-.06)/.2);
  const dedication=interpolate(globalFrame,[dedicationStart,dedicationStart+18],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  const ending=interpolate(p,[.86,1],[0,.1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  const final=scene.variation%2===1;
  const image=scene.photos[0]??(final?1:32);

  return <AbsoluteFill style={{overflow:'hidden'}}>
    <Paper/>
    <CameraRig strength={.34} drift={.7}>
      <div style={{position:'absolute',left:-28,right:-28,top:0,height:628,overflow:'hidden',
        transform:`scale(${1.065-p*.025}) translateX(${Math.sin(frame/290)*7}px)`,
        clipPath:'polygon(0 0,100% 0,100% 94.5%,76% 97%,53% 95%,26% 97.5%,0 95%)',
        boxShadow:'0 20px 22px rgba(31,47,37,.11)'}}>
        <SchoolImage n={image} tone="warm" position={image<3?'center 40%':'center'}/>
        <div style={{position:'absolute',inset:0,background:'linear-gradient(90deg,rgba(243,221,171,.06),transparent,rgba(255,238,190,.14))',mixBlendMode:'screen'}}/>
        <LightSweep/>
      </div>
      <div style={{position:'absolute',right:108,top:361,width:204,height:200,transform:`rotate(${-8+p*3}deg)`,
        border:`1px solid rgba(255,253,243,.58)`,borderRadius:'50%',opacity:.62}}/>
      <svg width="1920" height="1080" style={{position:'absolute',inset:0,pointerEvents:'none'}}>
        <path d="M164 682 H508 M1416 682 H1756" stroke={PALETTE.accentPrimary} opacity=".5" strokeWidth="1"/>
        <path d="M1570 610 Q1600 571 1612 518 Q1602 557 1631 590 M1611 533 Q1586 524 1582 504 M1615 555 Q1643 546 1647 527 M1601 577 Q1580 569 1575 553" fill="none" stroke={PALETTE.leaf} opacity=".4" strokeWidth="1.3"/>
      </svg>
      <SafeStage>
        <SmallLabel style={{position:'absolute',left:7,top:4,fontSize:15,letterSpacing:4,color:PALETTE.white,
          textShadow:'0 1px 8px rgba(0,0,0,.32)',opacity:text}}>DÙ ĐI MUÔN NẺO</SmallLabel>
        <div style={{position:'absolute',left:70,right:70,top:537,textAlign:'center',opacity:1-dedication}}>
          <SmallLabel style={{fontSize:15,letterSpacing:6,color:PALETTE.accentPrimary}}>NẮNG CÒN Ở LẠI</SmallLabel>
          <div style={{width:76,height:2,margin:'24px auto 22px',background:PALETTE.accentPrimary}}/>
          <LyricText globalFrame={globalFrame} size={73} align="center"
            fallback={globalFrame>lastLyricEnd+38?'Nắng còn ở lại.':undefined}
            style={{minHeight:0,lineHeight:1.24,color:PALETTE.inkPrimary}}/>
        </div>
        <div style={{position:'absolute',left:0,right:0,top:527,textAlign:'center',opacity:dedication,
          transform:`translateY(${(1-dedication)*13}px)`}}>
          <SmallLabel style={{fontSize:15,letterSpacing:6,color:PALETTE.accentPrimary}}>NẮNG CÒN Ở LẠI</SmallLabel>
          <div style={{fontFamily:FONTS.display,fontWeight:600,fontSize:111,lineHeight:1.16,
            letterSpacing:-2,color:PALETTE.inkPrimary,marginTop:10}}>Nhớ mãi, Đình Lập.</div>
          <div style={{fontFamily:FONTS.display,fontStyle:'italic',fontSize:35,lineHeight:1.4,
            color:PALETTE.inkMuted,marginTop:12}}>Gửi mái trường, thầy cô và những mùa thanh xuân.</div>
          <div style={{width:76,height:2,margin:'26px auto 21px',background:PALETTE.accentPrimary}}/>
          <SmallLabel style={{fontSize:13,letterSpacing:3.5,color:PALETTE.inkMuted}}>THPT ĐÌNH LẬP · 1976 — 2026</SmallLabel>
        </div>
        <SmallLabel style={{position:'absolute',bottom:7,left:0,right:0,textAlign:'center',fontSize:12,
          letterSpacing:2.8,color:PALETTE.inkMuted,opacity:text}}>MỘT NƠI ĐỂ NHỚ · MỘT ĐỜI MANG THEO</SmallLabel>
      </SafeStage>
    </CameraRig>
    <AbsoluteFill style={{background:PALETTE.bgSurface,opacity:ending,pointerEvents:'none'}}/>
  </AbsoluteFill>;
};
