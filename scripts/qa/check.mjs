import assert from "node:assert/strict";
import {mkdir, readFile, writeFile, stat} from "node:fs/promises";
import path from "node:path";
import {fileURLToPath} from "node:url";
import {bundle} from "@remotion/bundler";
import {openBrowser, renderFrames, selectComposition} from "@remotion/renderer";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const args = process.argv.slice(2);
const option = (name, fallback) => args.find((arg) => arg.startsWith(`--${name}=`))?.slice(name.length + 3) ?? fallback;
const output = path.resolve(root, option("out", ".local/qa/wave3"));
const contactDir = path.join(output, "contact-sheets");
const frameDir = path.join(output, "frames");
const beats = JSON.parse(await readFile(path.join(root, "src/data/beats.json"), "utf8"));
const roster = JSON.parse(await readFile(path.join(root, "src/data/class11a1.json"), "utf8"));
const sceneIds = beats.scenes.map((scene) => scene.id);
const frames = new Map();
const findings = [];

await mkdir(contactDir, {recursive: true});
await mkdir(frameDir, {recursive: true});
assert.equal(beats.durationInFrames, 4800);
assert.equal(roster.squads.flatMap((squad) => squad.members).length, 37);

const shots = beats.scenes.flatMap((scene) => {
  const start = scene.startFrame;
  const duration = scene.endFrameExclusive - start;
  const timeline = scene.lineTimestamps;
  const times = new Set([
    start + Math.min(9, duration - 1),
    start + Math.floor(duration * 0.28),
    start + Math.floor(duration * 0.58),
    start + Math.floor(duration * 0.84),
    ...timeline.flatMap((line) => [line.startFrame + 4, Math.round((line.startFrame + line.endFrameExclusive) / 2)]),
    ...beats.impactBeats.filter((impact) => impact.sceneId === scene.id).map((impact) => impact.frame),
  ]);
  return [...times]
    .concat(scene.id === "S16" ? [4740] : [])
    .filter((frame, index, all) => all.indexOf(frame) === index)
    .filter((frame) => frame >= start && frame < scene.endFrameExclusive)
    .sort((a, b) => a - b)
    .map((frame) => ({scene: scene.id, frame}));
});

const bundleDir = path.join(output, "bundle");
const serveUrl = await bundle({entryPoint: path.join(root, "src/index.ts"), outDir: bundleDir});
const browser = await openBrowser("chrome", {logLevel: "error"});
const pages = [];
const originalNewPage = browser.newPage.bind(browser);
browser.newPage = async (options) => {
  const page = await originalNewPage(options);
  pages[options.pageIndex] = page;
  return page;
};

try {
  const composition = await selectComposition({serveUrl, puppeteerInstance: browser, id: "MainMovie11A1"});
  assert.deepEqual([composition.width, composition.height, composition.fps, composition.durationInFrames], [1920, 1080, 30, 4800]);

  await renderFrames({
    serveUrl,
    puppeteerInstance: browser,
    composition,
    inputProps: {},
    frames: shots.map(({frame}) => frame),
    concurrency: 1,
    scale: 0.5,
    imageFormat: "jpeg",
    jpegQuality: 91,
    muted: true,
    outputDir: null,
    onStart: () => undefined,
    onFrameUpdate: () => undefined,
    onFrameBuffer: async (jpeg, frame) => {
      const filename = `${String(frame).padStart(4, "0")}.jpg`;
      await writeFile(path.join(frameDir, filename), jpeg);
      const page = pages[0];
      assert.ok(page, `No Remotion page while checking frame ${frame}`);
      const state = await page.evaluate(() => {
        const canvas = document.querySelector("#remotion-canvas");
        const bounds = (element) => {
          const rect = element.getBoundingClientRect();
          return {left: rect.left, top: rect.top, right: rect.right, bottom: rect.bottom, width: rect.width, height: rect.height};
        };
        const visible = (element) => {
          const style = getComputedStyle(element);
          return style.display !== "none" && style.visibility !== "hidden" && Number(style.opacity) > 0.025 && element.getBoundingClientRect().width > 0;
        };
        const safe = [...document.querySelectorAll("[data-safe]")].filter(visible).map((element) => {
          const range = document.createRange();
          range.selectNodeContents(element);
          return {
            label: element.dataset.safe,
            lines: element.dataset.lines ? Number(element.dataset.lines) : 2,
            textLines: range.getClientRects().length,
            rect: bounds(element),
            text: element.innerText.trim(),
          };
        });
        const plates = [...document.querySelectorAll("[data-plate]")].filter(visible).map((element) => ({id: element.dataset.plate, rect: bounds(element)}));
        const images = [...document.querySelectorAll("img")].filter(visible).map((image) => ({src: image.currentSrc, loaded: image.complete && image.naturalWidth > 0, rect: bounds(image)}));
        return {fontStatus: document.fonts.status, canvas: canvas ? bounds(canvas) : null, safe, plates, images};
      });
      const scene = shots.find((shot) => shot.frame === frame)?.scene;
      const errors = [];
      if (state.fontStatus !== "loaded") errors.push("fonts did not finish loading");
      if (!state.canvas || state.canvas.width !== 1920 || state.canvas.height !== 1080) errors.push("composition canvas is missing or incorrectly sized");
      if (scene !== "S16" && !state.plates.some((plate) => plate.id === scene && plate.rect.width >= 1920 && plate.rect.height >= 1080)) errors.push(`missing full-frame ${scene} scene plate`);
      for (const text of state.safe) {
        if (text.rect.left < 96 || text.rect.right > 1824 || text.rect.top < 54 || text.rect.bottom > 1026) errors.push(`${text.label} is outside safe zone (${Math.round(text.rect.left)},${Math.round(text.rect.top)},${Math.round(text.rect.right)},${Math.round(text.rect.bottom)})`);
        if (text.textLines > text.lines) errors.push(`${text.label} wraps to ${text.textLines} lines, limit is ${text.lines}`);
      }
      for (let a = 0; a < state.safe.length; a++) for (let b = a + 1; b < state.safe.length; b++) {
        const first = state.safe[a].rect;
        const second = state.safe[b].rect;
        if (Math.min(first.right, second.right) - Math.max(first.left, second.left) > 4 && Math.min(first.bottom, second.bottom) - Math.max(first.top, second.top) > 4) errors.push(`${state.safe[a].label} overlaps ${state.safe[b].label}`);
      }
      for (const image of state.images) if (!image.loaded) errors.push(`image did not load: ${image.src}`);
      const studentCount = state.safe.filter((element) => element.label === "student").length;
      if (scene === "S16" && frame === 4740 && studentCount !== 37) errors.push(`S16 credits show ${studentCount} individually tagged student names, expected 37`);
      findings.push({frame, scene, safeCount: state.safe.length, studentCount, errors});
      frames.set(frame, {scene, frame, filename, state});
      if (errors.length) console.error(`${scene} frame ${frame}: ${errors.join("; ")}`);
    },
  });
} finally {
  await browser.close({silent: true}).catch(() => undefined);
}

