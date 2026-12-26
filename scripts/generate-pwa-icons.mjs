/**
 * Zero-dependency PNG icon generator for PACE MAGAZINE PWA (Phase 06.1).
 * Outputs crisp `#111111` square icons with `#F36B32` racing accent and white `P` emblem.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ICONS_DIR = path.resolve(__dirname, '../public/icons');

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n += 1) {
    let c = n;
    for (let k = 0; k < 8; k += 1) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i += 1) {
    c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

function createIconPng(size, maskable = false) {
  const raw = Buffer.alloc(size * (size * 4 + 1));

  // Simple 5x7 geometric bitmap for bold editorial "P"
  const glyph = [
    '11110',
    '11011',
    '11011',
    '11110',
    '11000',
    '11000',
    '11000',
  ];

  const bg = [0x11, 0x11, 0x11, 0xff];
  const white = [0xff, 0xff, 0xff, 0xff];
  const orange = [0xf3, 0x6b, 0x32, 0xff];

  const glyphScale = maskable ? size * 0.42 : size * 0.52;
  const gTop = Math.floor((size - glyphScale) / 2 - size * 0.04);
  const gLeft = Math.floor((size - glyphScale * (5 / 7)) / 2);
  const gWidth = glyphScale * (5 / 7);
  const barTop = Math.floor(maskable ? size * 0.78 : size * 0.82);
  const barBottom = Math.floor(maskable ? size * 0.83 : size * 0.88);
  const barMargin = Math.floor(maskable ? size * 0.18 : size * 0.12);

  for (let y = 0; y < size; y += 1) {
    const rowStart = y * (size * 4 + 1);
    raw[rowStart] = 0; // filter type None
    for (let x = 0; x < size; x += 1) {
      let color = bg;

      // Orange bottom stripe
      if (y >= barTop && y < barBottom && x >= barMargin && x < size - barMargin) {
        color = orange;
      }

      // White geometric "P"
      if (
        y >= gTop &&
        y < gTop + glyphScale &&
        x >= gLeft &&
        x < gLeft + gWidth
      ) {
        const gy = Math.floor(((y - gTop) / glyphScale) * 7);
        const gx = Math.floor(((x - gLeft) / gWidth) * 5);
        if (glyph[gy]?.[gx] === '1') {
          color = white;
        }
      }

      const px = rowStart + 1 + x * 4;
      raw[px] = color[0];
      raw[px + 1] = color[1];
      raw[px + 2] = color[2];
      raw[px + 3] = color[3];
    }
  }

  const signature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const idat = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([
    signature,
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', idat),
    pngChunk('IEND', Buffer.alloc(0)),
  ]);
}

async function run() {
  await fs.mkdir(ICONS_DIR, { recursive: true });
  await fs.writeFile(path.join(ICONS_DIR, 'pace-192.png'), createIconPng(192, false));
  await fs.writeFile(path.join(ICONS_DIR, 'pace-512.png'), createIconPng(512, false));
  await fs.writeFile(path.join(ICONS_DIR, 'pace-maskable-512.png'), createIconPng(512, true));
  console.log('[PWA] Generated pace-192.png, pace-512.png, and pace-maskable-512.png');
}

void run();
