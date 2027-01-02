import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
export const CameraRig: React.FC<React.PropsWithChildren<{strength?:number; drift?:number}>> = ({children,strength=1,drift=0}) => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{perspective: 2400,overflow:'hidden'}}><AbsoluteFill style={{transformStyle:'preserve-3d',transform:`translate3d(${Math.sin(frame/139+drift)*7*strength}px,${Math.sin(frame/171+drift)*4*strength}px,0) rotateY(${Math.sin(frame/211+drift)*.22*strength}deg)`}}>{children}</AbsoluteFill></AbsoluteFill>;
};
