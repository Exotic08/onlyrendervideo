import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile} from 'remotion';
import {CameraRig} from '../../core/CameraRig';
import {FONTS, PALETTE, photoPath, type SceneProps} from '../../core/DesignContract';
import {LyricText} from '../../core/LyricText';
import {SafeStage} from '../../core/SafeStage';
import {LightSweep, Paper, SchoolImage, SmallLabel,photoMotion} from '../../core/Surfaces';
import {useSceneMotion} from '../../core/audioHooks';

const Headline: React.FC<{text:string;size?:number;style?:React.CSSProperties}> = ({text,size=142,style}) => (
  <div style={{fontFamily:FONTS.display,fontWeight:600,fontSize:size,lineHeight:.94,letterSpacing:-2.7,color:PALETTE.inkPrimary,...style}}>{text}</div>
);

/** A single real school panorama is opened into a colonnade of nine paper arches. */
const Arcade: React.FC<SceneProps> = ({scene}) => {
  const {p,beat,frame,globalFrame} = useSceneMotion(scene);
  const opening=interpolate(frame,[0,54],[.20,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  const width=1548;
  const slit=width/9;
  return <>
    <Paper/>
    <AbsoluteFill style={{background:'radial-gradient(ellipse at 78% 18%,rgba(255,228,155,.36),transparent 55%)'}}/>
    <div style={{position:'absolute',left:142,top:787,width:1636,height:23,background:'linear-gradient(180deg,rgba(49,41,24,.12),transparent)',transform:'perspective(800px) rotateX(62deg)'}}/>
    <SafeStage>
      <SmallLabel style={{position:'absolute',left:14,top:10,color:PALETTE.accentPrimary}}>{scene.kicker || 'Từ mái trường, mở những chân trời'}</SmallLabel>
      <Headline text={scene.title} size={scene.title.length>23?116:142} style={{position:'absolute',left:10,top:77,width:1560}}/>
      <div style={{position:'absolute',left:25,top:272,width,height:395,perspective:1600,transform:`translateY(${(1-opening)*20}px) scale(${1+p*.016+beat*.0015})`,transformOrigin:'50% 100%'}}>
        {Array.from({length:9},(_,i)=>{
          const height=354+Math.sin(i/8*Math.PI)*41;
          const delay=i*.025;
          const q=Math.max(.01,opening-delay);
          return <div key={i} style={{position:'absolute',left:i*slit,bottom:0,width:slit-10,height,transformStyle:'preserve-3d',transformOrigin:'0 100%',transform:`rotateY(${(1-q)*-62+Math.sin(p*Math.PI+i*.3)*1.8+beat*.55}deg)`,boxShadow:'6px 9px 12px rgba(57,44,26,.17)'}}>
            <div style={{position:'absolute',inset:0,borderRadius:`${slit/2}px ${slit/2}px 0 0`,background:PALETTE.paper,border:'8px solid #fcf8e9',overflow:'hidden'}}>
              <Img src={staticFile(photoPath(scene.photos[0]??13))} style={{position:'absolute',width:width,height:405,left:-i*slit,top:height-405,objectFit:'cover',filter:'brightness(1.14) saturate(.8) contrast(.98)',transform:photoMotion(frame,scene.photos[0]??13)}}/>
              <AbsoluteFill style={{background:'linear-gradient(90deg,rgba(255,238,190,.16),transparent 50%,rgba(36,42,28,.10))'}}/>
            </div>
          </div>;
        })}
      </div>
      <svg width="1570" height="30" style={{position:'absolute',left:16,top:683,overflow:'visible'}}>
        <path d={`M0 19C350 19 600 ${8-p*4} 890 11S1330 11 1570 ${4+p*5}`} stroke={PALETTE.accentPrimary} strokeWidth="2" fill="none"/>
      </svg>
      <div style={{position:'absolute',left:76,top:713,width:1456,height:153}}>
        <LyricText globalFrame={globalFrame} size={56} align="center" style={{lineHeight:1.16,minHeight:0}} fallback="Từ mái trường, ước mơ bay xa."/>
      </div>
    </SafeStage>
    <LightSweep/>
  </>;
};

/** Three photographic planes ascend like the school stairs: a physical route into the future. */
const Ascent: React.FC<SceneProps> = ({scene}) => {
  const {p,beat,frame,globalFrame} = useSceneMotion(scene);
  const rise=interpolate(frame,[0,45],[40,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  const planes=[
    {x:20,y:405,w:620,h:232,rot:-2.0,n:scene.photos[0]??17},
    {x:522,y:308,w:620,h:232,rot:.6,n:scene.photos[1]??20},
    {x:1018,y:202,w:532,h:238,rot:2.1,n:scene.photos[2]??15},
  ];
  return <>
    <Paper/>
    <AbsoluteFill style={{background:'linear-gradient(165deg,rgba(255,233,180,.25),transparent 70%)'}}/>
    <div style={{position:'absolute',left:0,right:0,top:802,height:278,background:'linear-gradient(180deg,rgba(217,200,160,.17),rgba(255,253,239,.20))'}}/>
    <SafeStage>
      <SmallLabel style={{position:'absolute',left:15,top:9,color:PALETTE.accentPrimary}}>{scene.kicker || 'Tiếp nối những ước mơ'}</SmallLabel>
      <Headline text={scene.title} size={scene.title.length>22?112:136} style={{position:'absolute',left:13,top:78,width:1090}}/>
      <svg width="1580" height="570" viewBox="0 0 1580 570" style={{position:'absolute',left:12,top:205,overflow:'visible'}}>
        <path d="M0 470H440V368H943V260H1548" fill="none" stroke={PALETTE.accentPrimary} strokeWidth="2"/>
        <path d="M0 484H454V382H957V274H1548" fill="none" stroke={PALETTE.accentPrimary} opacity=".20" strokeWidth="1"/>
      </svg>
      {planes.map((v,i)=><div key={i} style={{position:'absolute',left:v.x+p*(i-1)*12,top:v.y+rise*(1-i*.15),width:v.w,height:v.h,padding:12,background:'#fffcf0',boxShadow:'0 3px 4px rgba(48,38,25,.08), 10px 22px 24px -12px rgba(51,41,26,.27)',transform:`perspective(1700px) rotateY(${-5+i*4+beat*.7}deg) rotate(${v.rot+p*(i-1)*.35}deg)`,transformOrigin:'50% 100%'}}>
        <div style={{width:'100%',height:'100%',overflow:'hidden'}}><SchoolImage n={v.n} style={{transform:`scale(${1.025+p*.035})`}}/></div>
        <div style={{position:'absolute',bottom:-17,left:7,right:-8,height:9,background:'linear-gradient(90deg,#d7c9a7,#eee6ce)',transform:'skewX(34deg)',opacity:.75}}/>
      </div>)}
      <div style={{position:'absolute',left:94,top:713,width:1416,height:153}}>
        <LyricText globalFrame={globalFrame} size={56} align="center" style={{lineHeight:1.16,minHeight:0}} fallback="Tiếp nối một hành trình, nâng cánh những ước mơ."/>
      </div>
    </SafeStage>
    <LightSweep/>
  </>;
};

/** A monumental page faces a luminous, folded real-school photograph. */
const Horizon: React.FC<SceneProps> = ({scene}) => {
  const {p,beat,frame,globalFrame} = useSceneMotion(scene);
  const open=interpolate(frame,[0,48],[.7,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  const n=scene.photos[0]??11;
  return <>
    <Paper/>
    <AbsoluteFill style={{background:'linear-gradient(90deg,rgba(255,252,228,.30),transparent 47%,rgba(227,200,142,.17))'}}/>
    <div style={{position:'absolute',left:880,top:100,width:994,height:827,perspective:1800}}>
      {[0,1,2].map(i=><div key={i} style={{position:'absolute',left:i*312,top:i===1?0:30,width:321,height:i===1?750:720,overflow:'hidden',transformOrigin:i%2?'0 50%':'100% 50%',transform:`rotateY(${(i%2?-1:1)*(13+(1-open)*30+beat*.65)}deg) translateZ(${i===1?20:0}px)`,boxShadow:i===0?'15px 20px 30px rgba(40,32,17,.15)':undefined,background:PALETTE.paper,borderTop:'12px solid #fffbec',borderBottom:'12px solid #fffbec'}}>
        <Img src={staticFile(photoPath(n))} style={{position:'absolute',left:-i*312,width:972,height:750,objectFit:'cover',objectPosition:'center',filter:'brightness(1.15) saturate(.82) contrast(.98)',transform:`scale(${1.02+p*.035}) ${photoMotion(frame,n)}`}}/>
        <AbsoluteFill style={{background:i%2?'linear-gradient(90deg,rgba(42,34,19,.18),transparent 60%)':'linear-gradient(90deg,transparent,rgba(255,238,183,.22))'}}/>
      </div>)}
    </div>
    <SafeStage>
      <SmallLabel style={{position:'absolute',left:14,top:12,color:PALETTE.accentPrimary,maxWidth:650}}>{scene.kicker || 'Tự hào ngôi trường của chúng ta'}</SmallLabel>
      <Headline text={scene.title} size={scene.title.length>21?113:142} style={{position:'absolute',left:10,top:111,width:639,lineHeight:1.0}}/>
      <svg width="636" height="42" style={{position:'absolute',left:14,top:398,overflow:'visible'}}>
        <path d="M0 31H295L361 4L426 31H636" fill="none" stroke={PALETTE.accentPrimary} strokeWidth="2"/>
        <path d="M304 31L361 12L418 31" fill="none" stroke={PALETTE.accentPrimary} opacity=".36" strokeWidth="1"/>
      </svg>
      <div style={{position:'absolute',left:12,top:489,width:635,height:341,overflow:'hidden'}}>
        <LyricText globalFrame={globalFrame} size={56} fallback="Tự hào mái trường, tiếp nối ngày mai." style={{maxWidth:630}}/>
      </div>
    </SafeStage>
    <LightSweep/>
  </>;
};

export const ChorusScene: React.FC<SceneProps> = ({scene}) => {
  const mode=((scene.variation%3)+3)%3;
  return <CameraRig strength={1.3} drift={scene.index*.4}>
    {mode===0?<Arcade scene={scene}/>:mode===1?<Ascent scene={scene}/>:<Horizon scene={scene}/>}
  </CameraRig>;
};
