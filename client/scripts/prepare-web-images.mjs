// Re-encode existing artwork only. Outputs are build inputs, never source of truth.
import sharp from 'sharp';
import { readdir, mkdir } from 'node:fs/promises';
const input = new URL('../src/shared/assets/article-groups/', import.meta.url);
const output = new URL('../src/shared/assets/optimized/article-groups/', import.meta.url);
await mkdir(output, { recursive: true });
for (const name of (await readdir(input)).filter(name => name.endsWith('.jpg'))) {
  for (const width of [320, 640, 960]) {
    await sharp(new URL(name, input).pathname).resize({ width, withoutEnlargement: true })
      .webp({ quality: 74 }).toFile(new URL(`${name.slice(0, -4)}-${width}.webp`, output).pathname);
  }
}
const icons = new URL('../src/shared/assets/optimized/icons/', import.meta.url);
await mkdir(icons, { recursive: true });
await sharp(new URL('../src/shared/assets/icons/service-advantages-transparent.png', import.meta.url).pathname)
  .resize({ width: 64 }).webp({ quality: 85 }).toFile(new URL('service-advantages.webp', icons).pathname);
console.log('Prepared responsive WebP catalog artwork and compact icon');
