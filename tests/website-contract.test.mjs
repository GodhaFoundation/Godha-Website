// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Godha Foundation contributors.

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const pkg = JSON.parse(fs.readFileSync(path.join(rootDir, 'package.json'), 'utf8'));
const nextConfig = fs.readFileSync(path.join(rootDir, 'next.config.ts'), 'utf8');
const dockerfile = fs.readFileSync(path.join(rootDir, 'Dockerfile'), 'utf8');
const dockerignore = fs.readFileSync(path.join(rootDir, '.dockerignore'), 'utf8');
const envExample = fs.readFileSync(path.join(rootDir, '.env.production.example'), 'utf8');
const healthRoute = fs.readFileSync(path.join(rootDir, 'app', 'api', 'health', 'route.ts'), 'utf8');
const layoutTsx = fs.readFileSync(path.join(rootDir, 'app', 'layout.tsx'), 'utf8');
const pageTsx = fs.readFileSync(path.join(rootDir, 'app', 'page.tsx'), 'utf8');
const globalsCss = fs.readFileSync(path.join(rootDir, 'app', 'globals.css'), 'utf8');
const showcaseTs = fs.readFileSync(path.join(rootDir, 'lib', 'godha-showcase.ts'), 'utf8');
const themeToggleTsx = fs.readFileSync(path.join(rootDir, 'components', 'ThemeToggle.tsx'), 'utf8');
const previewTsx = fs.readFileSync(path.join(rootDir, 'components', 'InteractiveArenaPreview.tsx'), 'utf8');
const logoSvg = fs.readFileSync(path.join(rootDir, 'public', 'brand', 'godha-logo.svg'), 'utf8');
const licenseTxt = fs.readFileSync(path.join(rootDir, 'LICENSE'), 'utf8');
const securityMd = fs.readFileSync(path.join(rootDir, 'SECURITY.md'), 'utf8');
const codeowners = fs.readFileSync(path.join(rootDir, '.github', 'CODEOWNERS'), 'utf8');
const gitignore = fs.readFileSync(path.join(rootDir, '.gitignore'), 'utf8');

