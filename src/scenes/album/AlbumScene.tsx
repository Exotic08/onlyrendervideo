import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {CameraRig} from '../../core/CameraRig';
import {FONTS, PALETTE, type SceneProps} from '../../core/DesignContract';
import {LyricText} from '../../core/LyricText';
import {SafeStage} from '../../core/SafeStage';
import {LightSweep, Paper, RedRule, Ruling, SchoolImage, SmallLabel} from '../../core/Surfaces';
import {useSceneMotion} from '../../core/audioHooks';

const PhotoMount: React.FC<{
  n: number;
  style?: React.CSSProperties;
  rotation?: number;
  zoom?: number;
  warm?: boolean;
  motionSpeed?: number;
}> = ({n, style, rotation = 0, zoom = 1, warm = true, motionSpeed = 1}) => (
  <div style={{
    position: 'absolute', padding: 12, background: '#fffcf0',
    border: '1px solid rgba(121,94,54,.13)',
    boxShadow: '0 3px 5px rgba(59,43,24,.09), 0 17px 25px -10px rgba(38,33,20,.30)',
    transform: `rotate(${rotation}deg)`, ...style,
  }}>
    <div style={{width: '100%', height: '100%', position: 'relative', overflow: 'hidden', background: '#d9d4bc'}}>
      <SchoolImage n={n} tone={warm ? 'warm' : 'mono'} motionSpeed={motionSpeed} style={{transform: `scale(${zoom})`}} />
      <AbsoluteFill style={{background: 'linear-gradient(116deg,rgba(255,224,165,.10),transparent 50%,rgba(75,50,29,.05))', pointerEvents: 'none'}} />
    </div>
  </div>
);

const Thread: React.FC<{p: number; style?: React.CSSProperties; width?: number}> = ({p, style, width = 410}) => (
  <svg width={width} height="28" viewBox={`0 0 ${width} 28`} style={{position: 'absolute', overflow: 'visible', ...style}}>
    <path d={`M 0 13 C ${width * .23} ${12 + Math.sin(p * Math.PI) * 7}, ${width * .59} 7, ${width} 15`}
      stroke={PALETTE.accentPrimary} fill="none" strokeWidth="1.6" opacity=".74" />
    <path d={`M ${width - 19} 15 C ${width + 9} -1, ${width + 9} 33, ${width - 9} 21 C ${width - 25} 9, ${width + 7} 6, ${width} 15`}
      stroke={PALETTE.accentPrimary} fill="none" strokeWidth="1.2" opacity=".66" />
  </svg>
);

const LeafStudy: React.FC<{p: number; left: number; top: number; scale?: number}> = ({p,left,top,scale = 1}) => (
  <svg width="200" height="260" viewBox="0 0 200 260" style={{position:'absolute',left,top,opacity:.22,transform:`rotate(${-12 + p * 2}deg) scale(${scale})`,transformOrigin:'50% 100%'}}>
    <path d="M102 255C98 190 89 130 93 36M96 91C52 108 34 79 30 50C70 49 90 60 96 91M94 131C131 116 143 88 145 61C109 69 94 90 94 131M97 174C55 178 31 157 20 129C59 123 89 136 97 174M99 217C143 201 163 177 171 149C129 152 102 173 99 217" stroke={PALETTE.leaf} strokeWidth="1.2" fill="none" />
    <path d="M92 89L34 54M95 126L142 67M96 171L24 133M100 211L165 155" stroke={PALETTE.leaf} strokeWidth=".7" fill="none" />
  </svg>
);

