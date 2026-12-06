/**
 * One-off: crop status/nav bars, blur private regions, export WebP screens.
 * Run: node scripts/process-screens.mjs
 * Requires sharp (already present via Next.js).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const srcDir = path.join(root, "source-screens");
const outPatient = path.join(root, "public/screens/patient");
const outPractitioner = path.join(root, "public/screens/practitioner");

const outScreens = path.join(root, "public/screens");
fs.mkdirSync(outPatient, { recursive: true });
fs.mkdirSync(outPractitioner, { recursive: true });
fs.mkdirSync(outScreens, { recursive: true });

/** Status bar ≈ 60px @720 / ≈ 45px @540. Bottom 3-button nav ≈ same scale. */
function cropBars(width, height) {
  const top = width >= 700 ? 60 : 45;
  const bottom = width >= 700 ? 48 : 40;
  return {
    left: 0,
    top,
    width,
    height: height - top - bottom,
  };
}

/**
 * App-home captures vary: full device dumps (720) need status+nav crop;
 * compact dumps (~325) only need thin letterbox strips trimmed.
 */
function cropAppHomeBars(width, height) {
  if (width >= 700) {
    return cropBars(width, height);
  }
  return { left: 0, top: 2, width, height: height - 2 - 6 };
}

function addressCard(width) {
  // Whole white address card (place name + street), padded so nothing remains readable
  if (width >= 700) {
    return { left: 20, top: 210, width: 680, height: 128 };
  }
  return { left: 12, top: 160, width: 516, height: 130 };
}

/** Pixelate then blur so text cannot be recovered from soft edges. */
async function redactRegion(inputPath, region) {
  const meta = await sharp(inputPath).metadata();
  const left = Math.max(0, region.left);
  const top = Math.max(0, region.top);
  const w = Math.min(region.width, meta.width - left);
  const h = Math.min(region.height, meta.height - top);
  const tinyW = Math.max(8, Math.round(w / 28));
  const tinyH = Math.max(8, Math.round(h / 28));
  // PNG is required: raw/webp buffers do not composite reliably in sharp here.
  const buf = await sharp(inputPath)
    .extract({ left, top, width: w, height: h })
    .resize(tinyW, tinyH, { kernel: "nearest" })
    .resize(w, h, { kernel: "nearest" })
    .blur(6)
    .png()
    .toBuffer();
  return { input: buf, left, top };
}

async function applyRedactions(inputPath, regions) {
  if (!regions.length) return sharp(inputPath);
  const composites = [];
  for (const region of regions) {
    composites.push(await redactRegion(inputPath, region));
  }
  return sharp(inputPath).composite(composites);
}

/**
 * Device mockups: flood-fill near-white canvas from the edges to alpha=0 so
 * the phone sits on the card tint with no white box. Whites inside the UI stay.
 */
async function exportDeviceMockupWebp(inputPath, outPath) {
  const { data, info } = await sharp(inputPath)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width, height } = info;
  const out = Buffer.from(data);
  const threshold = 245;
  const visited = new Uint8Array(width * height);
  const queue = [];

  const isNearWhite = (i) =>
    out[i] >= threshold && out[i + 1] >= threshold && out[i + 2] >= threshold;

  const push = (x, y) => {
    if (x < 0 || y < 0 || x >= width || y >= height) return;
    const idx = y * width + x;
    if (visited[idx]) return;
    if (!isNearWhite(idx * 4)) return;
    visited[idx] = 1;
    queue.push(idx);
  };

  for (let x = 0; x < width; x++) {
    push(x, 0);
    push(x, height - 1);
  }
  for (let y = 0; y < height; y++) {
    push(0, y);
    push(width - 1, y);
  }

  while (queue.length) {
    const idx = queue.pop();
    const x = idx % width;
    const y = (idx / width) | 0;
    out[idx * 4 + 3] = 0;
    push(x + 1, y);
    push(x - 1, y);
    push(x, y + 1);
    push(x, y - 1);
  }

  // Clear near-white fringe touching transparent canvas
  const alphaSnap = Buffer.from(out);
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const idx = y * width + x;
      const i = idx * 4;
      if (alphaSnap[i + 3] === 0 || !isNearWhite(i)) continue;
      for (const [dx, dy] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ]) {
        if (alphaSnap[((y + dy) * width + (x + dx)) * 4 + 3] === 0) {
          out[i + 3] = 0;
          break;
        }
      }
    }
  }

  let minX = width;
  let minY = height;
  let maxX = 0;
  let maxY = 0;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (out[(y * width + x) * 4 + 3] === 0) continue;
      if (x < minX) minX = x;
      if (y < minY) minY = y;
      if (x > maxX) maxX = x;
      if (y > maxY) maxY = y;
    }
  }

  const pad = 1;
  const left = Math.max(0, minX - pad);
  const top = Math.max(0, minY - pad);
  const cropW = Math.min(width - 1, maxX + pad) - left + 1;
  const cropH = Math.min(height - 1, maxY + pad) - top + 1;

  await sharp(out, { raw: { width, height, channels: 4 } })
    .extract({ left, top, width: cropW, height: cropH })
    .webp({ quality: 90, alphaQuality: 100 })
    .toFile(outPath);

  const stat = fs.statSync(outPath);
  const outMeta = await sharp(outPath).metadata();
  return { bytes: stat.size, width: outMeta.width, height: outMeta.height };
}

