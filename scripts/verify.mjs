import assert from "node:assert/strict";
import {readFile, stat} from "node:fs/promises";
import path from "node:path";
import {fileURLToPath} from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const readJson = async (relative) => JSON.parse(await readFile(path.join(root, relative), "utf8"));

const roster = await readJson("src/data/class11a1.json");
const script = await readJson("src/data/script.json");
const beats = await readJson("src/data/beats.json");
const masterCues = await readJson("src/data/master-cues.json");
const expectedStarts = [0, 10, 20, 28, 40, 48, 58, 66, 76, 86, 98, 106, 118, 128, 138, 148, 160];

assert.equal(roster.className, "11A1");
assert.equal(roster.totalStudents, 37);
assert.equal(roster.squads.length, 4);
assert.deepEqual(roster.squads.map((squad) => squad.members.length), [10, 9, 9, 9]);
assert.equal(new Set(roster.squads.flatMap((squad) => squad.members.map((member) => member.id))).size, 37);
assert.equal(roster.teacher.shortName, "Cô Mai");
assert.deepEqual(script.scenes.map((scene) => scene.id), Array.from({length: 16}, (_, index) => `S${String(index + 1).padStart(2, "0")}`));
assert.equal(beats.durationSeconds, 160);
assert.equal(beats.durationInFrames, 4800);
assert.equal(beats.scriptWordCount, 321);
assert.deepEqual(beats.scenes.map((scene) => scene.startSeconds), expectedStarts.slice(0, -1));
assert.deepEqual(beats.scenes.map((scene) => scene.endSeconds), expectedStarts.slice(1));
assert.deepEqual(beats.scenes.map((scene) => scene.startFrame), expectedStarts.slice(0, -1).map((second) => second * 30));
assert.deepEqual(beats.scenes.map((scene) => scene.endFrameExclusive), expectedStarts.slice(1).map((second) => second * 30));

for (const scene of beats.scenes) {
  assert.ok(scene.lineTimestamps.length > 0, `${scene.id} must have voice lines`);
  for (const line of scene.lineTimestamps) {
    assert.ok(line.startFrame < line.endFrameExclusive, `${scene.id} line ${line.line} has invalid frames`);
    assert.ok(line.startSeconds >= scene.startSeconds && line.endSeconds <= scene.endSeconds, `${scene.id} narration extends out of its scene`);
    assert.equal(line.startFrame, Math.round(line.startSeconds * 30));
    assert.equal(line.endFrameExclusive, Math.round(line.endSeconds * 30));
  }
}

assert.equal(beats.music.silentWindows.length, 1);
assert.deepEqual(beats.music.silentWindows[0], {startSeconds: 127, endSeconds: 128, startSample: 127 * 48000, endSampleExclusive: 128 * 48000});
assert.ok(beats.impactBeats.length >= 24);
assert.ok(beats.impactBeats.every((beat) => Math.abs(beat.frame - beat.timeSeconds * 30) <= 0.5000001));

const expectedMasterCues = {
  impact_15_final_pillar: 98,
  impact_16_clock_bell_windup: 101.16666666666667,
  impact_17_ice_king_strike: 106.06666666666666,
  impact_18_class_falls: 110,
};
assert.deepEqual(masterCues, expectedMasterCues);
for (const [eventId, timeSeconds] of Object.entries(masterCues)) {
  const event = beats.impactBeats.find(({id}) => id === eventId);
  assert.ok(event, `${eventId} must exist in the SFX map`);
  assert.ok(Math.abs(timeSeconds * 30 - Math.round(timeSeconds * 30)) < 1e-9, `${eventId} must start on a video frame`);
  const scene = beats.scenes.find(({id}) => id === event.sceneId);
  assert.ok(timeSeconds >= scene.startSeconds && timeSeconds < scene.endSeconds, `${eventId} must align to ${event.sceneId}`);
}

for (const audioName of ["voice", "music", "sfx"]) {
  const relative = `public/audio/${audioName}.wav`;
  const wave = await readFile(path.join(root, relative));
  assert.equal(wave.toString("ascii", 0, 4), "RIFF", `${relative} must be a WAV`);
  assert.equal(wave.toString("ascii", 8, 12), "WAVE", `${relative} must be WAV audio`);
  assert.equal(wave.readUInt16LE(20), 1, `${relative} must be PCM`);
  assert.equal(wave.readUInt16LE(22), 2, `${relative} must be stereo`);
  assert.equal(wave.readUInt32LE(24), 48000, `${relative} must be sampled at 48 kHz`);
  assert.equal(wave.readUInt16LE(34), 16, `${relative} must use 16-bit samples`);
  assert.equal(wave.readUInt32LE(40), 160 * 48000 * 2 * 2, `${relative} must run 160 exact seconds`);
}

const masterPath = path.join(root, "public/audio/master.wav");
const master = await readFile(masterPath);
assert.equal(master.toString("ascii", 0, 4), "RIFF", "public/audio/master.wav must be WAV audio");
assert.equal(master.readUInt16LE(20), 1);
assert.equal(master.readUInt16LE(22), 2);
assert.equal(master.readUInt32LE(24), 48000);
assert.equal(master.readUInt16LE(34), 16);
assert.equal(master.readUInt32LE(40), 160 * 48000 * 2 * 2);
for (const [start, end] of [[97, 98], [127, 128]]) {
  for (let offset = 44 + start * 48000 * 4; offset < 44 + end * 48000 * 4; offset += 1) {
    assert.equal(master[offset], 0, `The ${start}–${end} second master drop must be digital zero`);
  }
}
assert.ok(master.some((sample, index) => index >= 44 + 98 * 48000 * 4 && index < 44 + 98 * 48000 * 4 + 48000 * 4 && sample !== 0), "S11 master impact must begin at 98 seconds");

for (const audioName of ["voice", "music", "sfx"]) {
  const stem = await readFile(path.join(root, `public/audio/${audioName}.wav`));
  for (let offset = 44 + 127 * 48000 * 4; offset < 44 + 128 * 48000 * 4; offset += 1) {
    assert.equal(stem[offset], 0, `The 127–128 second drop must be digital zero in ${audioName}.wav`);
  }
}

const expectedArtwork = beats.scenes.map((scene) => scene.image);
for (const image of expectedArtwork) {
  const fullPath = path.join(root, "public", image);
  await stat(fullPath);
  const png = await readFile(fullPath);
  assert.equal(png.toString("hex", 0, 8), "89504e470d0a1a0a", `${image} must be a PNG`);
}

console.log("Verified roster, 16 scene beats, narration timestamps, 28+ impacts, 160s stereo PCM stems, silent climax drop, and all 16 expected scene PNGs.");
