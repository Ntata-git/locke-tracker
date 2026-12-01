// Empaqueta la app de Electron para Windows x64 en dist/Locke Tracker-win32-x64
const { packager } = require('@electron/packager');
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const version = require(path.join(root, 'app', 'package.json')).version;
(async () => {
  const [out] = await packager({
    dir: path.join(root, 'app'),
    out: path.join(root, 'dist'),
    name: 'Locke Tracker',
    executableName: 'Locke Tracker',
    platform: 'win32',
    arch: 'x64',
    electronVersion: require('electron/package.json').version,
    icon: path.join(root, 'app', 'icon.ico'),
    asar: true,
    overwrite: true,
    appVersion: version,
    buildVersion: version,
    appCopyright: 'Ntata_ - GPL-3.0',
    win32metadata: { CompanyName: 'Ntata_', ProductName: 'Locke Tracker', FileDescription: 'Locke Tracker' }
  });
  for (const f of fs.readdirSync(path.join(root, 'windows')))
    fs.copyFileSync(path.join(root, 'windows', f), path.join(out, f));
  fs.copyFileSync(path.join(root, 'LICENSE'), path.join(out, 'LICENSE-LockeTracker.txt'));
  console.log('Empaquetado en', out);
})().catch(e => { console.error(e); process.exit(1); });
