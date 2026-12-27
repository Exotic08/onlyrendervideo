import {Audio} from "@remotion/media";
import {AbsoluteFill, Sequence, Track, staticFile} from "remotion";
import beats from "./data/beats.json";
import {Captions, FilmFonts} from "./scenes/Lettering";
import {S01, S02, S03, S04, S05, S06, S07, S08, S09, S10, S11, S12, S13, S14, S15} from "./scenes/Story";
import {S16} from "./scenes/S16";

const acts = {S01, S02, S03, S04, S05, S06, S07, S08, S09, S10, S11, S12, S13, S14, S15, S16};

export const MainMovie11A1 = () => (
  <AbsoluteFill style={{backgroundColor: "#081723", overflow: "hidden"}} lang="vi">
    <FilmFonts />
    <Track name="Đại Chiến Băng Vương">
      {beats.scenes.map((scene) => {
        const Act = acts[scene.id as keyof typeof acts];
        return (
          <Sequence
            key={scene.id}
            name={`${scene.id} · ${scene.title}`}
            from={scene.startFrame}
            durationInFrames={scene.endFrameExclusive - scene.startFrame}
          >
            <Act />
          </Sequence>
        );
      })}
    </Track>
    <Captions />
    <Audio name="11A1 · Bản phối hoàn chỉnh" src={staticFile("audio/master.wav")} />
  </AbsoluteFill>
);
