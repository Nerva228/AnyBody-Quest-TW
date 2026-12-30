import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { ALL_LESSONS } from '../src/data/index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const webRoot = path.resolve(__dirname, '..');
const distDir = path.join(webRoot, 'dist');

function makeBuildId() {
  const now = new Date();
  const stamp = [
    now.getUTCFullYear(),
    String(now.getUTCMonth() + 1).padStart(2, '0'),
    String(now.getUTCDate()).padStart(2, '0'),
    String(now.getUTCHours()).padStart(2, '0'),
    String(now.getUTCMinutes()).padStart(2, '0'),
    String(now.getUTCSeconds()).padStart(2, '0')
  ].join('');
  let sha = 'local';
  try {
    sha = execSync('git rev-parse --short HEAD', { cwd: webRoot, stdio: ['ignore', 'pipe', 'ignore'] })
      .toString()
      .trim();
  } catch {
    // ignore outside git
  }
  return `${stamp}-${sha}`;
}

function copyDir(src, dst) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dst, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const dstPath = path.join(dst, entry.name);
    if (entry.isDirectory()) {
      copyDir(srcPath, dstPath);
    } else {
      fs.copyFileSync(srcPath, dstPath);
    }
  }
}

function replaceVersionToken(filePath, buildId) {
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, 'utf8');
  if (content.includes('__BUILD_VERSION__')) {
    fs.writeFileSync(filePath, content.replaceAll('__BUILD_VERSION__', buildId), 'utf8');
  }
}

const buildId = makeBuildId();
const builtAt = new Date().toISOString();

fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(distDir, { recursive: true });

fs.copyFileSync(path.join(webRoot, 'index.html'), path.join(distDir, 'index.html'));
copyDir(path.join(webRoot, 'src'), path.join(distDir, 'src'));
copyDir(path.join(webRoot, 'public'), path.join(distDir, 'public-tmp'));

// Flatten public contents into dist root
const publicTmp = path.join(distDir, 'public-tmp');
if (fs.existsSync(publicTmp)) {
  copyDir(publicTmp, distDir);
  fs.rmSync(publicTmp, { recursive: true, force: true });
}

replaceVersionToken(path.join(distDir, 'sw.js'), buildId);
replaceVersionToken(path.join(distDir, 'index.html'), buildId);
replaceVersionToken(path.join(distDir, 'src', 'utils', 'version.js'), buildId);

const versionPayload = {
  buildId,
  builtAt,
  lessonCount: ALL_LESSONS.length
};
fs.writeFileSync(path.join(distDir, 'version.json'), JSON.stringify(versionPayload, null, 2) + '\n', 'utf8');

// Verify no root-absolute asset paths in dist/index.html
const distHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
const badPaths = [...distHtml.matchAll(/(?:src|href)=["'](\/(?!\/)[^"']*)["']/g)].map((m) => m[1]);
if (badPaths.length > 0) {
  console.error(`❌ Found root-absolute asset paths in dist/index.html: ${badPaths.join(', ')}`);
  process.exit(1);
}

console.log(`✓ Built AnyBody Quest PWA to ${distDir}`);
console.log(`  buildId: ${buildId} · lessons: ${ALL_LESSONS.length}`);
