import {cancelRender, continueRender, delayRender, staticFile} from 'remotion';
let started = false;
export const ensureFonts = () => {
  if (started || typeof document === 'undefined') return;
  started = true;
  const handle = delayRender('Loading local Vietnamese typefaces');
  const faces = [
    ['Cormorant', 'CormorantGaramond-Medium.woff2', '500', 'normal'],
    ['Cormorant', 'CormorantGaramond-SemiBold.woff2', '600', 'normal'],
    ['Cormorant', 'CormorantGaramond-MediumItalic.woff2', '500', 'italic'],
    ['BeVietnam', 'BeVietnamPro-Regular.woff2', '400', 'normal'],
    ['BeVietnam', 'BeVietnamPro-Medium.woff2', '500', 'normal'],
    ['BeVietnam', 'BeVietnamPro-SemiBold.woff2', '600', 'normal'],
    ['BeVietnam', 'BeVietnamPro-Bold.woff2', '700', 'normal'],
  ];
  Promise.all(faces.map(async ([family,file,weight,style]) => {
    const font = new FontFace(family, `url(${staticFile(`fonts/${file}`)})`, {weight,style});
    await font.load(); document.fonts.add(font);
  })).then(() => continueRender(handle)).catch(cancelRender);
};