/** Warm layflat memory book: a panoramic photograph and a letter on facing pages. */
const Layflat: React.FC<SceneProps> = ({scene}) => {
  const {p, globalFrame, frame} = useSceneMotion(scene);
  const arrive = interpolate(frame,[0,34],[24,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  const photo = scene.photos[0] ?? 8;
  return (
    <>
      <Paper />
      <AbsoluteFill style={{background:'linear-gradient(90deg,rgba(129,104,61,.09),transparent 9%,transparent 54%,rgba(74,53,28,.11) 57%,rgba(255,255,234,.32) 58%,transparent 64%)'}} />
      <div style={{position:'absolute',left:1098,top:38,bottom:34,width:1,background:'rgba(83,65,39,.15)',boxShadow:'3px 0 8px rgba(65,45,18,.13)'}} />
      <div style={{position:'absolute',left:100,top:72,right:102,bottom:74,borderTop:'1px solid rgba(107,84,49,.13)',borderBottom:'1px solid rgba(107,84,49,.13)',pointerEvents:'none'}} />
      <SafeStage>
        <SmallLabel style={{position:'absolute',left:14,top:13,color:PALETTE.accentPrimary}}>{scene.kicker || 'Nhớ mãi mái trường'}</SmallLabel>
        <div style={{position:'absolute',left:12,top:68,width:840,fontFamily:FONTS.display,fontSize:84,lineHeight:1.02,letterSpacing:-1.6,color:PALETTE.inkPrimary}}>{scene.title}</div>
        <PhotoMount n={photo} style={{left:10 + p * 8,top:225 + arrive,width:878,height:326,transform:`rotate(${-1.15 + p * .45}deg) translateZ(20px)`}} zoom={1.01 + p * .025} />
        <div style={{position:'absolute',left:56,top:583,fontFamily:FONTS.display,fontSize:28,fontStyle:'italic',color:PALETTE.inkMuted,transform:'rotate(-1deg)'}}>Có một miền ký ức ở lại...</div>
        <PhotoMount n={scene.photos[1] ?? ((photo + 3) % 32) + 1} style={{left:35 + p * 8,top:650,width:365,height:132}} rotation={-3 + p * .8} zoom={1.04 + p * .03} warm={false} />
        <PhotoMount n={scene.photos[2] ?? ((photo + 8) % 32) + 1} style={{left:452 - p * 5,top:642,width:365,height:139}} rotation={2.6 - p * .5} zoom={1.02 + p * .025} />
        <div style={{position:'absolute',left:1028,top:132,width:445,fontFamily:FONTS.display,fontSize:28,fontStyle:'italic',color:PALETTE.inkMuted}}>Gửi những năm tháng thanh xuân</div>
        <RedRule width={58} style={{position:'absolute',left:1031,top:202}} />
        <div style={{position:'absolute',left:1018,top:245,width:510,height:415,overflow:'hidden'}}>
          <LyricText globalFrame={globalFrame} size={56} fallback="Mỗi góc sân, một miền thương nhớ." style={{maxWidth:510}} />
        </div>
        <Thread p={p} style={{left:1030,top:685}} width={438} />
        <div style={{position:'absolute',left:1031,top:750,fontFamily:FONTS.display,fontSize:26,fontStyle:'italic',color:PALETTE.inkMuted}}>Đình Lập — thương nhớ một đời</div>
      </SafeStage>
      <LeafStudy p={p} left={1698} top={721} scale={.88} />
      <LightSweep />
    </>
  );
};

/** The album opens into two photographs and a ruled page spanning the whole spread. */
const Diptych: React.FC<SceneProps> = ({scene}) => {
  const {p,globalFrame,frame} = useSceneMotion(scene);
  const rise=interpolate(frame,[0,40],[20,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  return (
    <>
      <Paper />
      <AbsoluteFill style={{background:'linear-gradient(176deg,rgba(255,251,222,.12),transparent 53%,rgba(163,130,81,.11))'}} />
      <div style={{position:'absolute',left:935,top:78,bottom:82,width:36,background:'linear-gradient(90deg,transparent,rgba(85,62,35,.075),rgba(255,255,241,.32),transparent)'}} />
      <SafeStage>
        <SmallLabel style={{position:'absolute',left:14,top:8,color:PALETTE.accentPrimary}}>{scene.kicker || 'Những tháng năm rực rỡ'}</SmallLabel>
        <div style={{position:'absolute',left:12,top:61,fontFamily:FONTS.display,fontSize:80,lineHeight:1.03,color:PALETTE.inkPrimary,letterSpacing:-1.2,width:1460}}>{scene.title}</div>
        <PhotoMount n={scene.photos[0] ?? 14} style={{left:16 - p * 8,top:205 + rise,width:726,height:278}} rotation={-1.8 + p * .7} zoom={1.01+p*.035} />
        <PhotoMount n={scene.photos[1] ?? 17} style={{left:832 + p * 7,top:224 + rise*.7,width:726,height:278}} rotation={1.4-p*.4} zoom={1.02+p*.03} />
        <div style={{position:'absolute',left:45,top:529,fontFamily:FONTS.display,fontStyle:'italic',fontSize:25,color:PALETTE.inkMuted,transform:'rotate(-1.2deg)'}}>Một thời áo trắng...</div>
        <div style={{position:'absolute',left:1148,top:554,fontFamily:FONTS.display,fontStyle:'italic',fontSize:25,color:PALETTE.inkMuted,transform:'rotate(1.1deg)'}}>... một đời thương nhớ</div>
        <div style={{position:'absolute',left:170,top:592,width:1268,height:204}}>
          <Ruling />
          <LyricText globalFrame={globalFrame} size={58} align="center" style={{position:'relative',paddingTop:5,minHeight:175}} fallback="Có những năm tháng trở thành ký ức đẹp nhất." />
        </div>
        <Thread p={p} width={560} style={{left:516,top:796}} />
      </SafeStage>
      <div style={{position:'absolute',left:-38,top:325,width:240,height:360,background:'linear-gradient(95deg,rgba(122,97,52,.10),transparent)',transform:`rotate(${-9+p*3}deg)`,pointerEvents:'none'}} />
      <LightSweep />
    </>
  );
};

/** A corridor photograph becomes a tall window alongside a handwritten school letter. */
const CorridorLetter: React.FC<SceneProps> = ({scene}) => {
  const {p,globalFrame,frame} = useSceneMotion(scene);
  const reveal=interpolate(frame,[0,42],[40,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  return (
    <>
      <Paper />
      <div style={{position:'absolute',left:0,top:0,bottom:0,width:932,background:'linear-gradient(90deg,rgba(230,216,178,.34),rgba(255,254,239,.36))'}} />
      <div style={{position:'absolute',left:962,top:72,width:772,height:902,background:'rgba(82,60,28,.08)',transform:'rotate(1.5deg)',boxShadow:'8px 8px 18px rgba(61,45,24,.08)'}} />
      <SafeStage>
        <SmallLabel style={{position:'absolute',left:18,top:8,color:PALETTE.accentPrimary}}>{scene.kicker || 'Dưới mái trường thân yêu'}</SmallLabel>
        <div style={{position:'absolute',left:15,top:83,width:660,fontFamily:FONTS.display,fontSize:86,lineHeight:1.02,color:PALETTE.inkPrimary,letterSpacing:-1.4}}>{scene.title}</div>
        <RedRule width={82} style={{position:'absolute',left:20,top:306}} />
        <div style={{position:'absolute',left:18,top:356,width:642,height:365}}>
          <Ruling />
          <LyricText globalFrame={globalFrame} size={56} fallback="Mái trường giữ lại những điều ta thương." style={{position:'relative',maxWidth:630}} />
        </div>
        <div style={{position:'absolute',left:18,top:750,fontFamily:FONTS.display,fontStyle:'italic',fontSize:29,color:PALETTE.inkMuted}}>Gửi lại một lời tri ân.</div>
        <Thread p={p} style={{left:20,top:801}} width={490} />
        <PhotoMount n={scene.photos[0] ?? 31} style={{left:831 + p*5,top:29 + reveal,width:704,height:640}} rotation={1.0-p*.6} zoom={1.02+p*.04} motionSpeed={1.3} />
        <div style={{position:'absolute',left:878,top:711,fontFamily:FONTS.display,fontStyle:'italic',fontSize:28,color:PALETTE.inkMuted,transform:'rotate(.7deg)'}}>{(scene.photos[0]??31)>=28?'Nắng vẫn ở trên hành lang ấy':'Nắng vẫn ở trên mái trường ấy'}</div>
      </SafeStage>
      <div style={{position:'absolute',left:72,top:0,width:128,height:1260,background:'linear-gradient(90deg,transparent,rgba(255,234,170,.16),transparent)',transform:`translateX(${p*680}px) rotate(-28deg)`,pointerEvents:'none'}} />
      <LeafStudy p={p} left={1730} top={814} scale={1.05} />
      <LightSweep />
    </>
  );
};

export const AlbumScene: React.FC<SceneProps> = ({scene}) => {
  const mode=((scene.variation % 3)+3)%3;
  return <CameraRig strength={.8} drift={scene.index*.71}>
    {mode===0?<Layflat scene={scene}/>:mode===1?<Diptych scene={scene}/>:<CorridorLetter scene={scene}/>}
  </CameraRig>;
};
