import fs from 'node:fs';
import path from 'node:path';
import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import * as schema from '../src/db/schema';
import { parseIndonesianDate } from '../src/utils/date';

if (!process.env.DATABASE_URL) {
  try {
    // @ts-ignore
    process.loadEnvFile?.('.env.local');
  } catch {}
}

const artikelDir = path.resolve(process.cwd(), 'src/content/artikel');

const ANSWER_FIRST_BLOCKS: Record<string, string> = {
  'biaya-pembuatan-greenhouse': `## Jawaban Singkat

> Biaya **jasa pembuatan greenhouse per meter persegi di Indonesia** ditentukan oleh pilihan rangka (bambu treatment paling ekonomis, baja ringan kelas menengah, pipa galvanis hot-dip kelas komersial 10–15+ tahun), ketebalan plastik UV 200 mikron, insect net 50 mesh, serta kelengkapan irigasi. Untuk mendapatkan angka RAB akurat, perhitungan wajib mempertimbangkan luas bangunan, tinggi tiang, arah angin, dan lokasi proyek.`,

  'cara-memasang-plastik-uv-greenhouse': `## Jawaban Singkat

> Kunci **memasang plastik UV greenhouse 200 mikron** agar kencang (*drum-tight*) dan tahan 3–5 tahun adalah memasangnya pada **pagi hari saat angin tenang**, memakai **profil lock C dan kawat spring clip** (bukan paku/kawat langsung), serta menarik plastik secara bertahap dari tengah menuju ujung rangka supaya tidak timbul kantong air hujan (*water pocketing*).`,

  'cara-pasang-selang-drip-irigasi-tetes': `## Jawaban Singkat

> **Cara pasang selang drip irigasi tetes 16mm** yang benar dimulai dari pemasangan pipa utama (PVC/HDPE) + filter disk/screen untuk mencegah penyumbatan, menyambungkan selang drip via konektor offtake sepanjang bedengan di bawah mulsa hitam perak, lalu menutup ujung selang dengan *end-plug* dan menguji tekanan pompa agar tetesan seragam dari pangkal hingga ujung.`,

  'greenhouse-baja-ringan-vs-pipa-galvanis': `## Jawaban Singkat

> Pilih **greenhouse baja ringan** jika anggaran kelas menengah, bentang standar (≤ 6–8 m), dan fokus pada sayuran daun atau instalasi cepat (umur pakai 7–10 tahun). Pilih **greenhouse pipa galvanis hot-dip** untuk skala komersial, bentang lebar, budidaya melon/tomat dengan beban gantung buah berat, serta daerah angin kencang (umur pakai 10–15+ tahun).`,

  'greenhouse-kaca-tempered-vs-polikarbonat-agrowisata': `## Jawaban Singkat

> Untuk **greenhouse agrowisata, kafe botani, dan riset**, **kaca tempered** unggul dalam kejernihan optik permanen dan tampilan arsitektural mewah tetapi membutuhkan struktur baja berat. Sementara **polikarbonat twinwall/solid** jauh lebih ringan, tahan benturan, lebih baik meredam panas (*insulasi termal*), dan lebih efisien secara biaya struktur.`,

  'instalasi-exhaust-fan-dan-cooling-pad-greenhouse-tropis': `## Jawaban Singkat

> Kombinasi **exhaust fan dan evaporative cooling pad (celdek)** mampu menurunkan suhu dalam greenhouse tropis sebesar **4°C–8°C** dibanding suhu luar. Prinsip utamanya adalah menghitung volume udara ruangan (P × L × T) untuk menentukan kapasitas CFM kipas dengan target **1 kali pertukaran udara per menit**, serta menempatkan *cooling pad* di sisi berlawanan secara rapat tanpa kebocoran udara.`,

  'jasa-pembuatan-greenhouse-melon-hidroponik': `## Jawaban Singkat

> Standar **greenhouse melon hidroponik komersial** memerlukan **rangka pipa galvanis hot-dip** (mampu menahan beban gantung buah ± 1,5–2 kg per tanaman), tinggi tiang minimal **3,5–4 meter** dengan atap *monitor roof*, plastik UV 200 mikron 14%, insect net 50 mesh, serta sistem fertigasi tetes (*dutch bucket* / polybag) agar tingkat kemanisan (Brix) buah stabil.`,

  'konstruksi-greenhouse-bambu-petung-awet-10-tahun': `## Jawaban Singkat

> **Greenhouse rangka bambu petung** dapat bertahan jauh lebih lama (hingga 5–10 tahun) apabila menggunakan **bambu petung tua berdiameter besar**, melalui proses **pengawetan rendam/difusi boraks-asam borat** untuk membasmi bubuk kayu, dipasang di atas umpak beton (tidak langsung menyentuh tanah lembap), dan beratap plastik UV 200 mikron dengan pengunci yang rapi.`,

  'panduan-konstruksi-tunnel-garam': `## Jawaban Singkat

> **Tunnel garam (prisma garam)** bekerja dengan prinsip penguapan tertutup memakai **plastik UV 200 mikron** di bagian atap dan **geomembrane HDPE** di dasar meja kristalisasi. Sistem ini meningkatkan suhu ruang penguapan, melindungi panen dari hujan mendadak, serta menghasilkan kristal garam lebih putih bersih dengan siklus panen lebih cepat dibanding tambak terbuka.`,

  'panduan-pemilihan-insectnet-kasa-greenhouse-50-mesh': `## Jawaban Singkat

> Untuk greenhouse hortikultura tropis (melon, cabai, tomat, pembibitan), **insect net 50 mesh** adalah standar optimal karena lubang jaringnya cukup rapat untuk menahan **kutu kebul (*Bemisia tabaci*)** pembawa virus kuning sekaligus tetap mengalirkan sirkulasi udara—wajib dipadukan dengan ventilasi atap *monitor roof* agar suhu ruangan tidak pengap.`,

  'perhitungan-kebutuhan-irigasi-tetes-fertigasi-greenhouse': `## Jawaban Singkat

> Menghitung **kebutuhan irigasi tetes dan fertigasi greenhouse** dilakukan dengan rumus: **Total Populasi Tanaman × Kebutuhan Air Harian per Tanaman** (misal 1–2 liter/hari untuk melon dewasa), lalu dibagi debit *emitter/stick dripper* (umumnya 2 L/jam) untuk menentukan kapasitas pompa, ukuran pipa utama, dan jadwal penyiraman per zona.`,

  'plastik-uv-dan-paranet-perbedaan-fungsi': `## Jawaban Singkat

> **Plastik UV** berfungsi sebagai **atap kedap air hujan** sekaligus menyaring sinar UV berlebih sambil menjaga cahaya fotosintesis tetap tinggi (cocok untuk melon, tomat, sayuran daun). **Paranet (*shading net*)** berlubang dan tidak menahan air hujan, berfungsi **menurunkan intensitas cahaya & suhu** (cocok untuk anggrek, tanaman hias, pembibitan, atau dipasang sebagai lapisan peneduh di bawah plastik UV).`,

  'rekayasa-talang-air-hujan-drainase-greenhouse-anti-roboh': `## Jawaban Singkat

> Pada greenhouse *multi-span*, **talang air hujan (*gutter*)** wajib didesain dengan **kemiringan pembuangan 1%–2%**, kapasitas pipa turun (*downspout*) sesuai luas bentang atap, dan bahan galvanis anti karat yang ditopang kolom kuat. Tanpa drainase yang terhitung, genangan air hujan di talang dapat menambah beban tonase mendadak dan memicu rangka ambruk.`,

  'rekayasa-ventilasi-greenhouse-tropis-monitor-roof': `## Jawaban Singkat

> Atap **Monitor Roof (atap bertingkat)** menurunkan suhu panas di dalam greenhouse tropis secara pasif melalui **efek cerobong (*chimney effect*)**: udara panas naik dan keluar lewat celah atas setinggi 80–120 cm yang ditutup insect net, sementara udara lebih sejuk masuk dari dinding samping—hemat listrik tanpa harus selalu mengandalkan *exhaust fan*.`,

  'sistem-otomasi-fertigasi-iot-ec-ph-controller-greenhouse': `## Jawaban Singkat

> **Sistem otomasi fertigasi IoT** mengintegrasikan **sensor EC dan pH**, **dosing pump** (injeksi AB Mix & pH down/up), serta **mikrokontroler berjadwal** untuk menjaga kepekatan nutrisi dan pH air siraman tetap stabil otomatis. Solusi ini mencegah *root burn*, menghemat tenaga kerja, dan menjaga keseragaman mutu buah di greenhouse komersial.`,

  'spesifikasi-greenhouse-hidroponik-sayuran-daun-komersial': `## Jawaban Singkat

> **Greenhouse hidroponik sayuran daun komersial** (selada, pakcoy, kailan) di iklim tropis wajib memiliki **tinggi tiang minimal 3,5 meter**, ventilasi *monitor roof* lebar, atap plastik UV 200 mikron + opsi paranet geser untuk mencegah suhu di atas 32°C (pemicu *bolting* dan *tip burn*), serta insect net 50 mesh untuk meminimalkan pestisida.`,
};

