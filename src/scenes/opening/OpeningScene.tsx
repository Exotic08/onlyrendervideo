import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {CameraRig} from '../../core/CameraRig';
import {FONTS, PALETTE, SceneProps} from '../../core/DesignContract';
import {SafeStage} from '../../core/SafeStage';
import {LightSweep, Paper, SchoolClip, SchoolImage, SmallLabel} from '../../core/Surfaces';
import {useSceneMotion} from '../../core/audioHooks';
import {LyricText} from '../../core/LyricText';

const smooth = (v:number) => {const t=Math.max(0,Math.min(1,v));return t*t*(3-2*t);};

const PrintTurn:React.FC<{frame:number}>=({frame})=>frame>=174&&frame<210?<div style={{position:'absolute',inset:-2,
  transform:`translateX(${interpolate(frame,[174,187,197,210],[-105,0,0,105],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}%)`,
  borderLeft:`2px solid ${PALETTE.accentPrimary}`,boxShadow:'-14px 0 28px rgba(16,47,56,.16)'}}><Paper/></div>:null;

const PaperFibres: React.FC<{frame:number}> = ({frame}) => <svg width="1920" height="1080" style={{position:'absolute',inset:0,pointerEvents:'none'}}>
  {Array.from({length:23},(_,i)=>{
    const x=95+((i*173.43)%1730)+Math.sin(frame/97+i)*14;
    const y=80+((i*101.91+frame*.12)%905);
    return <circle key={i} cx={x} cy={y} r={i%4===0?2:1} fill={PALETTE.accentGlow} opacity={.09+.1*(i%3)}/>;
  })}
</svg>;

