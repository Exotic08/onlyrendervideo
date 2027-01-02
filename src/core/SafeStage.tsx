import React from 'react';
import {AbsoluteFill} from 'remotion';
export const SafeStage: React.FC<React.PropsWithChildren<{style?: React.CSSProperties; aspect?: '16:9' | '9:16' | '1:1'}>> = ({children,style,aspect='16:9'}) => (
  <AbsoluteFill style={{top: aspect === '9:16' ? '14%' : '10%', bottom: aspect === '9:16' ? '22%' : '10%', left: aspect === '9:16' ? '6%' : 'calc(8% + 12px)', right: aspect === '9:16' ? '15%' : 'calc(8% + 12px)', width: 'auto', height: 'auto', ...style}}>{children}</AbsoluteFill>
);
