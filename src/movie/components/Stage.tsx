import {AbsoluteFill} from 'remotion';
import {SharedDefs} from '../../components/Ink';
import {GentleSnow} from '../../components/SnowAndBlizzard';
import {WinterScene} from '../../components/WinterScene';

export const CharacterRollBackdrop = ({frame}: {frame: number}) => {
  // Reuse the existing Intro v2 night scene and snow palette as a direct visual bridge.
  const sceneFrame = 145 + frame * 0.075;
  return <AbsoluteFill>
    <svg viewBox="0 0 1920 1080" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <SharedDefs />
      <WinterScene f={sceneFrame} />
      <GentleSnow f={sceneFrame} />
      <GentleSnow f={sceneFrame} front />
    </svg>
  </AbsoluteFill>;
};

export const StageVignette = () => <AbsoluteFill style={{
  pointerEvents: 'none',
  background: 'linear-gradient(90deg, rgba(3,13,42,.22), transparent 55%, rgba(6,17,49,.2)), radial-gradient(ellipse at 50% 45%, transparent 42%, rgba(2,11,36,.34) 100%)',
}} />;