/** A school gate becomes the opening cut in a physical book of memories. */
export const OpeningScene:React.FC<SceneProps> = ({scene}) => {
  const {frame,p,globalFrame}=useSceneMotion(scene);
  const reveal=smooth(p/.22);
  const titleIn=smooth((frame-50)/70);
  const aperture=smooth((frame-37)/83);
  const printIn=smooth(frame/20);
  const thread=smooth((frame-38)/100);
  const late=scene.variation%2===1;
  // Switch viewpoints only while the turning print completely covers the image.
  const live=frame<192;

  if(late){
    const imageShift=interpolate(p,[0,1],[-25,18],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
    return <AbsoluteFill style={{overflow:'hidden'}}>
      <Paper/>
      <CameraRig strength={.65} drift={1.4}>
        <div style={{position:'absolute',left:-32,right:-32,top:93,height:655,overflow:'hidden',
          transform:`translateX(${imageShift}px) scale(${1.035+p*.035})`,boxShadow:'0 22px 44px rgba(22,49,45,.15)'}}>
          <SchoolImage n={scene.photos[0]??3} tone="warm" position="50% 48%"/>
          {scene.clip&&live&&<SchoolClip n={scene.clip} style={{position:'absolute',inset:0}}/>}
          <PrintTurn frame={frame}/>
          <div style={{position:'absolute',inset:0,background:'linear-gradient(90deg,rgba(16,47,56,.13),transparent 60%)'}}/>
          <LightSweep/>
        </div>
        <div style={{position:'absolute',left:0,right:0,top:730,bottom:0,background:PALETTE.bgSurface,
          transform:`rotate(${-1.1+p*.2}deg) scale(1.04)`,boxShadow:'0 -7px 15px rgba(43,48,36,.045)'}}/>
        <svg width="1920" height="1080" style={{position:'absolute',inset:0,pointerEvents:'none'}}>
          <path d="M0 747 Q430 730 917 739 T1920 724" stroke={PALETTE.paper} strokeWidth="2" fill="none"/>
        </svg>
        <SafeStage>
          <SmallLabel style={{position:'absolute',top:8,left:0,color:PALETTE.bgSurface,fontSize:17,
            textShadow:'0 1px 8px rgba(0,0,0,.28)',opacity:reveal}}>LẠI VỀ DƯỚI MÁI TRƯỜNG XƯA</SmallLabel>
          <div style={{position:'absolute',left:0,top:620,width:1120,opacity:reveal}}>
            <div style={{fontFamily:FONTS.display,fontStyle:'italic',fontSize:37,color:PALETTE.accentPrimary,
              marginBottom:1,letterSpacing:.1}}>Có một nơi, thời gian vẫn đợi.</div>
            <LyricText globalFrame={globalFrame} size={58} fallback={scene.title} style={{lineHeight:1.17,minHeight:0}}/>
          </div>
          <div style={{position:'absolute',right:0,bottom:12,width:285,textAlign:'right',color:PALETTE.inkPrimary}}>
            <SmallLabel style={{fontSize:14,letterSpacing:3}}>MỘT MIỀN KÝ ỨC</SmallLabel>
            <div style={{height:1,background:PALETTE.accentPrimary,opacity:.45,margin:'15px 0 13px 124px'}}/>
            <SmallLabel style={{fontSize:14,letterSpacing:2}}>THPT ĐÌNH LẬP</SmallLabel>
          </div>
        </SafeStage>
      </CameraRig>
      <PaperFibres frame={frame}/>
    </AbsoluteFill>;
  }

  return <AbsoluteFill style={{overflow:'hidden'}}>
    <Paper/>
    <CameraRig strength={.6}>
      {/* Sunlight falling from a classroom window, a real-world motif of the film. */}
      <div style={{position:'absolute',left:1150,top:-300,width:1050,height:1700,
        transform:`rotate(-28deg) translateX(${p*80}px)`,
        background:'linear-gradient(90deg,transparent,rgba(223,184,120,.10) 25%,rgba(255,253,243,.48) 57%,transparent 75%)'}}/>
      <svg width="1920" height="1080" style={{position:'absolute',inset:0,pointerEvents:'none'}}>
        <path d="M843 913 V497 A455 455 0 0 1 1753 497 V913" stroke={PALETTE.inkPrimary} opacity=".11" strokeWidth="1.1" fill="none"/>
        <path d="M868 913 V497 A430 430 0 0 1 1728 497 V913" stroke={PALETTE.inkPrimary} opacity=".06" strokeWidth="1" fill="none"/>
        <path d="M164 185 H615 M164 194 H300" stroke={PALETTE.accentPrimary} strokeWidth="1" opacity=".45"/>
        <path d="M159 668 H696 Q810 668 810 779 V881 Q810 913 858 913 H890 V354 A435 172 0 0 1 1760 354 V877"
          pathLength="1" strokeDasharray="1 1" strokeDashoffset={1-thread}
          stroke={PALETTE.accentPrimary} strokeWidth="1.55" opacity=".43" fill="none"/>
      </svg>
      {/* First see the complete gate print. The page then folds it into a doorway. */}
      <div style={{position:'absolute',left:154+747*aperture,top:230-47*aperture,
        width:1612-764*aperture,height:589+92*aperture,
        transform:`translate3d(0,${10*(1-printIn)}px,20px) rotate(${.15+aperture*(.9-p*.6)}deg)`,
        opacity:printIn,filter:'drop-shadow(9px 17px 15px rgba(31,47,37,.16))'}}>
        <div style={{position:'absolute',inset:-11,background:PALETTE.white,
          borderRadius:`${12+413*aperture}px ${12+413*aperture}px 2px 2px / ${12+153*aperture}px ${12+153*aperture}px 2px 2px`}}/>
        <div style={{position:'absolute',inset:0,overflow:'hidden',
          borderRadius:`${8+412*aperture}px ${8+412*aperture}px 1px 1px / ${8+152*aperture}px ${8+152*aperture}px 1px 1px`,background:PALETTE.paper}}>
          <div style={{position:'absolute',inset:-1,transform:`scale(${1.005+p*.018})`}}>
            <SchoolImage n={1} position="50% 48%"/>
            {live&&<SchoolClip n={scene.clip??1} style={{position:'absolute',inset:0}}/>}
            <PrintTurn frame={frame}/>
          </div>
          <LightSweep/>
          <div style={{position:'absolute',inset:0,background:'linear-gradient(180deg,rgba(255,241,206,.08),transparent 45%,rgba(16,47,56,.12))'}}/>
        </div>
      </div>
      {/* Binding shadow and blind embossed cover lines. */}
      <div style={{position:'absolute',left:91,top:0,bottom:0,width:1,background:'rgba(67,69,46,.08)',boxShadow:'2px 0 4px rgba(67,69,46,.06)'}}/>
      <SafeStage>
        <SmallLabel style={{position:'absolute',top:26,left:0,color:PALETTE.accentPrimary,fontSize:16,
          letterSpacing:4,opacity:reveal}}>ĐÌNH LẬP · LẠNG SƠN</SmallLabel>
        <div style={{position:'absolute',left:0,top:135,width:792,color:PALETTE.inkPrimary,
          opacity:titleIn,transform:`translateY(${(1-titleIn)*22}px)`}}>
          <div style={{fontFamily:FONTS.display,fontWeight:500,fontSize:115,lineHeight:1.02,letterSpacing:2,
            textShadow:'0 1px 0 rgba(255,253,243,.8)'}}>NHỚ MÃI</div>
          <div style={{fontFamily:FONTS.display,fontWeight:500,fontStyle:'italic',fontSize:49,
            lineHeight:1.7,color:PALETTE.accentPrimary,marginLeft:5}}>trường THPT</div>
          <div style={{fontFamily:FONTS.display,fontWeight:600,fontSize:179,lineHeight:1.06,
            letterSpacing:-6,marginLeft:-7,textShadow:'0 1px 0 rgba(255,253,243,.7)'}}>Đình Lập</div>
          <div style={{width:90,height:2,background:PALETTE.accentPrimary,margin:'34px 0 27px 5px',
            transform:`scaleX(${reveal})`,transformOrigin:'left'}}/>
          <div style={{fontFamily:FONTS.display,fontStyle:'italic',fontSize:32,lineHeight:1.55,
            color:PALETTE.inkMuted,marginLeft:4}}>Một miền ký ức<br/>Một trời thương nhớ</div>
        </div>
        <div style={{position:'absolute',left:4,bottom:27,opacity:reveal,color:PALETTE.inkPrimary}}>
          <SmallLabel style={{fontSize:14,letterSpacing:2.6}}>NHỮNG NĂM THÁNG Ở LẠI</SmallLabel>
          <div style={{fontFamily:FONTS.display,fontSize:29,letterSpacing:4,marginTop:6}}>1976 <span style={{fontSize:20,color:PALETTE.accentPrimary}}>—</span> 2026</div>
        </div>
        <SmallLabel style={{position:'absolute',right:29,bottom:14,fontSize:14,letterSpacing:2.5,
          color:PALETTE.inkPrimary,opacity:reveal}}>NẮNG CÒN Ở LẠI</SmallLabel>
      </SafeStage>
    </CameraRig>
    <PaperFibres frame={frame}/>
  </AbsoluteFill>;
};