const EXTRA_TABLES: Record<string, string> = {
  'cara-memasang-plastik-uv-greenhouse': `
## Ringkasan Spesifikasi Material Pasang Plastik UV

| Komponen | Spesifikasi Standar | Fungsi Utama |
| --- | --- | --- |
| Plastik UV | 200 mikron, UV 14% / 20% | Atap pelindung hujan & radiasi UV, umur pakai 3–5 tahun |
| Pengunci Utama | Profil Lock C + Kawat Spring Clip | Menjepit plastik kencang merata tanpa melubangi lembaran |
| Waktu Pemasangan | Pagi hari (06.00–09.30 WIB) | Angin tenang & plastik tidak memuai berlebih saat ditarik |
| Pelindung Rangka | Cat zinc-rich / isolasi busa tipis | Mencegah panas rangka besi mempercepat getasnya plastik |
`,
  'cara-pasang-selang-drip-irigasi-tetes': `
## Ringkasan Komponen Instalasi Selang Drip 16mm

| Komponen | Spesifikasi Umum | Fungsi di Sistem Irigasi |
| --- | --- | --- |
| Pipa Utama (Mainline) | PVC / HDPE 1–2 inch | Menyalurkan air bertekanan dari pompa ke sub-main |
| Filter Irigasi | Disc / Screen Filter 120 mesh | Menyaring pasir & endapan pupuk agar lubang drip tidak mampet |
| Selang Drip | PE 16mm (jarak lubang 20–30 cm) | Meneteskan air & nutrisi merata langsung ke akar |
| Konektor & Penutup | Offtake valve + End-plug 16mm | Mengatur bukaan tiap bedengan & memudahkan *flushing* berkala |
`,
  'panduan-konstruksi-tunnel-garam': `
## Perbandingan Tambak Garam Terbuka vs Tunnel Garam Prisma

| Aspek | Tambak Garam Terbuka | Tunnel Garam Prisma (Geomembrane + UV) |
| --- | --- | --- |
| Ketahanan Hujan | Produksi berhenti saat hujan | Tetap terlindungi & kristalisasi berlanjut |
| Kebersihan Kristal | Mudah tercampur tanah & debu | Lebih putih bersih karena alas Geomembrane HDPE |
| Suhu Penguapan | Mengikuti udara luar | Lebih tinggi (efek rumah kaca mempercepat penguapan) |
| Material Utama | Lahan tanah biasa | Rangka PVC/Galvanis + Plastik UV 200 mikron + HDPE |
`,
  'plastik-uv-dan-paranet-perbedaan-fungsi': `
## Tabel Perbandingan Cepat: Plastik UV vs Paranet

| Kriteria | Plastik UV (200 Mikron) | Paranet (*Shading Net* 55%–75%) |
| --- | --- | --- |
| Bentuk Material | Lembaran plastik rapat (kedap air) | Jaring rajut berpori (tembus air & udara) |
| Tahan Air Hujan | Ya (100% menahan hujan) | Tidak (air hujan tetap lolos) |
| Fungsi Utama | Melindungi dari hujan, hama & radiasi UV | Mengurangi intensitas cahaya matahari & suhu |
| Cocok Untuk | Melon, tomat, cabai, hidroponik, tunnel garam | Anggrek, tanaman hias, pembibitan, peneduh tambahan |
`,
};

