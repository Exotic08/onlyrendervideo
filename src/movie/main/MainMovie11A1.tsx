import {AbsoluteFill, Sequence, useCurrentFrame} from 'remotion';
import {RollFonts,rollFont} from '../components/RollFonts';
import {Act1Crisis} from './Act1Crisis';import {Act2Team1} from './Act2Team1';import {Act2Team2} from './Act2Team2';import {Act2Team3} from './Act2Team3';import {Act2Team4} from './Act2Team4';import {Act3Climax} from './Act3Climax';import {Act4Finale} from './Act4Finale';
import {VfxDefs} from './VfxPrimitives';import {CastDefs} from './Cast';import {MainAudioTrack} from './MainAudioTrack';
import {MovieHUD} from './MovieHUD';
import {Air25D,StageDefs25D} from './Stage25D';
const scenes = [
  [0, 1050, Act1Crisis],
  [1050, 900, Act2Team1],
  [1950, 900, Act2Team2],
  [2850, 900, Act2Team3],
  [3750, 900, Act2Team4],
  [4650, 1800, Act3Climax],
  [6450, 1200, Act4Finale],
] as const;

export const MainMovie11A1 = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{background:'#080d2e',overflow:'hidden',fontFamily:rollFont}}>
      <RollFonts>
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{position:'absolute',inset:0}}>
          <VfxDefs/>
          <CastDefs/><StageDefs25D/>
          {/* Keep the SVG free of HTML wrappers and give each act its local time. */}
          {scenes.map(([from, duration, Act]) => (
            <Sequence key={from} from={from} durationInFrames={duration} layout="none">
              <Act f={frame - from}/>
            </Sequence>
          ))}
          <Air25D f={frame} warm={frame>=6450?.63:frame>=5720?.42:frame>=3750&&frame<4650?.36:0} strength={frame>=7050?.32:.89}/>
          <MovieHUD f={frame}/>
        </svg>
        <MainAudioTrack/>
      </RollFonts>
    </AbsoluteFill>
  );
};

