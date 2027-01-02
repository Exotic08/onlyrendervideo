import React from 'react';
import {Composition} from 'remotion';
import {Movie} from './Composition';
import {SPEC} from './core/DesignContract';
export const Root:React.FC=()=> <Composition id="THPTDINHLAP" component={Movie} width={SPEC.width} height={SPEC.height} fps={SPEC.fps} durationInFrames={SPEC.totalFrames} calculateMetadata={()=>({durationInFrames:Math.ceil(SPEC.durationSec*SPEC.fps)})}/>;