const byScene = new Map(sceneIds.map((id) => [id, []]));
for (const item of frames.values()) byScene.get(item.scene).push(item);
const contactHtml = "<!doctype html><html><body style=\"margin:0;background:#101010\"><canvas id=\"sheet\" width=\"1920\" height=\"1080\"></canvas></body></html>";
const encoder = await openBrowser("chrome", {logLevel: "error"});
try {
  const page = await encoder.newPage({context: undefined, logLevel: "error", indent: false, pageIndex: 0, onBrowserLog: null, onLog: () => undefined});
  await page.goto({url: `data:text/html,${encodeURIComponent(contactHtml)}`, timeout: 10000});
  for (const [scene, items] of byScene) {
    const selected = [0, 0.32, 0.65, 0.98].map((fraction) => items[Math.round(fraction * (items.length - 1))]).filter(Boolean);
    if (selected.length < 4) findings.push({scene, errors: [`only ${selected.length} QA frames were rendered`]});
    const sources = await Promise.all(selected.map(async (item) => `data:image/jpeg;base64,${(await readFile(path.join(frameDir, item.filename))).toString("base64")}`));
    const jpeg = await page.evaluate(async (images) => {
      const canvas = document.querySelector("#sheet");
      const context = canvas.getContext("2d");
      context.fillStyle = "#111";
      context.fillRect(0, 0, 1920, 1080);
      for (let i = 0; i < images.length; i++) {
        const image = new Image();
        image.src = images[i];
        await image.decode();
        context.drawImage(image, (i % 2) * 960, Math.floor(i / 2) * 540, 960, 540);
      }
      return await new Promise((resolve, reject) => canvas.toBlob(async (blob) => blob ? resolve(Array.from(new Uint8Array(await blob.arrayBuffer()))) : reject(new Error("Could not encode JPEG contact sheet")), "image/jpeg", 0.77));
    }, sources);
    const destination = path.join(contactDir, `${scene}-2x2.jpg`);
    await writeFile(destination, Buffer.from(jpeg));
    const size = (await stat(destination)).size;
    assert.ok(size < 850_000, `${destination} is ${size} bytes, expected < 850,000`);
    console.log(`${scene}: ${selected.map(({frame}) => frame).join(", ")} -> ${size} bytes`);
  }
} finally {
  await encoder.close({silent: true}).catch(() => undefined);
}

const report = {composition: "MainMovie11A1", framesChecked: findings.length, contactSheets: 16, maxContactSheetBytes: 850000, findings};
await writeFile(path.join(output, "report.json"), `${JSON.stringify(report, null, 2)}\n`);
const errors = findings.flatMap((entry) => entry.errors.map((message) => `${entry.scene ?? "frame " + entry.frame}: ${message}`));
if (errors.length) throw new Error(`QA found ${errors.length} issue(s). See ${path.join(output, "report.json")}`);
console.log(`QA passed. ${findings.length} frames inspected and 16 compressed 2x2 contact sheets are below 850,000 bytes.`);
