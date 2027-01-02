import {useCurrentFrame} from 'remotion';
import telemetry from '../data/audio-telemetry.json';
import type {SceneSpec} from './DesignContract';
export const useSceneMotion = (scene: SceneSpec) => {
  const frame = useCurrentFrame();
  const globalFrame = scene.startFrame + frame;
  const d = scene.endFrame - scene.startFrame;
  const a = telemetry.frames[Math.max(0, Math.min(telemetry.frames.length-1,globalFrame))];
  let beat = 0;
  for (const b of telemetry.beatFrames) {if (b > globalFrame) break; const v = Math.exp(-(globalFrame-b)/5); if (v > beat) beat=v;}
  return {frame,globalFrame,duration:d,p:Math.min(1,Math.max(0,frame/d)),rms:a?.rms??0,beat};
};
