const fs = require('fs');
const path = require('path');

const dirs = [
  path.join(__dirname, '../public/logos/buyers'),
  path.join(__dirname, '../BAPL Profile/public/logos/buyers')
];

const map = {
  'AIRWALK.png': 'airwalk.png',
  'BCBG.png': 'bcbg.png',
  'BENCH.png': 'bench.png',
  'Body Glove.png': 'body-glove.png',
  'BRAVE SOUL.png': 'brave-soul.png',
  'BUFFALO.png': 'buffalo.png',
  'DKNY.png': 'dkny.png',
  "JOE'S.png": 'joes.png',
  'KENNETH COLE.png': 'kenneth-cole.png',
  'SOULSTAR.png': 'soulstar.png',
  'STEVEJEANS.png': 'stevejeans.png',
  'STOK OMANI.png': 'stok-omani.png',
  'TORKARD.png': 'torkard.png',
  'TRUE RELIGION.png': 'true-religion.png',
  'UMBRO.png': 'umbro.png',
  'WEATHERPROOF.png': 'weatherproof.png'
};

dirs.forEach(d => {
  if (!fs.existsSync(d)) {
    fs.mkdirSync(d, { recursive: true });
  }
  for (const [orig, clean] of Object.entries(map)) {
    const origPath = path.join(d, orig);
    const cleanPath = path.join(d, clean);
    if (fs.existsSync(origPath)) {
      fs.copyFileSync(origPath, cleanPath);
      console.log(`[OK] Copied ${orig} -> ${cleanPath}`);
    } else {
      console.log(`[WARN] Missing: ${origPath}`);
    }
  }
});
