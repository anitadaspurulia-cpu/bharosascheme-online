import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = fileURLToPath(new URL('../', import.meta.url));
const publicPath = (name) => join(root, 'public', name);
const source = await sharp(publicPath('brand/emblem.png')).png().toBuffer();
const navy = { r: 11, g: 28, b: 51, alpha: 1 };
const white = { r: 255, g: 255, b: 255, alpha: 1 };
async function render(size, scale, background = { r: 0, g: 0, b: 0, alpha: 0 }) {
  const dimension = Math.round(size * scale);
  const logo = await sharp(source)
    .resize(dimension, dimension, { fit: 'contain', kernel: 'lanczos3' })
    .png()
    .toBuffer();
  return sharp({ create: { width: size, height: size, channels: 4, background } })
    .composite([{ input: logo, gravity: 'centre' }])
    .png({ palette: true, colours: 192 })
    .toBuffer();
}

function makeIco(images) {
  const header = Buffer.alloc(6 + images.length * 16);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = header.length;
  images.forEach(({ size, data }, index) => {
    const entry = 6 + index * 16;
    header[entry] = size === 256 ? 0 : size;
    header[entry + 1] = size === 256 ? 0 : size;
    header.writeUInt16LE(1, entry + 4);
    header.writeUInt16LE(32, entry + 6);
    header.writeUInt32LE(data.length, entry + 8);
    header.writeUInt32LE(offset, entry + 12);
    offset += data.length;
  });
  return Buffer.concat([header, ...images.map(({ data }) => data)]);
}

const faviconImages = [];
for (const size of [16, 32, 48, 96]) {
  const data = await render(size, 1);
  writeFileSync(publicPath(`favicon-${size}x${size}.png`), data);
  if (size <= 48) faviconImages.push({ size, data });
}
writeFileSync(publicPath('favicon.ico'), makeIco(faviconImages));

const emblem = readFileSync(publicPath('favicon-96x96.png')).toString('base64');
writeFileSync(publicPath('favicon.svg'), '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><image width="96" height="96" href="data:image/png;base64,' + emblem + '"/></svg>\n');
await sharp(source).resize(72, 72).webp({ quality: 86 }).toFile(publicPath('brand/emblem-small.webp'));

for (const [size, name] of [[192, 'android-chrome-192x192.png'], [512, 'android-chrome-512x512.png']]) {
  writeFileSync(publicPath(name), await render(size, 0.76));
}
writeFileSync(publicPath('icon-maskable-512x512.png'), await render(512, 0.62, navy));

for (const [size, name] of [[180, 'apple-touch-icon.png'], [167, 'apple-touch-icon-167x167.png'], [152, 'apple-touch-icon-152x152.png']]) {
  writeFileSync(publicPath(name), await render(size, 0.72, white));
}
writeFileSync(publicPath('mstile-150x150.png'), await render(150, 0.68, navy));

writeFileSync(
  publicPath('safari-pinned-tab.svg'),
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="#000"><path d="M29 5C15 7 5 19 5 33c0 12 7 22 18 26-8-6-12-14-12-24 0-12 7-22 18-30z"/><circle cx="28" cy="22" r="7"/><circle cx="43" cy="25" r="6"/><path d="M15 48c1-10 6-16 13-16 8 0 13 6 14 16v5H15zm25-2c1-7 5-12 11-12 5 0 8 5 9 12v7H40zM12 52c9 8 19 10 29 6 7-3 12-7 16-13-3 10-10 16-19 18-11 2-20-1-26-7zM26 47h17v12H26zm4-5h9v5h-9z"/></g></svg>\n'
);

const wordmark = await sharp(readFileSync(publicPath('brand/logo-light.svg')), { density: 144 })
  .resize({ width: 440 })
  .png()
  .toBuffer();
for (const tone of ['light', 'dark']) {
  await sharp(publicPath('brand/logo-' + tone + '.svg'), { density: 144 })
    .resize({ width: 560 })
    .webp({ quality: 90 })
    .toFile(publicPath('brand/logo-' + tone + '.webp'));
}
const ogBackground = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs><linearGradient id="navy" x2="1" y2="1"><stop stop-color="#0b1c33"/><stop offset="1" stop-color="#1c3f6e"/></linearGradient></defs>
  <path fill="url(#navy)" d="M0 0h1200v630H0z"/>
  <path fill="#c2410c" d="M0 618h1200v12H0z"/>
</svg>`);

for (const [file, title, subtitle, label, family] of [
  ['default.png', 'West Bengal Bharosa Scheme', 'Allowance, dates, eligibility and verification', 'Non-government information site · bharosascheme.online', 'Segoe UI'],
  ['bengali.png', 'পশ্চিমবঙ্গ ভরসা প্রকল্প', 'ভাতা, তারিখ, যোগ্যতা ও যাচাই তথ্য', 'বেসরকারি তথ্য ওয়েবসাইট · bharosascheme.online', 'Vrinda']
]) {
  const fontfile = file === 'bengali.png' ? process.env.OG_BENGALI_FONT_FILE : undefined;
  const renderText = (line, font, color) => ({
    text: { text: `<span foreground="${color}">${line}</span>`, font: `${family} ${font}`, fontfile, rgba: true }
  });
  await sharp(ogBackground)
    .composite([
      { input: wordmark, left: 64, top: 50 },
      { input: renderText(title, 'Bold 66', '#ffffff'), left: 72, top: 229 },
      { input: renderText(subtitle, '32', '#dce7f5'), left: 72, top: 343 },
      { input: renderText(label, '24', '#fde68a'), left: 72, top: 520 }
    ])
    .png()
    .toFile(publicPath(`og/${file}`));
}
