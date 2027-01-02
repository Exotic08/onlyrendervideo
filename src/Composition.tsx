import React from 'react';
import {AbsoluteFill,Audio,Img,Sequence,interpolate,staticFile,useCurrentFrame} from 'remotion';
import {SCENES} from './timeline';
import {PALETTE,SPEC,type SceneSpec} from './core/DesignContract';
import {ensureFonts} from './core/fonts';
import {OpeningScene} from './scenes/opening';
import {ClosingScene} from './scenes/closing';
import {AlbumScene} from './scenes/album/AlbumScene';
import {BlueprintScene} from './scenes/blueprint/BlueprintScene';
import {ChorusScene} from './scenes/chorus/ChorusScene';
import {FilmScene} from './scenes/film/FilmScene';

const SceneRenderer:React.FC<{scene:SceneSpec}>=({scene})=>{
 const f=useCurrentFrame();
 const incoming=scene.index===0?1:interpolate(f,[0,21],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
 const kind=scene.kind;
 const Component=kind==='opening'?OpeningScene:kind==='closing'?ClosingScene:kind==='album'?AlbumScene:kind==='blueprint'?BlueprintScene:kind==='chorus'?ChorusScene:FilmScene;
 return <AbsoluteFill style={{clipPath:`polygon(0 0,${incoming*106}% 0,${incoming*106-6}% 100%,0 100%)`,transform:`translateX(${(1-incoming)*25}px)`}}><Component scene={scene}/></AbsoluteFill>;
};
const GlobalFinish:React.FC=()=>{
 const f=useCurrentFrame();
 return <AbsoluteFill style={{pointerEvents:'none'}}>
  <Img src={staticFile('assets/materials/silver-grain.jpg')} style={{position:'absolute',inset:-60,width:2040,height:1200,objectFit:'cover',opacity:.045,mixBlendMode:'soft-light',transform:`translate(${(Math.floor(f/3)%5)*3-6}px,${(Math.floor(f/3)%7)*2-6}px)`}}/>
  <AbsoluteFill style={{background:'radial-gradient(ellipse at 50% 40%,transparent 45%,rgba(32,35,26,.12) 100%)',mixBlendMode:'multiply'}}/>
  <AbsoluteFill style={{background:'rgba(255,226,171,.025)',mixBlendMode:'soft-light'}}/>
  <AbsoluteFill style={{background:PALETTE.bgDeep,opacity:interpolate(f,[SPEC.totalFrames-14,SPEC.totalFrames-1],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}}/>
 </AbsoluteFill>;
};
export const Movie:React.FC=()=>{
 ensureFonts();
 return <AbsoluteFill style={{background:PALETTE.bgSurface,overflow:'hidden'}}>
  <Audio src={staticFile('audio/master.wav')}/>
  {SCENES.map((s,i)=><Sequence key={s.id} name={`${s.id} — ${s.title}`} from={s.startFrame} durationInFrames={Math.min(SPEC.totalFrames-s.startFrame,s.endFrame-s.startFrame+(i<SCENES.length-1?24:0))}><SceneRenderer scene={s}/></Sequence>)}
  <GlobalFinish/>
 </AbsoluteFill>;
};
