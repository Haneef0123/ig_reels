// Render N stills against an existing `remotion bundle` build (one bundle, many frames).
//   npx remotion bundle src/index.ts --out-dir out/bundle
//   COMP=FreeLlmApi TIMES=2.9,9.6 OUT=out/board scale=0.5 node scripts/stills.mjs
import { renderStill, selectComposition } from "@remotion/renderer";
import fs from "node:fs";
import path from "node:path";

const comp = process.env.COMP ?? "FreeLlmApi";
const times = (process.env.TIMES ?? "1").split(",").map(Number);
const outDir = process.env.OUT ?? "out/board";
const scale = Number(process.env.SCALE ?? "1");
const want = process.argv.slice(2);
fs.mkdirSync(outDir, { recursive: true });

const serveUrl = path.resolve(process.env.SERVE ?? "out/bundle");
const browserExecutable = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const composition = await selectComposition({ serveUrl, id: comp, browserExecutable });
for (const t of times.length ? times : want.map(Number)) {
  const frame = Math.min(composition.durationInFrames - 1, Math.round(t * composition.fps));
  const output = path.join(outDir, `frame_${t.toFixed(2)}.png`);
  await renderStill({ composition, serveUrl, output, frame, scale, imageFormat: "png", browserExecutable });
  console.log(`${t.toFixed(2)}s -> frame ${frame}`);
}
console.log(`stills in ${outDir} (${composition.durationInFrames} frames total)`);
