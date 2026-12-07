import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const dir = 'src/shared/assets/projects';
const files = fs.readdirSync(dir).filter((f) => f.endsWith('.jpg'));

const sizes = [1200, 600];

for (const file of files) {
  const base = path.basename(file, '.jpg');
  const input = path.join(dir, file);

  for (const w of sizes) {
    await sharp(input)
      .resize(w)
      .jpeg({ quality: 85 })
      .toFile(path.join(dir, `${base}-${w}.jpg`));

    await sharp(input)
      .resize(w)
      .webp({ quality: 80 })
      .toFile(path.join(dir, `${base}-${w}.webp`));
  }

  console.log(`optimized: ${base}`);
}

console.log('done');
