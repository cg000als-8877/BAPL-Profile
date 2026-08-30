const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const dir = path.join(__dirname, '..', 'public', 'Product Images');

async function enhanceImages() {
  if (!fs.existsSync(dir)) {
    console.error('Directory not found:', dir);
    return;
  }

  const files = fs.readdirSync(dir).filter(f => f.match(/\.(png|jpg|jpeg)$/i));
  console.log(`Found ${files.length} images to upscale and enhance:`, files);

  for (const file of files) {
    const inputPath = path.join(dir, file);
    const parsed = path.parse(file);
    const outputPath = path.join(dir, `${parsed.name}.webp`);

    try {
      const metadata = await sharp(inputPath).metadata();
      const targetWidth = Math.max(metadata.width * 2, 800);
      const targetHeight = Math.max(metadata.height * 2, 1066);

      console.log(`Processing ${file} (${metadata.width}x${metadata.height}) -> Target: (${targetWidth}x${targetHeight})...`);

      await sharp(inputPath)
        .resize({
          width: targetWidth,
          height: targetHeight,
          fit: 'inside',
          kernel: sharp.kernel.lanczos3,
          withoutEnlargement: false,
        })
        .sharpen({
          sigma: 1.2,
          m1: 1.5,
          m2: 0.7,
          x1: 2,
          y2: 10,
          y3: 20,
        })
        .modulate({
          brightness: 1.02,
          saturation: 1.08,
        })
        .webp({
          quality: 90,
          effort: 6,
          smartSubsample: true,
          reductionEffort: 6,
        })
        .toFile(outputPath);

      const oldStats = fs.statSync(inputPath);
      const newStats = fs.statSync(outputPath);
      console.log(`✓ Created ${parsed.name}.webp: ${oldStats.size}B -> ${newStats.size}B (Sharp, Upscaled & Enhanced)`);
    } catch (err) {
      console.error(`Error processing ${file}:`, err);
    }
  }
}

enhanceImages();