function parseFrontmatter(raw: string): { rawFm: string; fm: Record<string, any>; body: string } {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) throw new Error('Invalid frontmatter');
  const rawFm = match[1];
  const body = match[2];
  const fm: Record<string, any> = {};
  for (const line of rawFm.split('\n')) {
    const idx = line.indexOf(':');
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const val = line.slice(idx + 1).trim();
    if (val.startsWith('[') && val.endsWith(']')) {
      try {
        fm[key] = JSON.parse(val.replace(/'/g, '"'));
      } catch {
        fm[key] = [];
      }
    } else if (val === 'true' || val === 'false') {
      fm[key] = val === 'true';
    } else {
      fm[key] = val.replace(/^['"]|['"]$/g, '');
    }
  }
  return { rawFm, fm, body };
}

async function run() {
  const files = fs.readdirSync(artikelDir).filter((f) => f.endsWith('.md')).sort();
  const upgraded: Array<{ slug: string; fm: Record<string, any>; body: string }> = [];

  for (const file of files) {
    const slug = file.replace(/\.md$/, '');
    const filePath = path.join(artikelDir, file);
    const raw = fs.readFileSync(filePath, 'utf8');
    const { rawFm, fm, body } = parseFrontmatter(raw);

    let newBody = body.trimStart();

    // Remove redundant H1 at top of body (template already renders <h1>{title}</h1>)
    newBody = newBody.replace(/^#\s+[^\n]+\n+/, '');

    // Add Answer-First block at top if not already present
    const answerBlock = ANSWER_FIRST_BLOCKS[slug];
    if (answerBlock && !/^##\s+Jawaban Singkat/i.test(newBody)) {
      newBody = `${answerBlock}\n\n${newBody}`;
    }

    // Add comparison/specification table for the 4 articles lacking tables
    const extraTable = EXTRA_TABLES[slug];
    if (extraTable && !/\n\|[^\n]+\|\n\|\s*:?---/.test(newBody)) {
      // Insert before first ## 1. or ## 2. or after Answer-First + intro
      const firstH2 = newBody.indexOf('\n## ', 40);
      if (firstH2 !== -1) {
        newBody = `${newBody.slice(0, firstH2)}\n${extraTable.trim()}\n${newBody.slice(firstH2)}`;
      } else {
        newBody = `${newBody}\n\n${extraTable.trim()}\n`;
      }
    }

    const updatedRaw = `---\n${rawFm}\n---\n\n${newBody.trim()}\n`;
    fs.writeFileSync(filePath, updatedRaw, 'utf8');
    upgraded.push({ slug, fm, body: newBody.trim() });
    console.log(`Updated markdown: ${slug}`);
  }

  // Sync all 16 upgraded pillar articles into Neon DB
  const connectionString = process.env.DATABASE_URL || '';
  if (!connectionString) {
    console.error('DATABASE_URL missing — skipping DB sync');
    process.exit(1);
  }
  const sql = neon(connectionString);
  const db = drizzle(sql, { schema });

  console.log('\nSyncing 16 upgraded pillar articles to Neon Postgres...');
  for (const item of upgraded) {
    const pubDate = parseIndonesianDate(item.fm.publishDate || '1 November 2026');
    await db
      .insert(schema.articles)
      .values({
        slug: item.slug,
        title: item.fm.title,
        description: item.fm.description,
        content: item.body,
        heroImage: item.fm.heroImage || '/images/greenhouse/greenhouse-galvanis.webp',
        category: item.fm.category || 'Panduan Konstruksi',
        tags: Array.isArray(item.fm.tags) ? item.fm.tags : [],
        author: item.fm.author || 'Tim Ahli Agro Prima Greenhouse',
        status: 'published',
        featured: Boolean(item.fm.featured),
        publishedAt: pubDate,
        updatedAt: new Date(),
      })
      .onConflictDoUpdate({
        target: schema.articles.slug,
        set: {
          title: item.fm.title,
          description: item.fm.description,
          content: item.body,
          heroImage: item.fm.heroImage || '/images/greenhouse/greenhouse-galvanis.webp',
          category: item.fm.category || 'Panduan Konstruksi',
          tags: Array.isArray(item.fm.tags) ? item.fm.tags : [],
          author: item.fm.author || 'Tim Ahli Agro Prima Greenhouse',
          status: 'published',
          updatedAt: new Date(),
        },
      });
    console.log(`Synced DB [published]: ${item.slug}`);
  }

  console.log(`\nAll ${upgraded.length} pillar articles upgraded and synced to Neon DB!`);
}

run().catch((err) => {
  console.error('Upgrade failed:', err);
  process.exit(1);
});
