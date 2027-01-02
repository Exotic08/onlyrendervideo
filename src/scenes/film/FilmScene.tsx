import React from 'react';
import {AbsoluteFill,Img,interpolate,staticFile} from 'remotion';
import {FONTS,PALETTE,type SceneProps} from '../../core/DesignContract';
import {useSceneMotion} from '../../core/audioHooks';
import {CameraRig} from '../../core/CameraRig';
import {SafeStage} from '../../core/SafeStage';
import {LyricText,getPhrase} from '../../core/LyricText';
import {LightSweep,Paper,SchoolClip,SchoolImage,SmallLabel,photoMotion} from '../../core/Surfaces';

export const FilmScene:React.FC<SceneProps>=({scene})=>{
 const {frame,globalFrame,p,beat}=useSceneMotion(scene);
 const variation=scene.variation%3;
 const moving=frame<209;
 const hasVocal=!!getPhrase(globalFrame);
 const reveal=interpolate(frame,[0,34],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
 return <AbsoluteFill style={{background:PALETTE.bgSurface,color:PALETTE.inkPrimary}}>
  <Paper/>
  <CameraRig strength={.65}>
   <div style={{position:'absolute',left:-30,top:variation===2?84:105,width:1980,height:variation===2?715:690,overflow:'hidden',boxShadow:'0 30px 65px rgba(16,47,56,.22)',clipPath:`inset(0 ${Math.max(0,(1-reveal)*45)}% 0 0)`}}>
    <div style={{position:'absolute',inset:-10,transform:`scale(${1.025+Math.max(0,p-.5)*.035}) translate(${Math.max(0,p-.5)*18}px,0)`}}>
     {scene.clip?<div style={{position:'absolute',inset:0,transform:photoMotion(frame,scene.clip)}}>
      {/* The held print is exactly source frame 209, in the same camera plane. */}
      <Img src={staticFile(`assets/source/clip-${String(scene.clip).padStart(2,'0')}-hold.jpg`)} style={{position:'absolute',inset:0,display:'block',width:'100%',height:'100%',objectFit:'cover',filter:'saturate(.82) brightness(1.12) contrast(.98)'}}/>
      {moving?<SchoolClip n={scene.clip} style={{position:'absolute',inset:0,display:'block'}}/>:null}
     </div>:<SchoolImage n={scene.photos[0]}/>}
    </div>
    <div style={{position:'absolute',inset:0,background:'linear-gradient(90deg,rgba(23,48,43,.15),transparent 30%,rgba(233,191,124,.10))'}}/>
    {/* Warm light enters across the photographic surface, not across a subtitle overlay. */}
    <LightSweep/>
    {variation===2?<div style={{position:'absolute',top:0,bottom:0,left:900+p*160,width:3,background:'rgba(255,244,211,.6)',boxShadow:'15px 0 45px rgba(255,224,152,.3)'}}/>:null}
   </div>
   <div style={{position:'absolute',left:116,top:81,width:1688,height:741,border:'1px solid rgba(244,239,223,.8)',pointerEvents:'none'}}/>
   <div style={{position:'absolute',left:0,right:0,top:800,bottom:0,background:PALETTE.bgSurface}}>
    <Img src={staticFile('assets/materials/cotton-paper.jpg')} style={{width:'100%',height:'100%',objectFit:'cover',opacity:.45,mixBlendMode:'multiply'}}/>
   </div>
  </CameraRig>
  <SafeStage>
   <div style={{position:'absolute',top:20,left:20,height:40,display:'flex',alignItems:'center',gap:22,color:PALETTE.white}}><div style={{width:30,height:1,background:'currentColor'}}/><SmallLabel style={{fontSize:16,letterSpacing:4,textShadow:'0 1px 7px rgba(0,0,0,.5)'}}>THPT ĐÌNH LẬP</SmallLabel></div>
   <div style={{position:'absolute',left:0,right:0,top:702,height:146,display:'flex',alignItems:'center',gap:42}}>
    <div style={{width:235,flexShrink:0,borderRight:`1px solid ${PALETTE.accentPrimary}`,paddingRight:24}}><SmallLabel style={{fontSize:13,letterSpacing:2,color:PALETTE.accentPrimary}}>LƯU BÚT</SmallLabel><div style={{fontFamily:FONTS.display,fontSize:32,lineHeight:1.05,marginTop:8}}>{scene.title}</div></div>
    <LyricText globalFrame={globalFrame} size={hasVocal?52:48} fallback={scene.kicker.charAt(0)+scene.kicker.slice(1).toLocaleLowerCase('vi')} style={{minHeight:0,flex:1,lineHeight:1.18}}/>
   </div>
   {/* The red ruled line links the physical photograph to the paper margin. */}
   <svg width="1612" height="8" style={{position:'absolute',left:0,top:698,overflow:'visible'}}><path d={`M0 4H${240+p*1190}`} fill="none" stroke={PALETTE.accentPrimary} strokeWidth={1.4}/><circle cx={240+p*1190} cy="4" r={2.5+beat*.7} fill={PALETTE.accentPrimary}/></svg>
  </SafeStage>
 </AbsoluteFill>;
};
