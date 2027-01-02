import React from 'react';
import {interpolate} from 'remotion';
import timing from '../data/word-timing.json';
import {FONTS,PALETTE} from './DesignContract';
export type TimedWord={word:string;startFrame:number;endFrame:number};
export type TimedPhrase={id:string;type?:string;text?:string;startFrame:number;endFrame:number;words?:TimedWord[]};
const phrases = (timing as {phrases:TimedPhrase[]}).phrases;
export const getPhrase = (frame:number) => {
  const vocal=phrases.filter(p=>p.type!=='instrumental'&&p.words?.length);
  const exact=vocal.find(p=>frame>=p.startFrame&&frame<p.endFrame);
  if(exact)return exact;
  const previous=vocal.filter(p=>p.endFrame<=frame).at(-1);
  return previous&&frame-previous.endFrame<38?previous:undefined;
};
export const LyricText:React.FC<{globalFrame:number;size?:number;color?:string;style?:React.CSSProperties;fallback?:string;align?:'left'|'center'|'right'}>=({globalFrame,size=56,color=PALETTE.inkPrimary,style,fallback,align='left'})=>{
 const phrase=getPhrase(globalFrame);
 const opacity=phrase?interpolate(globalFrame,[phrase.startFrame-4,phrase.startFrame+3,phrase.endFrame+20,phrase.endFrame+38],[0,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}):.9;
 return <div style={{fontFamily:FONTS.lyricSerif,fontSize:size,fontWeight:500,lineHeight:1.32,letterSpacing:-.25,color,textAlign:align,opacity,minHeight:size*2.9,...style}}>
  {phrase?.words?.map((w,i)=><React.Fragment key={`${phrase.id}-${i}`}><span style={{display:'inline-block',opacity:interpolate(globalFrame,[w.startFrame-3,w.startFrame+3],[.40,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}),transform:`translateY(${interpolate(globalFrame,[w.startFrame-3,w.startFrame+5],[3,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}px)`}}>{w.word}</span>{' '}</React.Fragment>)??fallback}
 </div>;
};
