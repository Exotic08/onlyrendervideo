import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, staticFile, useCurrentFrame, interpolate} from 'remotion';
import {FONTS,PALETTE,clipPath,photoPath} from './DesignContract';
export const Paper: React.FC<{blue?:boolean; dark?:boolean}> = ({blue=false,dark=false}) => <AbsoluteFill style={{background:dark?PALETTE.bgDeep:blue?PALETTE.blue:PALETTE.bgSurface}}><Img src={staticFile(`assets/materials/${blue?'cyanotype-paper.jpg':dark?'album-stock.jpg':'cotton-paper.jpg'}`)} style={{width:'100%',height:'100%',objectFit:'cover',opacity:dark?.12:blue?.5:.6,mixBlendMode:dark?'screen':'multiply'}}/></AbsoluteFill>;
// The photograph continues its slow traverse after the paper reveal has settled.
// Overscan contains the move within the print, keeping its border and type still.
export const photoMotion = (frame:number,n=1,speed=1) => {
 const seconds=frame/30;
 const direction=n%2===0?-1:1;
 return `translate3d(${(4.8-seconds*.65*speed)*direction}%,${-.8+seconds*.085}%,0) scale(${1.15+seconds*.001+Math.max(0,speed-1)*.08})`;
};
export const SchoolImage: React.FC<{n:number;style?:React.CSSProperties;fit?:'cover'|'contain';tone?:'warm'|'blue'|'mono';position?:string;motionSpeed?:number}> = ({n,style,fit='cover',tone='warm',position='center',motionSpeed=1}) => {
 const frame=useCurrentFrame();
 return <Img src={staticFile(photoPath(n))} style={{width:'100%',height:'100%',objectFit:fit,objectPosition:position,filter:tone==='blue'?'grayscale(1) contrast(1.04) brightness(1.24)':tone==='mono'?'grayscale(1) contrast(.94) brightness(1.18)':'saturate(.80) brightness(1.13) contrast(.96)',...style,transform:fit==='contain'?style?.transform:`${style?.transform??''} ${photoMotion(frame,n,motionSpeed)}`}}/>;
};
export const SchoolClip: React.FC<{n:number;style?:React.CSSProperties}> = ({n,style}) => <OffthreadVideo src={staticFile(clipPath(n))} muted style={{width:'100%',height:'100%',objectFit:'cover',filter:'saturate(.82) brightness(1.12) contrast(.98)',...style}}/>;
export const SmallLabel:React.FC<React.PropsWithChildren<{style?:React.CSSProperties}>>=({children,style})=><div style={{fontFamily:FONTS.uiSans,fontWeight:500,fontSize:18,letterSpacing:4,lineHeight:1.8,textTransform:'uppercase',...style}}>{children}</div>;
export const RedRule:React.FC<{width?:number;style?:React.CSSProperties}>=({width=90,style})=><div style={{width,height:2,background:PALETTE.accentPrimary,...style}}/>;
export const Ruling:React.FC<{blue?:boolean}>=({blue=false})=><AbsoluteFill style={{pointerEvents:'none',opacity:blue?.13:.075,backgroundImage:`linear-gradient(${blue?'#fff':PALETTE.inkPrimary} 1px, transparent 1px)`,backgroundSize:'100% 58px',backgroundPosition:'0 26px'}}/>;
export const LightSweep:React.FC<{warm?:boolean}>=({warm=true})=>{
 const f=useCurrentFrame();return <AbsoluteFill style={{pointerEvents:'none',transform:`translateX(${-35+f*.18}%) rotate(-18deg) scale(1.5)`,background:`linear-gradient(90deg,transparent 40%,${warm?'rgba(255,219,150,.14)':'rgba(221,240,237,.16)'} 50%,transparent 62%)`,mixBlendMode:'screen'}}/>;
};
export const PageNumber:React.FC<{index:number;light?:boolean}>=({index,light})=><div style={{position:'absolute',bottom:74,right:154,fontFamily:FONTS.uiSans,fontSize:17,letterSpacing:3,color:light?PALETTE.paper:PALETTE.inkMuted}}>{String(index+1).padStart(2,'0')} / ĐÌNH LẬP</div>;
export const PrintedTitle:React.FC<{text:string;size?:number;style?:React.CSSProperties}>=({text,size=112,style})=>{
 const f=useCurrentFrame();return <div style={{fontFamily:FONTS.display,fontWeight:500,fontSize:size,lineHeight:1.03,letterSpacing:-2,color:PALETTE.inkPrimary,opacity:interpolate(f,[5,36],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}),transform:`translateY(${interpolate(f,[5,40],[24,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}px)`,...style}}>{text}</div>;
};
