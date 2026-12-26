/// <reference lib="dom.iterable" />
import {useState, useEffect, type ReactNode} from 'react';
import {delayRender, continueRender, cancelRender, staticFile} from 'remotion';

export const rollFont = '"Be Vietnam Pro", "Be Vietnam Pro VN", "Be Vietnam Pro Ext", Arial, sans-serif';
let waiting: Promise<unknown> | undefined;
function loadFonts() {
  const sets = [
    ['latin', 'Be Vietnam Pro'],
    ['vietnamese', 'Be Vietnam Pro VN'],
    ['latin-ext', 'Be Vietnam Pro Ext'],
  ];
  return (waiting ??= Promise.all(
    sets.flatMap(([kind, name]) =>
      [400, 700, 800, 900].map(async (weight) => {
        const url = staticFile(`fonts/roll/be-vietnam-pro-${kind}-${weight}-normal.woff2`);
        const face = await new FontFace(name, `url("${url}")`, {weight: String(weight)}).load();
        document.fonts.add(face);
      }),
    ),
  ));
}
export const RollFonts = ({children}: {children: ReactNode}) => {
  const [handle] = useState(() => delayRender('Loading Vietnamese lettering'));
  const [ready, setReady] = useState(false);
  useEffect(() => {
    loadFonts()
      .then(() => setReady(true))
      .catch(cancelRender);
  }, []);
  useEffect(() => {
    if (ready) continueRender(handle);
  }, [ready, handle]);
  return ready ? <>{children}</> : null;
};
let ctx: CanvasRenderingContext2D | null = null;
export const fit = (text: string, px: number, maxWidth: number, weight = 900) => {
  if (typeof document === 'undefined') return px;
  ctx ??= document.createElement('canvas').getContext('2d');
  if (!ctx) throw Error('Font metrics unavailable');
  ctx.font = `${weight} ${px}px ${rollFont}`;
  const width = ctx.measureText(text).width;
  const size = Math.min(px, Math.floor((px * (maxWidth - 8)) / Math.max(1, width)));
  if (size < px * 0.69) throw Error('Roll text exceeds reserved area ' + text);
  return size;
};
