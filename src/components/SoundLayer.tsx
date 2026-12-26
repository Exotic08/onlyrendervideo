import {Html5Audio, Sequence, staticFile} from 'remotion';
import {chime, cues, FRAMES} from '../timeline';

type Sound = 'birds' | 'blizzard' | 'whoosh' | 'tree_thud' | 'tree_thud_2' |
  'star_sparkle' | 'star_sparkle_2' | 'jump_pop' | 'jump_pop_2' | 'jump_pop_3' |
  'jump_pop_4' | 'christmas_bell' | 'winter_box';
type Hit = [name:Sound, frame:number, length:number, gain:number, rate?:number];

// The samples contain their own attack and release envelopes, down to the
// final PCM sample. Avoid frame-quantized volume ramps on the bell decay.
export const score: Hit[] = [
  ['birds',0,99,.46],
  ['blizzard',54,126,.72],
  ['christmas_bell',cues.clear+8,56,.18,.75],
  ['winter_box',150,FRAMES-150,10**(-20/20)],
  ['whoosh',cues.slide,52,.58],
  ['tree_thud',cues.trees[0],18,.74],
  ['tree_thud_2',cues.trees[1],18,.86],
  ['star_sparkle',cues.stars[0],34,.40],
  ['star_sparkle_2',cues.stars[1],34,.50],
  ['jump_pop',cues.hops[0],17,.79],
  ['jump_pop_2',cues.hops[1],17,.66],
  ['jump_pop_3',cues.hops[2],17,.82],
  ['jump_pop_4',cues.hops[3],17,.67],
  ['christmas_bell',chime,FRAMES-chime,.78],
];

export const SoundLayer = () => <>
  {score.map(([name,from,length,gain,rate=1])=>
    <Sequence key={name+from} from={from} durationInFrames={length} name={name} layout="none">
      <Html5Audio src={staticFile('sfx/'+name+'.wav')} playbackRate={rate}
        preservePitch={false} volume={gain}/>
    </Sequence>
  )}
</>;