async function exportWebp(img, outPath, srcWidth, srcHeight) {
  // Flatten composite pipeline to a buffer before crop/resize.
  const flattened = await img.png().toBuffer();
  const cropped = cropBars(srcWidth, srcHeight);
  let pipeline = sharp(flattened).extract(cropped);
  if (cropped.width > 720) {
    pipeline = pipeline.resize({ width: 720, withoutEnlargement: true });
  }
  await pipeline.webp({ quality: 80 }).toFile(outPath);
  const stat = fs.statSync(outPath);
  const outMeta = await sharp(outPath).metadata();
  return { bytes: stat.size, width: outMeta.width, height: outMeta.height };
}

/**
 * Home services grid peeks: 480px wide (enough for a ~230px phone at 2x),
 * same crop/blur as the full file, under 45 KB. Landscape device mockups use
 * a wider peek so the framed phone stays sharp in the card well.
 */
async function exportSmVariant(
  fullPath,
  { width = 480, maxBytes = 45 * 1024, preserveAlpha = false } = {},
) {
  const smPath = fullPath.replace(/\.webp$/, "-sm.webp");
  for (const quality of [80, 76, 72, 68, 64]) {
    await sharp(fullPath)
      .resize({ width, withoutEnlargement: true })
      .webp(preserveAlpha ? { quality, alphaQuality: 100 } : { quality })
      .toFile(smPath);
    const stat = fs.statSync(smPath);
    if (stat.size < maxBytes || quality === 64) {
      const outMeta = await sharp(smPath).metadata();
      return {
        path: smPath,
        bytes: stat.size,
        width: outMeta.width,
        height: outMeta.height,
      };
    }
  }
}

/** Patient service screens that get a home-card *-sm.webp peek. */
const cardSmJobs = new Set([
  "audio-call.webp",
  "video-call.webp",
  "home-visit-mock.webp",
  "nurse-mock.webp",
  "physio-mock.webp",
  "emergency-mock.webp",
  "pharmacy-mock.webp",
]);

const jobs = [
  {
    src: "patient-services-hub.jpeg.jpeg",
    out: path.join(outPatient, "services-hub.webp"),
    blurs: [],
  },
  {
    src: "patient-home.jpeg",
    out: path.join(outPatient, "home.webp"),
    blurs: [{ left: 40, top: 248, width: 380, height: 105 }],
  },
  // Device mockups (filename ↔ content is swapped on purpose).
  {
    src: "patient-video-new.jpeg",
    out: path.join(outPatient, "audio-call.webp"),
    blurs: [],
    deviceMockup: true,
  },
  {
    src: "patient-audio-new.jpeg",
    out: path.join(outPatient, "video-call.webp"),
    blurs: [],
    deviceMockup: true,
  },
  {
    src: "patient-home-visit-new.jpeg",
    out: path.join(outPatient, "home-visit-mock.webp"),
    blurs: [],
    deviceMockup: true,
  },
  {
    src: "patient-nurse-new.jpeg",
    out: path.join(outPatient, "nurse-mock.webp"),
    blurs: [],
    deviceMockup: true,
  },
  {
    src: "patient-physio-new.jpeg",
    out: path.join(outPatient, "physio-mock.webp"),
    blurs: [],
    deviceMockup: true,
  },
  {
    src: "patient-emergency-new.jpeg",
    out: path.join(outPatient, "emergency-mock.webp"),
    blurs: [],
    deviceMockup: true,
  },
  {
    src: "patient-pharmacy-new.jpeg",
    out: path.join(outPatient, "pharmacy-mock.webp"),
    blurs: [],
    deviceMockup: true,
  },
  // Keep older cropped captures available for reference / fallback.
  {
    src: "patient-home-visit.jpeg",
    out: path.join(outPatient, "home-visit.webp"),
    blurs: "address",
  },
  {
    src: "patient-nurse.jpeg",
    out: path.join(outPatient, "nurse.webp"),
    blurs: "address",
  },
  {
    src: "patient-physio.jpeg",
    out: path.join(outPatient, "physio.webp"),
    blurs: "address",
  },
  {
    src: "patient-emergency.jpeg",
    out: path.join(outPatient, "emergency.webp"),
    blurs: "address",
  },
  {
    src: "patient-pharmacy.jpeg",
    out: path.join(outPatient, "pharmacy.webp"),
    blurs: "address",
  },
  {
    src: "practitioner-doctor-home.jpeg",
    out: path.join(outPractitioner, "doctor-home.webp"),
    blurs: [],
  },
  {
    src: "practitioner-nurse-home.jpeg",
    out: path.join(outPractitioner, "nurse-home.webp"),
    // Name (left of card) + ID pill (top-right) on each pink appointment card
    blurs: [
      { left: 160, top: 628, width: 230, height: 44 },
      { left: 470, top: 624, width: 220, height: 42 },
      { left: 160, top: 922, width: 230, height: 44 },
      { left: 470, top: 918, width: 220, height: 42 },
      { left: 160, top: 1216, width: 230, height: 44 },
      { left: 470, top: 1212, width: 220, height: 42 },
    ],
  },
  {
    src: "practitioner-physio-home.jpeg",
    out: path.join(outPractitioner, "physio-home.webp"),
    blurs: [],
  },
];

