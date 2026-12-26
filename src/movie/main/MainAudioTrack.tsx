import {Html5Audio, staticFile} from 'remotion';

/** The entire 48 kHz mix starts at sample zero, including all pre-laps and tails. */
export const MainAudioTrack = () => <Html5Audio src={staticFile('sfx/main/main_mix.wav')} />;