test('Next.js 16.5.3 standalone, React 19.2.4, Tailwind v4, OWASP headers & non-root Dockerfile locked', () => {
  assert.equal(pkg.dependencies.next, '16.5.3');
  assert.equal(pkg.dependencies.react, '19.2.4');
  assert.equal(pkg.dependencies['react-dom'], '19.2.4');
  assert.equal(pkg.devDependencies['eslint-config-next'], '16.5.3');
  assert.match(pkg.scripts.build, /next build --webpack/);
  assert.equal(pkg.license, 'Apache-2.0');

  assert.match(nextConfig, /output:\s*['"]standalone['"]/);
  assert.match(nextConfig, /poweredByHeader:\s*false/);
  assert.match(nextConfig, /Content-Security-Policy/);
  assert.match(nextConfig, /Strict-Transport-Security/);
  assert.match(nextConfig, /X-Frame-Options/);
  assert.match(nextConfig, /X-Content-Type-Options/);

  assert.match(healthRoute, /ok:\s*true/);
  assert.match(healthRoute, /service:\s*['"]godha-website['"]/);
  assert.match(healthRoute, /Cache-Control['"]?:\s*['"]no-store['"]/);

  assert.match(dockerfile, /FROM node:22-alpine/);
  assert.match(dockerfile, /RUN npm ci\b/);
  assert.match(dockerfile, /ENV PORT=3000/);
  assert.match(dockerfile, /EXPOSE 3000/);
  assert.match(dockerfile, /--gid 1001/);
  assert.match(dockerfile, /--uid 1001/);
  assert.match(dockerfile, /USER nextjs/);
  assert.match(dockerfile, /HEALTHCHECK[\s\S]*\/api\/health/);
  assert.match(dockerignore, /node_modules/);
  assert.match(dockerignore, /\.next/);

  // Canonical Innvt subdomain policy: dev.godha.innvt.in (dev) -> godha.innvt.in (prod), configurable via NEXT_PUBLIC_SITE_URL
  assert.equal(pkg.homepage, 'https://godha.innvt.in');
  assert.match(layoutTsx, /process\.env\.NEXT_PUBLIC_SITE_URL\s*\|\|\s*['"]https:\/\/dev\.godha\.innvt\.in['"]/);
  assert.match(dockerfile, /ARG NEXT_PUBLIC_SITE_URL=https:\/\/dev\.godha\.innvt\.in/);
  assert.match(envExample, /NEXT_PUBLIC_SITE_URL=https:\/\/dev\.godha\.innvt\.in/);
  for (const [name, content] of [
    ['package.json', JSON.stringify(pkg)],
    ['app/layout.tsx', layoutTsx],
    ['Dockerfile', dockerfile],
    ['.env.production.example', envExample],
  ]) {
    assert.doesNotMatch(content, /https?:\/\/(dev\.)?godha\.in\b/i, `${name} must use canonical *.innvt.in default URL`);
  }
});

test('Kinetic Championship Volt & Stadium Carbon WCAG AA/AAA tokens and Spatial Glassmorphism v3 locked', () => {
  assert.match(globalsCss, /@import\s+['"]tailwindcss['"];/);

  // Dark Mode (Stadium Carbon)
  assert.match(globalsCss, /--canvas:\s*#0B0E11/i);
  assert.match(globalsCss, /--accent:\s*#C4F135/i);
  assert.match(globalsCss, /--accent-hover:\s*#D9F96B/i);
  assert.match(globalsCss, /--on-accent:\s*#0D1202/i);
  assert.match(globalsCss, /--secondary:\s*#94A3B8/i);
  assert.match(globalsCss, /--reticle:\s*#FF5C39/i);

  // Light Mode (Crisp Chalk)
  assert.match(globalsCss, /--canvas:\s*#F7F9FA/i);
  assert.match(globalsCss, /--accent:\s*#4A6B00/i);
  assert.match(globalsCss, /--accent-hover:\s*#3B5600/i);
  assert.match(globalsCss, /--on-accent:\s*#FFFFFF/i);
  assert.match(globalsCss, /--secondary:\s*#334155/i);
  assert.match(globalsCss, /--reticle:\s*#C2351A/i);

  // Spatial Glassmorphism v3 & Accessibility
  assert.match(globalsCss, /backdrop-filter:\s*blur\(24px\)/);
  assert.match(globalsCss, /prefers-reduced-transparency:\s*reduce/);
  assert.match(globalsCss, /prefers-reduced-motion:\s*reduce/);
  assert.match(themeToggleTsx, /data-theme/);
});

test('Showcase-only landmarks, Godha Logo Slot SVG, Godha Connect, rule packs & zero fake downloads', () => {
  assert.match(layoutTsx, /\/brand\/godha-logo\.svg/);
  assert.match(layoutTsx, /skip-link/);
  assert.match(pageTsx, /<header\b/);
  assert.match(pageTsx, /<main\b/);
  assert.match(pageTsx, /<footer\b/);
  assert.match(pageTsx, /className="godha-logo-slot"/);
  assert.match(pageTsx, /Achieve beyond/);
  assert.match(pageTsx, /your imagination\./);
  assert.match(pageTsx, /Godha Connect/);
  assert.match(pageTsx, /eddsa-jcs-2022/);
  assert.match(pageTsx, /com\.godha\.app/);
  assert.match(pageTsx, /godha/);

  for (const pack of [
    'issf-10m-rifle-pistol-v1',
    'shotokan-karate-kyu-dan-v1',
    'wa-athletics-track-field-v1',
    'bwf-badminton-v1',
    'wa-archery-outdoor-indoor-v1',
    'kalari-martial-arts-v1',
    'aquatics-swimming-v1',
  ]) {
    assert.match(showcaseTs, new RegExp(pack));
  }

  for (const mode of ['escores', 'finals', 'connect']) {
    assert.match(showcaseTs, new RegExp(`\\b${mode}:`));
  }
  for (const lang of ['en', 'ml', 'hi', 'ur']) {
    assert.match(showcaseTs, new RegExp(`\\b${lang}:`));
  }
  assert.match(showcaseTs, /dir:\s*'rtl'/);
  assert.match(previewTsx, /dir=\{activeEntry\.dir\}/);

  assert.match(logoSvg, /viewBox="0 0 1024 1024"/);
  assert.doesNotMatch(logoSvg, /<image\b/i);

  // Strictly showcase-only: zero fake download binaries & zero external CDN scripts
  for (const src of [layoutTsx, pageTsx, previewTsx, themeToggleTsx]) {
    assert.doesNotMatch(src, /href="[^"]*\.(dmg|pkg|exe|msi|msix|apk|ipa|snap|AppImage)"/i);
    assert.doesNotMatch(src, /<script[^>]+src="https?:\/\//i);
  }
});

test('Apache-2.0, CNSA 2.0 SECURITY.md, sanitized CODEOWNERS, .gitignore & zero legacy identifiers', () => {
  assert.match(licenseTxt, /Apache License/);
  assert.match(licenseTxt, /Version 2\.0/);
  assert.match(securityMd, /ML-KEM-1024/);
  assert.match(securityMd, /ML-DSA-87/);
  assert.match(codeowners, /\*\s+@jirankurian/);
  const corpMarker = String.fromCharCode(65, 48, 48, 49, 56, 45, 67, 89, 66);
  assert.equal(codeowners.toUpperCase().includes(corpMarker), false);
  assert.match(gitignore, /\.next\//);
  assert.match(gitignore, /\*\.keystore/);
  assert.match(gitignore, /libava_mobile_ffi/);

  const bannedA = String.fromCharCode(106, 111, 118, 105, 116, 104);
  const bannedB = String.fromCharCode(104, 101, 114, 109, 101, 115);
  const bannedC = String.fromCharCode(111, 112, 101, 110, 99, 111, 100, 101);
  const oldName = String.fromCharCode(97, 110, 107, 97, 116, 104, 97, 116, 116, 117);

  for (const [name, content] of [
    ['package.json', JSON.stringify(pkg)],
    ['next.config.ts', nextConfig],
    ['app/layout.tsx', layoutTsx],
    ['app/page.tsx', pageTsx],
    ['app/globals.css', globalsCss],
    ['lib/godha-showcase.ts', showcaseTs],
    ['components/ThemeToggle.tsx', themeToggleTsx],
    ['components/InteractiveArenaPreview.tsx', previewTsx],
    ['public/brand/godha-logo.svg', logoSvg],
    ['Dockerfile', dockerfile],
  ]) {
    const lower = content.toLowerCase();
    assert.equal(lower.includes(bannedA), false, `${name} must not contain banned identifier`);
    assert.equal(lower.includes(bannedB), false, `${name} must not contain banned identifier`);
    assert.equal(lower.includes(bannedC), false, `${name} must not contain banned identifier`);
    assert.equal(lower.includes(oldName), false, `${name} must not contain old brand name`);
  }
});