for (const job of jobs) {
  const input = path.join(srcDir, job.src);
  if (!fs.existsSync(input)) {
    console.error("Missing source:", job.src);
    process.exit(1);
  }
  let result;
  if (job.deviceMockup) {
    result = await exportDeviceMockupWebp(input, job.out);
  } else {
    const meta = await sharp(input).metadata();
    const regions =
      job.blurs === "address" ? [addressCard(meta.width)] : job.blurs;
    const img = await applyRedactions(input, regions);
    result = await exportWebp(img, job.out, meta.width, meta.height);
  }
  const kb = (result.bytes / 1024).toFixed(1);
  console.log(
    `${path.relative(root, job.out)}  ${result.width}x${result.height}  ${kb} KB`,
  );

  const base = path.basename(job.out);
  if (cardSmJobs.has(base)) {
    const sm = await exportSmVariant(
      job.out,
      job.deviceMockup
        ? { width: 480, maxBytes: 45 * 1024, preserveAlpha: true }
        : undefined,
    );
    console.log(
      `${path.relative(root, sm.path)}  ${sm.width}x${sm.height}  ${(sm.bytes / 1024).toFixed(1)} KB`,
    );
  }
}

/**
 * Four app home screens for AppsTabs / /apps: one each for Patient,
 * Practitioner, Pharmacy and Driver. Blur PII, crop system bars, scale to
 * 720px wide, then crop bottoms so every file shares the same aspect.
 */
const appHomeJobs = [
  {
    src: "patient-home.jpeg",
    out: path.join(outScreens, "patient-home.webp"),
    blurs: [{ left: 40, top: 248, width: 380, height: 105 }],
  },
  {
    src: "practitioner-doctor-home.jpeg",
    out: path.join(outScreens, "practitioner-home.webp"),
    blurs: [],
  },
  {
    src: "pharmacy-home.jpeg",
    out: path.join(outScreens, "pharmacy-home.webp"),
    blurs: [
      // Verification code boxes (digits unreadable)
      { left: 8, top: 78, width: 185, height: 48 },
      // Customer name + order number on each running-order card
      { left: 72, top: 150, width: 170, height: 52 },
      { left: 72, top: 232, width: 170, height: 52 },
      { left: 72, top: 314, width: 170, height: 52 },
    ],
  },
  {
    src: "driver-home.jpeg",
    out: path.join(outScreens, "driver-home.webp"),
    blurs: [
      // Verification code boxes
      { left: 8, top: 90, width: 190, height: 48 },
    ],
  },
];

const appHomeBuffers = [];
for (const job of appHomeJobs) {
  const input = path.join(srcDir, job.src);
  if (!fs.existsSync(input)) {
    console.error("Missing source:", job.src);
    process.exit(1);
  }
  const meta = await sharp(input).metadata();
  const img = await applyRedactions(input, job.blurs);
  const flattened = await img.png().toBuffer();
  const cropped = cropAppHomeBars(meta.width, meta.height);
  let pipeline = sharp(flattened).extract(cropped);
  // Always 720 wide so the phone frame looks identical across tabs (may upscale)
  pipeline = pipeline.resize({ width: 720 });
  const buf = await pipeline.png().toBuffer();
  const outMeta = await sharp(buf).metadata();
  appHomeBuffers.push({ job, buf, width: outMeta.width, height: outMeta.height });
}

const sharedHeight = Math.min(...appHomeBuffers.map((item) => item.height));
for (const item of appHomeBuffers) {
  let pipeline = sharp(item.buf);
  if (item.height > sharedHeight) {
    pipeline = pipeline.extract({
      left: 0,
      top: 0,
      width: item.width,
      height: sharedHeight,
    });
  }
  await pipeline.webp({ quality: 80 }).toFile(item.job.out);
  const stat = fs.statSync(item.job.out);
  const outMeta = await sharp(item.job.out).metadata();
  console.log(
    `${path.relative(root, item.job.out)}  ${outMeta.width}x${outMeta.height}  ${(stat.size / 1024).toFixed(1)} KB`,
  );
}

console.log("Done.");
