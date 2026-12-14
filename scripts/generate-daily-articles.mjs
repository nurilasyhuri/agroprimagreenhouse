/**
 * Answer-First SEO & GEO Article Workflow (Core-Update Safe)
 *
 * Replaces the legacy city-swapped doorway generator (hub x archetype) which
 * created near-duplicate local pages vulnerable to Google Core Updates.
 *
 * Usage:
 *   node scripts/generate-daily-articles.mjs --audit
 *   node scripts/generate-daily-articles.mjs --new <slug> --title "<Title>" [--category "<category>"]
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const artikelDir = path.join(projectRoot, 'src', 'content', 'artikel');

const ALLOWED_LOCAL_IMAGES = [
  '/images/greenhouse/greenhouse-galvanis.webp',
  '/images/greenhouse/greenhouse-baja-ringan.webp',
  '/images/greenhouse/greenhouse-bambu.webp',
  '/images/greenhouse/tunnel-garam-greenhouse.webp',
  '/images/greenhouse/instalasi-hidroponik.webp',
  '/images/artikel/pemasangan-plastik-uv-greenhouse.webp',
  '/images/artikel/irigasi-drip-kebun.webp',
];

function getIndonesianDate(date = new Date()) {
  const months = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
  ];
  return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
}

function parseFrontmatter(raw) {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) return { fm: {}, body: raw };
  const fm = {};
  for (const line of match[1].split('\n')) {
    const idx = line.indexOf(':');
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const val = line.slice(idx + 1).trim().replace(/^['"]|['"]$/g, '');
    fm[key] = val;
  }
  return { fm, body: match[2] };
}

function auditArticles() {
  const files = fs.readdirSync(artikelDir).filter((f) => f.endsWith('.md')).sort();
  let warnings = 0;

  console.log(`Auditing ${files.length} pillar articles in src/content/artikel/...\n`);
  for (const file of files) {
    const raw = fs.readFileSync(path.join(artikelDir, file), 'utf8');
    const { fm, body } = parseFrontmatter(raw);
    const words = body.trim().split(/\s+/).filter(Boolean).length;
    const issues = [];

    if (words < 400) issues.push(`thin content (${words} words < 400)`);
    if (fm.heroImage && fm.heroImage.includes('unsplash.com')) {
      issues.push('external Unsplash heroImage (prefer local WebP in /images/)');
    }
    if (!fm.description || fm.description.length < 100 || fm.description.length > 165) {
      issues.push(`description length ${fm.description?.length || 0} (target 120-155)`);
    }
    if (issues.length > 0) {
      warnings += issues.length;
      console.log(`WARN ${file}:`);
      for (const issue of issues) console.log(`  - ${issue}`);
    }
  }

  console.log(`\nAudit complete: ${files.length} articles checked, ${warnings} warning(s).`);
}

function scaffoldArticle(slug, title, category) {
  if (!/^[a-z0-9-]+$/.test(slug)) {
    console.error('Error: slug must be lowercase alphanumeric with hyphens only.');
    process.exit(1);
  }
  const targetPath = path.join(artikelDir, `${slug}.md`);
  if (fs.existsSync(targetPath)) {
    console.error(`Error: ${targetPath} already exists.`);
    process.exit(1);
  }

  const today = getIndonesianDate();
  const defaultImage = ALLOWED_LOCAL_IMAGES[0];
  const template = `---
title: '${title.replace(/'/g, "''")}'
description: 'Ringkasan teknis 120-155 karakter yang langsung menjawab pertanyaan utama pembaca dan diakhiri titik.'
publishDate: '${today}'
author: 'Tim Ahli Agro Prima Greenhouse'
category: '${category}'
tags: ['greenhouse', 'agro prima greenhouse']
heroImage: '${defaultImage}'
featured: false
---

## Jawaban Singkat

> Tulis 2-3 kalimat jawaban langsung (*answer-first*) untuk pertanyaan utama artikel ini. Sertakan angka, rentang spesifikasi, atau syarat teknis nyata yang bisa langsung dikutip Google AI Mode maupun ChatGPT.

## 1. Spesifikasi Teknis & Perbandingan Material

| Parameter | Opsi Standar | Opsi Komersial / Industri | Catatan Lapangan |
| --- | --- | --- | --- |
| Material Utama | Isi spesifikasi nyata | Isi spesifikasi nyata | Disesuaikan arah angin & komoditas |
| Estimasi Umur Pakai | ... tahun | ... tahun | Dengan perawatan rutin |

## 2. Faktor Penentu Biaya & Kesalahan yang Sering Terjadi

- **Faktor 1:** Jelaskan berdasarkan pengalaman instalasi nyata di lapangan.
- **Faktor 2:** Hindari klaim generik tanpa angka atau alasan teknis.

## 3. Pertanyaan yang Sering Diajukan (FAQ)

### Pertanyaan spesifik pembeli 1?
Jawaban singkat, langsung ke inti, dan jujur sesuai kondisi lapangan.

### Pertanyaan spesifik pembeli 2?
Jawaban singkat dan jelas.

---

Butuh diskusi spesifikasi atau estimasi RAB sesuai ukuran lahan Anda? [Konsultasi Teknis via WhatsApp (0851-8300-2070)](https://wa.me/6285183002070?text=Halo%20Agro%20Prima%20Greenhouse%2C%20saya%20ingin%20konsultasi%20terkait%20${encodeURIComponent(title)}).
`;

  fs.writeFileSync(targetPath, template, 'utf8');
  console.log(`Created answer-first article scaffold: ${targetPath}`);
}

const args = process.argv.slice(2);
if (args.includes('--audit') || args.length === 0) {
  auditArticles();
} else if (args.includes('--new')) {
  const slug = args[args.indexOf('--new') + 1];
  const titleIdx = args.indexOf('--title');
  const catIdx = args.indexOf('--category');
  const title = titleIdx !== -1 ? args[titleIdx + 1] : slug;
  const category = catIdx !== -1 ? args[catIdx + 1] : 'konstruksi-greenhouse';
  scaffoldArticle(slug, title, category);
} else {
  console.log('Usage:');
  console.log('  node scripts/generate-daily-articles.mjs --audit');
  console.log('  node scripts/generate-daily-articles.mjs --new <slug> --title "<Title>" [--category "<category>"]');
}
