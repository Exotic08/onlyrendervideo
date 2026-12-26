import {Composition} from 'remotion';
import {Christmas11A1} from './Christmas11A1';
import {FPS, FRAMES, W, H} from './timeline';
import {CharacterRoll11A1, CharacterRoll11A1Cham} from './CharacterRoll11A1';
import {readingPace} from './movie/readingPace';
import {Remake25D} from './movie/remake25d/Remake25D';
import {MOVIE_FRAMES} from './movie/remake25d/timing';
import {Hero25DTest} from './movie/poc25d/Hero25DTest';

export const Root = () => (
  <>
  <Composition id="Christmas11A1" component={Christmas11A1} durationInFrames={FRAMES}
    fps={FPS} width={W} height={H} />
  <Composition id="CharacterRoll11A1" component={CharacterRoll11A1} durationInFrames={2790}
    fps={FPS} width={W} height={H} />
  <Composition id="CharacterRoll11A1Cham" component={CharacterRoll11A1Cham}
    durationInFrames={readingPace.duration} fps={FPS} width={W} height={H} />
  <Composition id="MainMovie11A1" component={Remake25D} durationInFrames={MOVIE_FRAMES} fps={FPS} width={W} height={H} />
  <Composition id="Hero25DTest" component={Hero25DTest} durationInFrames={1} fps={30} width={1920} height={1080} />
  </>
);
