import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {camera, cues, W, H} from './timeline';
import {SharedDefs, tr} from './components/Ink';
import {LandscapeScene} from './components/LandscapeScene';
import {WinterScene} from './components/WinterScene';
import {SnowAndBlizzard,GentleSnow} from './components/SnowAndBlizzard';
import {TitleSequence} from './components/TitleSequence';
import {SoundLayer} from './components/SoundLayer';

export const Christmas11A1 = () => {
  const f=useCurrentFrame();
  const {x,y,zoom}=camera(f);
  return <AbsoluteFill style={{backgroundColor:'#faffff'}}>
    <svg viewBox="0 0 1920 1080" width={W} height={H} xmlns="http://www.w3.org/2000/svg">
      <SharedDefs/>
      <g transform={tr(W/2+x,H/2+y,zoom)+tr(-W/2,-H/2)}>
        {f<cues.cover?<LandscapeScene f={f}/>:null}
        {f>=cues.clear?<><WinterScene f={f}/><GentleSnow f={f}/>
          <TitleSequence f={f}/><GentleSnow f={f} front/></>:null}
        <SnowAndBlizzard f={f}/>
      </g>
    </svg>
    <SoundLayer/>
  </AbsoluteFill>;
};
