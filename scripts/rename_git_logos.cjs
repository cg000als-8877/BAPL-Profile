const { execSync } = require('child_process');
const path = require('path');

const renames = [
  ['AIRWALK.png', 'airwalk.png'],
  ['BCBG.png', 'bcbg.png'],
  ['BENCH.png', 'bench.png'],
  ['BUFFALO.png', 'buffalo.png'],
  ['DKNY.png', 'dkny.png'],
  ['SOULSTAR.png', 'soulstar.png'],
  ['STEVEJEANS.png', 'stevejeans.png'],
  ['TORKARD.png', 'torkard.png'],
  ['UMBRO.png', 'umbro.png'],
  ['WEATHERPROOF.png', 'weatherproof.png']
];

const gitPath = path.join(process.env.LOCALAPPDATA, 'MinGit/cmd/git.exe');

['D:/Byzid Profile', 'D:/Byzid Profile/BAPL Profile'].forEach(cwd => {
  console.log('--- Processing', cwd, '---');
  for (const [oldName, newName] of renames) {
    const tempName = newName.replace('.png', '_temp.png');
    try {
      execSync(`"${gitPath}" mv "public/logos/buyers/${oldName}" "public/logos/buyers/${tempName}"`, { cwd, stdio: 'pipe' });
      execSync(`"${gitPath}" mv "public/logos/buyers/${tempName}" "public/logos/buyers/${newName}"`, { cwd, stdio: 'pipe' });
      console.log(`[OK] Renamed ${oldName} -> ${newName}`);
    } catch (e) {
      console.log(`[INFO] ${oldName}: ${e.message}`);
    }
  }
});
