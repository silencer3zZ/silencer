import { build } from 'esbuild';
import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const root = process.cwd();
const webDir = join(root, 'www');
const publicFiles = [
  'index.html',
  'app.js', 'meals.js', 'web-release.json', 'web-public.der', 'CLIP-LICENSE.txt', 'ORT-LICENSE.txt',
  'styles.css',
  'supabase-config.js',
  'manifest.webmanifest',
  'icon.svg',
  'native-bridge.bundle.js',
  'privacy.html',
];

await build({
  entryPoints: [join(root, 'native-bridge-entry.js')],
  bundle: true,
  format: 'iife',
  platform: 'browser',
  target: ['safari15', 'chrome120'],
  minify: true,
  legalComments: 'none',
  outfile: join(root, 'native-bridge.bundle.js'),
});

await mkdir(webDir, { recursive: true });
for (const filename of publicFiles) await copyFile(join(root, filename), join(webDir, filename));

const healthConfig = join(root, 'native-health-connect.config.json');
try {
  await readFile(join(root, 'android', 'app', 'src', 'main', 'AndroidManifest.xml'));
  await copyFile(healthConfig, join(root, 'android', 'healthfitness.config.json'));
} catch {
  // The config is copied after `npx cap add android` creates the platform folder.
}

const infoPlist = join(root, 'ios', 'App', 'App', 'Info.plist');
try {
  let plist = await readFile(infoPlist, 'utf8');
  const messages = {
    NSHealthShareUsageDescription: '飯点只在你点击读取时，读取 Apple 健康中的每日步数并显示在本机记录。',
    NSHealthUpdateUsageDescription: '饭点只读取每日步数，不会向 Apple 健康写入数据。',
    NSCalendarsFullAccessUsageDescription: '饭点只在你确认时新增提醒，不会读取现有日程。',
    NSCalendarsWriteOnlyAccessUsageDescription: '饭点只在你确认时新增提醒，不会读取现有日程。',
    NSCalendarsUsageDescription: '饭点只在你确认时新增提醒，不会读取现有日程。',
  };
  const additions = [];
  for (const [key, message] of Object.entries(messages)) {
    if (plist.includes(`<key>${key}</key>`)) continue;
    additions.push(`\t<key>${key}</key>\n\t<string>${message}</string>`);
  }
  const rootDictClose = plist.lastIndexOf('</dict>');
  if (rootDictClose >= 0 && additions.length) {
    plist = `${plist.slice(0, rootDictClose)}${additions.join('\n')}\n${plist.slice(rootDictClose)}`;
  }
  await writeFile(infoPlist, plist, 'utf8');

  const entitlementsPath = join(root, 'ios', 'App', 'App', 'Fandian.entitlements');
  await writeFile(entitlementsPath, `<?xml version="1.0" encoding="UTF-8"?>\n<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">\n<plist version="1.0"><dict><key>com.apple.developer.healthkit</key><true/></dict></plist>\n`, 'utf8');
  const projectPath = join(root, 'ios', 'App', 'App.xcodeproj', 'project.pbxproj');
  let project = await readFile(projectPath, 'utf8');
  const entitlementSetting = 'CODE_SIGN_ENTITLEMENTS = App/Fandian.entitlements;';
  if (!project.includes(entitlementSetting)) {
    project = project.replace(/PRODUCT_BUNDLE_IDENTIFIER = com\.silencer3zz\.fandian;/g, `$&\n\t\t\t\t${entitlementSetting}`);
    await writeFile(projectPath, project, 'utf8');
  }
} catch {
  // The iOS permission strings and HealthKit entitlement are applied after `npx cap add ios` creates the project.
}

console.log('已打包原生插件并更新 www/，可继续运行 npx cap sync。');
