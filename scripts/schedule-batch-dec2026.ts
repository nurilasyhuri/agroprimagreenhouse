import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import * as schema from '../src/db/schema';

if (!process.env.DATABASE_URL) {
  try {
    // @ts-ignore
    process.loadEnvFile?.('.env.local');
  } catch {}
}

const connectionString = process.env.DATABASE_URL || '';
if (!connectionString) {
  console.error('DATABASE_URL is missing.');
  process.exit(1);
}

const sql = neon(connectionString);
const db = drizzle(sql, { schema });

const WA_BASE = 'https://wa.me/6285183002070?text=';

const BATCH_ARTICLES: Array<typeof schema.articles.$inferInsert> = [
  {
    slug: 'biaya-jasa-pembuatan-greenhouse-6x12-meter',
    title: 'Biaya Jasa Pembuatan Greenhouse 6x12 Meter: Rincian Harga Bambu, Baja Ringan & Galvanis',
    description: 'Rincian biaya jasa pembuatan greenhouse ukuran 6x12 meter (72 m2) untuk rangka bambu, baja ringan, dan pipa galvanis lengkap dengan tabel komponen RAB.',
    heroImage: '/images/greenhouse/greenhouse-baja-ringan.webp',
    category: 'Panduan Konstruksi',
    tags: [
      'biaya jasa pembuatan greenhouse 6x12',
      'harga greenhouse 6x12 meter',
      'rab greenhouse 72 m2',
      'kontraktor greenhouse',
      'greenhouse baja ringan',
    ],
    author: 'Tim Ahli Agro Prima Greenhouse',
    status: 'scheduled',
    featured: true,
    scheduledAt: new Date('2026-12-17T01:00:00.000Z'),
    content: `## Jawaban Singkat

> Biaya **jasa pembuatan greenhouse ukuran 6×12 meter (72 m²)** sangat ditentukan oleh jenis rangka, ketebalan plastik UV (umumnya 200 mikron 14%), spesifikasi insect net 50 mesh, serta lokasi pemasangan. Secara urutan investasi dari paling ekonomis ke paling tahan lama: **rangka bambu petung treatment** berada di kelas paling hemat, **baja ringan kanal C** di kelas menengah, dan **pipa galvanis hot-dip** di kelas komersial dengan umur pakai rangka terpanjang.

Ukuran **6×12 meter (72 m²)** adalah salah satu ukuran paling populer bagi petani pemula, kebun riset, sekolah pertanian, maupun uji coba budidaya melon hidroponik dan sayuran daun sebelum ekspansi ke skala ratusan meter persegi.

## 1. Perbandingan Spesifikasi Greenhouse 6×12 Meter

| Aspek Teknis | Rangka Bambu Petung | Rangka Baja Ringan | Rangka Pipa Galvanis |
| --- | --- | --- | --- |
| Luas Efektif | 72 m² (6 × 12 m) | 72 m² (6 × 12 m) | 72 m² (6 × 12 m) |
| Kategori Biaya | Ekonomis | Menengah | Komersial / Industri |
| Estimasi Umur Rangka | 3–5 tahun (dengan treatment) | 7–10 tahun | 10–15+ tahun |
| Atap Standar | Plastik UV 200 mikron 14% | Plastik UV 200 mikron 14% | Plastik UV 200 mikron 14% |
| Dinding Proteksi | Insect net 40–50 mesh | Insect net 50 mesh | Insect net 50 mesh + lock profile |
| Cocok Untuk | Pemula, pembibitan, kelompok tani | Sayuran daun, hidroponik NFT, melon | Melon premium, investasi jangka panjang |

Untuk memahami perbandingan struktur secara lebih detail, baca juga panduan [greenhouse baja ringan vs pipa galvanis](/artikel/greenhouse-baja-ringan-vs-pipa-galvanis/).

## 2. Komponen Utama dalam RAB Greenhouse 6×12 Meter

Agar tidak ada biaya tersembunyi saat meminta penawaran ke kontraktor, pastikan RAB mencakup komponen berikut:

1. **Pekerjaan Pondasi & Umpak:** Pondasi cor beton setempat pada setiap tiang utama agar struktur tidak terangkat saat diterpa angin kencang.
2. **Struktur Rangka Utama & Gording:** Tiang, kuda-kuda atap (tipe monitor roof / piggyback untuk buang hawa panas), serta bracing pengaku silang.
3. **Atap & Dinding Proteksi:** Plastik UV 200 mikron, kasa insect net 50 mesh, serta profil pengunci (*spring clip & C-channel lock*) agar plastik kencang dan tidak mudah sobek.
4. **Pintu & Ruang Antara (*Anteroom*):** Pintu ganda minimal untuk mencegah hama kutu kebul masuk saat pekerja keluar-masuk.
5. **Jasa Instalasi & Mobilisasi:** Tenaga aplikator lapangan dan ongkos kirim material sesuai jarak dari workshop.

## 3. Kapasitas Tanam Ideal di Luas 72 m²

- **Melon Hidroponik (Dutch Bucket / Polybag):** ± 140–180 tanaman dengan jarak tanam dan lorong perawatan nyaman.
- **Sayuran Daun Hidroponik (NFT / DFT):** ± 1.200–1.800 lubang tanam tergantung desain meja gullies.
- **Pembibitan (Nursery):** ± 80–120 rak tray semai 128 lubang.

## 4. Pertanyaan yang Sering Diajukan (FAQ)

### Berapa lama waktu pengerjaan greenhouse 6×12 meter?
Untuk ukuran 72 m², proses fabrikasi rangka hingga pemasangan selesai di lokasi umumnya memakan waktu sekitar **5–10 hari kerja**, tergantung kesiapan lahan dan cuaca.

### Apakah bisa pesan paket material saja tanpa jasa pasang?
Bisa. Agro Prima Greenhouse melayani paket terima beres maupun pengiriman paket material lengkap (plastik UV, insect net, spring clip, dan rangka) ke seluruh Indonesia.

### Apakah harga sudah termasuk sistem irigasi tetes atau meja hidroponik?
Secara standar, RAB konstruksi mencakup bangunan greenhouse siap pakai. Sistem irigasi tetes, fertigasi, atau meja hidroponik dapat ditambahkan sebagai paket terpisah sesuai komoditas Anda.

---

Ingin hitung estimasi biaya sesuai lokasi lahan Anda? Cek [halaman jasa pembuatan greenhouse](/jasa/pembuatan-greenhouse/) atau langsung [konsultasi RAB Greenhouse 6×12m via WhatsApp](${WA_BASE}${encodeURIComponent('Halo Agro Prima Greenhouse, saya ingin tanya estimasi RAB jasa pembuatan greenhouse ukuran 6x12 meter.')}).`,
  },
  {
    slug: 'harga-rab-jasa-pembuatan-greenhouse-10x20-meter',
    title: 'Harga & RAB Jasa Pembuatan Greenhouse 10x20 Meter (200 m2) untuk Melon & Hidroponik',
    description: 'Panduan harga dan struktur RAB jasa pembuatan greenhouse 10x20 meter (200 m2) rangka pipa galvanis dan baja ringan untuk budidaya melon dan hidroponik.',
    heroImage: '/images/greenhouse/greenhouse-galvanis.webp',
    category: 'Panduan Konstruksi',
    tags: [
      'harga pembuatan greenhouse 10x20',
      'rab greenhouse 200 m2',
      'jasa pembuatan greenhouse melon',
      'greenhouse pipa galvanis',
      'kontraktor greenhouse komersial',
    ],
    author: 'Tim Ahli Agro Prima Greenhouse',
    status: 'scheduled',
    featured: true,
    scheduledAt: new Date('2026-12-21T01:00:00.000Z'),
    content: `## Jawaban Singkat

> Untuk skala komersial **10×20 meter (200 m²)**, rangka **pipa galvanis hot-dip** adalah pilihan paling direkomendasikan karena mampu menahan bentang lebar 10 meter sekaligus beban gantung buah melon tanpa melendut. Besaran RAB 200 m² ditentukan oleh bentang rangka (single-span vs twin-span), tinggi tiang (minimal 3–4 meter untuk sirkulasi udara tropis), sistem ventilasi atap (*monitor roof*), serta kelengkapan irigasi fertigasi.

Ukuran **200 m²** sering menjadi titik masuk ideal bagi investor agribisnis karena sudah cukup efisien secara biaya per meter persegi sekaligus menghasilkan volume panen yang layak untuk masuk pasar buah premium maupun supermarket.

## 1. Pilihan Konfigurasi Struktur Greenhouse 10×20 Meter

| Parameter Desain | Opsi Ekonomis (Baja Ringan) | Opsi Komersial (Pipa Galvanis) | Catatan Teknis Lapangan |
| --- | --- | --- | --- |
| Lebar Bentang | 2 span × 5 m (pakai tiang tengah) | 1 span × 10 m atau 2 span × 5 m | Pipa galvanis lebih kaku di bentang lebar |
| Tinggi Tiang Samping | 3,0 meter | 3,5 – 4,0 meter | Tinggi ≥ 3,5 m bantu turunkan suhu siang |
| Model Atap | Monitor roof / piggyback | Arch / monitor roof galvanis | Wajib ada celah buang udara panas |
| Beban Gantung Tanaman | Terbatas (perlu kawat terpisah) | Kuat untuk kawat rambat melon | Melon dewasa + buah butuh trellis kokoh |
| Estimasi Umur Rangka | 7–10 tahun | 10–15+ tahun | Anti karat lebih optimal dengan hot-dip |

## 2. Kapasitas Produksi di Greenhouse 200 m²

- **Melon Premium (Inthanon / Fujisawa / Golden):** ± 450–550 populasi tanaman per siklus panen (tergantung sistem tanam *double row* dan lebar lorong kerja).
- **Sayuran Daun Hidroponik (NFT):** ± 4.000–5.500 lubang tanam dengan tata letak meja 2 lajur utama.
- **Paprika / Tomat Cherry:** ± 450–500 polybag / *dutch bucket* dengan sistem fertigasi tetes.

## 3. Pos Biaya yang Wajib Dicek Sebelum Deal RAB

1. **Ketebalan Pipa & Sambungan:** Pastikan spesifikasi diameter dan ketebalan dinding pipa (mm) tertulis jelas di RAB, bukan sekadar tulisan "pipa galvanis".
2. **Sistem Pengunci Plastik UV:** Wajib menggunakan *spring clip* dan *profile lock*, bukan dipaku atau dijepit kayu yang mempercepat sobek.
3. **Drainase Talang Air Hujan:** Pada bentang 200 m², volume air hujan sangat besar; pastikan talang dan saluran pembuangan dirancang agar air tidak menggenang di pondasi. Baca detailnya di [panduan rekayasa talang air hujan greenhouse](/artikel/rekayasa-talang-air-hujan-drainase-greenhouse-anti-roboh/).
4. **Ruang Nutrisi & Anteroom:** Sisakan 6–10 m² di bagian depan untuk tandon AB Mix, pompa fertigasi, dan pintu ganda pencegah hama.

## 4. Pertanyaan yang Sering Diajukan (FAQ)

### Apakah greenhouse 10×20 meter wajib pakai exhaust fan?
Untuk dataran tinggi (suhu sejuk), ventilasi pasif *monitor roof* + insect net 50 mesh umumnya sudah cukup. Untuk dataran rendah yang panas, penambahan *exhaust fan* dan *cooling pad* sangat membantu menjaga suhu ideal tanaman.

### Bisakah tim Agro Prima Greenhouse melakukan survei lokasi di luar Malang?
Ya, kami melayani survei, fabrikasi rangka di workshop Malang, pengiriman material, serta instalasi lapangan ke seluruh Jawa dan luar pulau.

### Bagaimana alur pemesanan dan pembayaran proyek 200 m²?
Diawali konsultasi ukuran & komoditas → penyusunan RAB transparan → survei/validasi lahan → kontrak & DP fabrikasi → pengiriman & instalasi → serah terima.

---

Siap menyusun RAB untuk lahan 200 m² Anda? Lihat [layanan kontraktor greenhouse kami](/jasa/pembuatan-greenhouse/) atau [minta estimasi RAB 10×20m via WhatsApp](${WA_BASE}${encodeURIComponent('Halo Agro Prima Greenhouse, saya ingin minta estimasi RAB jasa pembuatan greenhouse 10x20 meter (200 m2).')}).`,
  },
  {
    slug: 'jual-plastik-uv-greenhouse-14-vs-20-persen',
    title: 'Jual Plastik UV Greenhouse 14% vs 20% (200 Mikron): Harga & Cara Pilih untuk Iklim Tropis',
    description: 'Perbandingan plastik UV greenhouse 14% vs 20% ketebalan 200 mikron: transmisi cahaya, umur pakai, dan panduan memilih material atap greenhouse tropis.',
    heroImage: '/images/artikel/pemasangan-plastik-uv-greenhouse.webp',
    category: 'Material & Saprodi',
    tags: [
      'jual plastik uv greenhouse',
      'plastik uv 14 vs 20 persen',
      'harga plastik uv 200 mikron',
      'atap greenhouse tropis',
      'supplier plastik uv malang',
    ],
    author: 'Tim Ahli Agro Prima Greenhouse',
    status: 'scheduled',
    featured: false,
    scheduledAt: new Date('2026-12-24T01:00:00.000Z'),
    content: `## Jawaban Singkat

> Angka **14% atau 20%** pada plastik UV greenhouse adalah kadar **aditif pelindung sinar ultraviolet (UV stabilizer)**, bukan tingkat kegelapan atap. Untuk sebagian besar greenhouse komersial di Indonesia, **plastik UV 200 mikron 14%** sudah sangat ideal karena menjaga transmisi cahaya tetap tinggi sekaligus awet 3–5 tahun. Sementara **UV 20%** cocok untuk wilayah dengan paparan matahari sangat terik sepanjang tahun atau bangunan atap tinggi yang jarang ingin diganti.

Banyak petani keliru mengira plastik UV 20% berarti menahan 20% cahaya matahari. Padahal, kadar UV stabilizer berfungsi melindungi polimer plastik dari getas akibat radiasi sinar UV agar atap tidak cepat retak dan sobek.

## 1. Perbandingan Plastik UV 14% vs 20% (200 Mikron)

| Parameter | Plastik UV 14% (200 Mikron) | Plastik UV 20% (200 Mikron) |
| --- | --- | --- |
| Ketebalan | 200 mikron (0,2 mm) | 200 mikron (0,2 mm) |
| Kadar UV Stabilizer | 14% | 20% |
| Estimasi Umur Pakai | ± 3–4 tahun (tergantung pemasangan) | ± 4–5+ tahun |
| Transmisi Cahaya | Tinggi & optimal untuk fotosintesis | Tinggi (sedikit lebih teduh tergantung merek/diffuser) |
| Harga per Meter / Roll | Lebih ekonomis | Lebih tinggi karena aditif lebih pekat |
| Rekomendasi Lokasi | Dataran tinggi & menengah, mayoritas kebun | Dataran rendah sangat terik / pesisir |

Untuk memahami bedanya dengan jaring peneduh, baca juga [perbedaan fungsi plastik UV dan paranet](/artikel/plastik-uv-dan-paranet-perbedaan-fungsi/).

## 2. Mengapa Ketebalan 200 Mikron Jadi Standar Kontraktor?

- **Plastik UV 150 mikron** lebih murah di awal, tetapi lebih rentan sobek saat diterpa angin kencang atau saat pemasangan ditarik kencang.
- **Plastik UV 200 mikron** memberi keseimbangan terbaik antara kelenturan tarikan, kekuatan tahan angin hujan, dan umur pakai ekonomis.

## 3. Kesalahan yang Membuat Plastik UV Cepat Rusak

1. **Dipasang longgar:** Plastik yang berkibar saat terkena angin akan cepat lelah dan robek di bagian lipatan.
2. **Menyentuh rangka panas tanpa pelindung/cat:** Rangka besi gelap yang menyerap panas tinggi dapat mempercepat degradasi titik kontak plastik.
3. **Menggunakan paku/kawat langsung:** Selalu gunakan **spring clip dan profil C-channel** agar tekanan tarikan merata sepanjang rangka. Lihat panduan lengkapnya di [cara memasang plastik UV greenhouse](/artikel/cara-memasang-plastik-uv-greenhouse/).

## 4. Pertanyaan yang Sering Diajukan (FAQ)

### Apakah Agro Prima Greenhouse jual plastik UV eceran meteran atau hanya per roll?
Kami melayani pembelian per roll maupun sesuai kebutuhan ukuran atap greenhouse Anda, lengkap dengan aksesoris spring clip, profil lock, dan insect net.

### Berapa lebar standar plastik UV greenhouse yang tersedia?
Umumnya tersedia lebar 3 meter, 4 meter, 6 meter, hingga 8 meter sehingga bisa disesuaikan dengan bentang atap agar minim sambungan.

### Apakah bisa kirim plastik UV ke luar Jawa?
Bisa. Pengiriman roll plastik UV dan perlengkapan greenhouse dilayani via ekspedisi kargo dari gudang Malang ke seluruh Indonesia.

---

Butuh penawaran material atap greenhouse? Lihat [katalog produk plastik UV & material](/produk/perlengkapan-greenhouse/) atau langsung [cek stok & harga plastik UV via WhatsApp](${WA_BASE}${encodeURIComponent('Halo Agro Prima Greenhouse, saya ingin cek harga dan stok plastik UV 200 mikron 14% / 20%.')}).`,
  },
  {
    slug: 'tips-kontraktor-greenhouse-anti-roboh-tahan-angin',
    title: 'Tips Kontraktor Greenhouse Anti Roboh: 7 Penyebab Rangka Rusak & Solusi Desainnya',
    description: 'Pelajari 7 penyebab utama greenhouse roboh saat angin kencang dan hujan lebat serta standar desain rangka tahan angin dari kontraktor greenhouse.',
    heroImage: '/images/greenhouse/greenhouse-galvanis.webp',
    category: 'Panduan Konstruksi',
    tags: [
      'kontraktor greenhouse',
      'greenhouse tahan angin',
      'jasa bangun greenhouse anti roboh',
      'desain struktur greenhouse',
      'rekayasa greenhouse tropis',
    ],
    author: 'Tim Ahli Agro Prima Greenhouse',
    status: 'scheduled',
    featured: false,
    scheduledAt: new Date('2026-12-28T01:00:00.000Z'),
    content: `## Jawaban Singkat

> Sebagian besar kasus **greenhouse roboh saat hujan angin** bukan disebabkan oleh cuaca semata, melainkan kesalahan desain di 3 titik kritis: **pondasi dangkal tanpa cor beton**, **tidak adanya bracing silang penahan gaya lateral angin**, dan **talang air hujan yang menampung beban air berlebih**. Memperbaiki 7 titik ini di tahap desain jauh lebih murah daripada membangun ulang rangka yang ambruk.

Di iklim tropis Indonesia, puncak musim hujan sering disertai angin kencang mendadak (*gust*). Tanpa perhitungan struktur yang tepat, atap plastik UV berubah menjadi "layar" raksasa yang mengangkat atau merobohkan seluruh rangka.

## 1. 7 Penyebab Greenhouse Roboh & Solusi Teknisnya

| No | Penyebab Kerusakan | Dampak di Lapangan | Solusi Standar Kontraktor |
| --- | --- | --- | --- |
| 1 | Pondasi hanya ditancap tanah | Tiang terangkat (*uplift*) saat angin kencang | Wajib pondasi cor beton setempat dengan angkur |
| 2 | Tanpa bracing diagonal | Rangka miring seperti efek domino | Pasang bracing silang di setiap sudut & bentang |
| 3 | Jarak antar tiang terlalu lebar | Gording melendut & plastik tergenang air | Atur jarak tiang ideal 2,5–3 meter sesuai beban |
| 4 | Kemiringan atap terlalu landai | Air hujan berkumpul membentuk kantong air | Desain sudut lengkung/kemiringan curam agar air cepat turun |
| 5 | Las lapangan tanpa proteksi karat | Sambungan keropos dalam 1–2 tahun | Gunakan sistem baut (*knock-down*) atau cat zinc-rich anti karat |
| 6 | Plastik UV tidak ditarik kencang | Plastik menggelembung & merusak klip | Tarik tegang merata + kunci dengan *spring clip & profile lock* |
| 7 | Arah bangunan melawan angin dominan | Tekanan angin menghantam dinding terlebar | Survei arah angin lokasi sebelum menentukan orientasi atap |

## 2. Mengapa Beban Gantung Tanaman Sering Dilupakan?

Pada budidaya melon, tomat, atau paprika, rangka atap tidak hanya menahan plastik UV dan angin, tetapi juga **ratusan kilogram beban buah yang digantung pada kawat trellis**. Jika ukuran pipa atau ketebalan baja ringan dipilih terlalu tipis hanya demi mengejar harga murah, rangka akan melengkung saat tanaman mulai berbuah lebat.

## 3. Checklist Cepat Sebelum Mulai Bangun

- Minta kontraktor mencantumkan **diameter & ketebalan material (mm)** secara tertulis di RAB.
- Pastikan ada gambar kerja sederhana yang menunjukkan posisi pondasi, tinggi tiang, dan jalur talang air.
- Pastikan ada perhitungan ventilasi atas (*monitor roof*) agar tekanan angin dari dalam punya jalur keluar. Baca juga [panduan rekayasa ventilasi monitor roof](/artikel/rekayasa-ventilasi-greenhouse-tropis-monitor-roof/).

## 4. Pertanyaan yang Sering Diajukan (FAQ)

### Apakah greenhouse baja ringan kuat menghadapi angin kencang?
Kuat, asalkan ketebalan kanal C memadai, jarak rangka rapat, ada bracing silang di setiap sudut, dan pondasi dicor beton—bukan sekadar ditanam di tanah.

### Mana yang paling tahan angin untuk daerah lereng gunung atau pesisir?
**Pipa galvanis hot-dip** dengan desain atap lengkung (*arch*) paling unggul karena bentuk lengkung memecah tekanan angin lebih baik dibanding atap datar/pelana tajam.

### Apakah Agro Prima Greenhouse bisa membantu audit desain sebelum bangun?
Bisa. Tim teknisi kami siap berdiskusi mengenai kondisi angin, kemiringan lahan, dan spesifikasi rangka yang paling aman untuk lokasi Anda.

---

Ingin membangun greenhouse yang kokoh dan tahan cuaca? Lihat [jasa pembuatan greenhouse Agro Prima](/jasa/pembuatan-greenhouse/) atau [konsultasi desain tahan angin via WhatsApp](${WA_BASE}${encodeURIComponent('Halo Agro Prima Greenhouse, saya ingin konsultasi desain greenhouse tahan angin untuk lokasi lahan saya.')}).`,
  },
  {
    slug: 'jasa-pembuatan-greenhouse-anggrek-tanaman-hias',
    title: 'Jasa Pembuatan Greenhouse Anggrek & Tanaman Hias: Spesifikasi Paranet, Mist Cooling & Biaya',
    description: 'Panduan jasa pembuatan greenhouse anggrek dan tanaman hias: pemilihan paranet 65%-75%, sistem mist cooling, sirkulasi udara, dan faktor biaya.',
    heroImage: '/images/greenhouse/instalasi-hidroponik.webp',
    category: 'Konstruksi & Budidaya',
    tags: [
      'jasa pembuatan greenhouse anggrek',
      'greenhouse tanaman hias',
      'paranet 65 75 persen',
      'mist cooling greenhouse',
      'biaya greenhouse anggrek',
    ],
    author: 'Tim Ahli Agro Prima Greenhouse',
    status: 'scheduled',
    featured: false,
    scheduledAt: new Date('2026-12-31T01:00:00.000Z'),
    content: `## Jawaban Singkat

> Berbeda dengan greenhouse melon yang butuh cahaya penuh, **greenhouse anggrek dan tanaman hias** wajib menggabungkan **atap plastik UV (pelindung hujan) + paranet 65%–75% (peneduh cahaya)**, ventilasi samping terbuka lebar dengan insect net, serta **sistem mist cooling / pengabutan** untuk menjaga kelembapan ideal 60%–80%. Desain ini mencegah daun gosong sekaligus menekan penyakit busuk bakteri akibat air hujan langsung.

Indonesia memiliki pasar besar untuk budidaya anggrek (Dendrobium, Phalaenopsis, Vanda) maupun tanaman hias tropis (Aglonema, Monstera, Anthurium). Kunci keberhasilannya ada pada pengendalian cahaya dan kelembapan yang stabil.

## 1. Spesifikasi Standar Greenhouse Anggrek & Tanaman Hias

| Komponen | Spesifikasi Rekomendasi | Fungsi Utama |
| --- | --- | --- |
| Atap Lapisan Atas | Plastik UV 200 mikron 14% | Menahan air hujan agar media & mahkota bunga tidak busuk |
| Peneduh (Shading) | Paranet 65%–75% (bisa 2 lapis / geser) | Menurunkan intensitas sinar matahari sesuai fase anggrek |
| Dinding Samping | Insect net 40–50 mesh atau paranet samping | Menjaga sirkulasi angin alami tetap lancar |
| Pengatur Kelembapan | Nozzle misting / fogger + timer otomatis | Menjaga RH 60%–80% saat siang terik |
| Rak Tanam | Rak galvanis / besi hollow tinggi 70–80 cm | Memudahkan drainase air siraman & mencegah siput/hama tanah |

## 2. Perbedaan Kebutuhan Cahaya Tiap Jenis Anggrek

- **Anggrek Bulan (*Phalaenopsis*) & Bibit Botolan:** Membutuhkan naungan lebih teduh (**paranet 75%**) agar daun tidak terbakar.
- **Dendrobium & Cattleya Dewasa:** Membutuhkan cahaya lebih tinggi (**paranet 55%–65%**) untuk memicu pembungaan serempak.
- **Solusi Praktis:** Memasang paranet di bawah atap plastik UV dengan sistem pengait yang mudah dibuka-tutup atau dibedakan per zona rak.

## 3. Faktor Penentu Biaya Pembuatan Greenhouse Anggrek

1. **Luas & Tinggi Bangunan:** Tinggi minimal 3 meter membantu hawa panas naik ke atas sehingga area rak tetap sejuk.
2. **Pilihan Rangka:** Baja ringan untuk skala hobi/menengah, atau pipa galvanis untuk nursery komersial jangka panjang.
3. **Paket Tambahan:** Rak display bertingkat, instalasi pompa *mist cooling* otomatis berbasis timer/sensor suhu, serta lantai batu koral/weedmat agar tidak becek.

## 4. Pertanyaan yang Sering Diajukan (FAQ)

### Apakah greenhouse anggrek boleh hanya pakai paranet tanpa plastik UV?
Boleh untuk skala hobi sederhana, tetapi saat musim hujan deras air hujan langsung mudah memicu busuk pucuk (*soft rot*) dan merusak bunga siap jual. Kombinasi plastik UV + paranet jauh lebih aman untuk komersial.

### Apakah Agro Prima Greenhouse melayani pembuatan rak anggrek dan mist cooling sekaligus?
Ya, kami melayani paket bangun struktur greenhouse beserta instalasi paranet, insect net, dan sistem penyiraman/misting sesuai kebutuhan nursery Anda.

### Ukuran minimal berapa yang bisa dikerjakan?
Kami melayani mulai dari skala halaman/nursery kecil (misal 4×8 m atau 6×12 m) hingga nursery komersial ratusan meter persegi.

---

Ingin membangun nursery anggrek atau tanaman hias yang rapi dan terukur? Lihat [layanan jasa pembuatan greenhouse](/jasa/pembuatan-greenhouse/) atau [konsultasi spesifikasi greenhouse anggrek via WhatsApp](${WA_BASE}${encodeURIComponent('Halo Agro Prima Greenhouse, saya ingin konsultasi jasa pembuatan greenhouse untuk anggrek / tanaman hias.')}).`,
  },
  {
    slug: 'jasa-pembuatan-greenhouse-pembibitan-nursery',
    title: 'Jasa Pembuatan Greenhouse Pembibitan (Nursery) Cabai, Tomat & Sawit: Spesifikasi & RAB',
    description: 'Spesifikasi teknis dan struktur RAB jasa pembuatan greenhouse pembibitan (nursery) cabai, tomat, hortikultura, dan perkebunan dengan proteksi hama.',
    heroImage: '/images/greenhouse/greenhouse-bambu.webp',
    category: 'Konstruksi & Budidaya',
    tags: [
      'jasa pembuatan greenhouse pembibitan',
      'greenhouse nursery cabai tomat',
      'kontraktor greenhouse nursery',
      'insect net 50 mesh',
      'rab greenhouse pembibitan',
    ],
    author: 'Tim Ahli Agro Prima Greenhouse',
    status: 'scheduled',
    featured: false,
    scheduledAt: new Date('2027-01-04T01:00:00.000Z'),
    content: `## Jawaban Singkat

> Kunci utama **greenhouse pembibitan (nursery)** untuk cabai, tomat, hortikultura, maupun bibit perkebunan adalah **proteksi ketat terhadap serangga vektor virus** (kutu kebul & thrips) memakai **insect net 50 mesh** rapat, **pintu ganda (*anteroom*)**, meja semai tinggi yang bebas genangan, serta penyiraman halus (*micro-sprinkler / misting*) agar bibit tumbuh seragam dengan tingkat hidup tinggi sebelum pindah tanam.

Banyak kegagalan panen cabai dan tomat di lahan terbuka sebenarnya sudah dimulai sejak fase bibit—karena bibit tertular virus gemini dari kutu kebul sebelum sempat ditanam ke kebun. Di sinilah greenhouse nursery memberi nilai ekonomi paling cepat balik modal.

## 1. Spesifikasi Teknis Greenhouse Nursery

| Elemen | Standar Nursery Hortikultura | Fungsi Kritis |
| --- | --- | --- |
| Dinding Pelindung | Insect net 50 mesh rapat tanpa celah | Menangkal kutu kebul (*Bemisia tabaci*) pembawa virus kuning |
| Pintu Masuk | Sistem *anteroom* (2 lapis pintu) | Mencegah serangga ikut masuk saat pekerja keluar-masuk |
| Atap | Plastik UV 200 mikron + opsi paranet 50%–65% | Melindungi bibit muda dari tetesan hujan deras & terik berlebih |
| Meja Semai | Tinggi 75–85 cm, rangka galvanis/baja ringan + kawat ram | Sirkulasi udara bawah tray lancar (*air pruning* akar sehat) |
| Lantai | Weedmat hitam atau cor semen bermiringan | Menjaga kebersihan, cegah gulma & genangan air |

Pelajari detail kerapatan jaring hama di [panduan pemilihan insect net 50 mesh](/artikel/panduan-pemilihan-insectnet-kasa-greenhouse-50-mesh/).

## 2. Estimasi Kapasitas Bibit per Luas Nursery

Dengan menggunakan **tray semai 128 lubang** (± 54 × 28 cm):
- **Luas 6×12 m (72 m²):** memuat sekitar **200–250 tray semai** (± 25.000–32.000 bibit per siklus 25–30 hari).
- **Luas 10×20 m (200 m²):** memuat sekitar **600–750 tray semai** (± 75.000–96.000 bibit per siklus).

## 3. Komponen RAB Greenhouse Pembibitan

1. Konstruksi rangka (bambu treatment untuk kelompok tani hemat biaya, baja ringan, atau pipa galvanis untuk nursery komersial/instansi).
2. Paket penutup: plastik UV 200 mikron, insect net 50 mesh, spring clip & lock profile, serta weedmat lantai.
3. Meja semai & sistem penyiraman halus (*sprayer* atau *micro-sprinkler* di atas meja).
4. Perlengkapan pendukung seperti tray semai 128 lubang dan media semai.

## 4. Pertanyaan yang Sering Diajukan (FAQ)

### Apakah Agro Prima Greenhouse melayani proyek pembibitan kelompok tani atau instansi?
Ya. Kami siap menyusun spesifikasi teknis dan RAB rinci sesuai kebutuhan kelompok tani, perusahaan perkebunan, maupun proyek pengadaan instansi.

### Berapa mesh insect net yang paling aman untuk pembibitan cabai?
Minimal **50 mesh** agar kutu kebul tidak bisa menembus jaring, sambil tetap menjaga ventilasi atas (*monitor roof*) agar suhu di dalam nursery tidak pengap.

### Apakah bisa sekaligus pesan tray semai dan weedmat?
Bisa. Material pendukung seperti tray semai 128 lubang, mulsa, plastik UV, dan insect net tersedia di katalog kami.

---

Ingin menghitung RAB nursery sesuai target jumlah bibit per bulan? Cek [layanan kontraktor greenhouse](/jasa/pembuatan-greenhouse/) atau [konsultasi RAB greenhouse pembibitan via WhatsApp](${WA_BASE}${encodeURIComponent('Halo Agro Prima Greenhouse, saya ingin konsultasi RAB jasa pembuatan greenhouse pembibitan (nursery).')}).`,
  },
  {
    slug: 'jasa-ganti-plastik-uv-insect-net-greenhouse',
    title: 'Jasa Ganti Plastik UV & Insect Net Greenhouse: Tanda Harus Ganti, Cara Pasang & Biayanya',
    description: 'Panduan jasa ganti plastik UV dan insect net greenhouse: tanda material sudah rusak, alur penggantian aman tanpa merusak tanaman, dan faktor biaya.',
    heroImage: '/images/artikel/pemasangan-plastik-uv-greenhouse.webp',
    category: 'Material & Saprodi',
    tags: [
      'jasa ganti plastik uv greenhouse',
      'jasa pasang insect net',
      'perawatan atap greenhouse',
      'harga ganti plastik uv per m2',
      'spring clip profil lock',
    ],
    author: 'Tim Ahli Agro Prima Greenhouse',
    status: 'scheduled',
    featured: false,
    scheduledAt: new Date('2027-01-07T01:00:00.000Z'),
    content: `## Jawaban Singkat

> **Plastik UV greenhouse** umumnya perlu diganti setiap **3–5 tahun**, sedangkan **insect net 50 mesh** bertahan sekitar **4–6 tahun** tergantung paparan cuaca dan kualitas penguncinya. Tanda paling jelas waktunya ganti adalah plastik mulai kusam/menguning (transmisi cahaya turun drastis), getas mudah robek saat ditarik, atau muncul kebocoran berulang di beberapa titik. Penggantian paling aman dilakukan saat **jeda antar-siklus tanam** dengan sistem *spring clip & profile lock*.

Menunda penggantian plastik UV yang sudah buram sering tidak disadari petani, padahal penurunan cahaya 20%–30% langsung menurunkan tingkat kemanisan (Brix) buah melon dan memperlambat pertumbuhan sayuran daun.

## 1. Tanda Plastik UV & Insect Net Harus Segera Diganti

| Kondisi Fisik | Dampak ke Budidaya | Tindakan yang Disarankan |
| --- | --- | --- |
| Plastik kusam / menguning pekat | Fotosintesis menurun, tanaman kurus (etiolasi) | Ganti atap plastik UV 200 mikron baru |
| Retak rambut / getas di lipatan | Mudah robek lebar saat hujan angin | Segera jadwalkan penggantian sebelum puncak hujan |
| Tambalan selotip UV sudah banyak | Bocor menyebar & memicu jamur/penyakit | Lebih hemat ganti 1 bentang penuh daripada tambal terus |
| Insect net sobek / kendor di bawah | Hama kutu kebul & ulat bebas masuk | Ganti kasa 50 mesh + rapikan pengunci bawah |

## 2. Alur Pengerjaan Jasa Ganti Atap Greenhouse

1. **Inspeksi Rangka & Klip Lama:** Sebelum memasang plastik baru, tim mengecek apakah ada bagian rangka tajam, karat, atau kawat *spring clip* yang sudah berkarat agar tidak melukai plastik baru.
2. **Pembersihan Profil Lock:** Mengeluarkan sisa plastik lama dari rel C-channel.
3. **Penarikan & Penguncian Bertahap:** Dilakukan saat pagi hari (angin tenang, suhu belum terlalu panas) agar tarikan kencang merata dan tidak melar berlebih.
4. **Uji Ketegangan & Cek Kebocoran:** Memastikan tidak ada kantong air di sepanjang atap dan sambungan talang rapat.

## 3. Faktor Penentu Biaya Jasa Ganti Plastik UV

- **Luas Bentang Atap & Dinding:** Dihitung dari luas permukaan atap melengkung (bukan hanya luas lantai) dan tinggi dinding.
- **Ketinggian Bangunan:** Atap di atas 4–5 meter membutuhkan scaffolding/alat bantu kerja ekstra.
- **Kondisi Profil Lock:** Jika profil C-channel lama masih bagus, Anda cukup membeli plastik UV + kawat *spring clip* baru saja sehingga biaya jauh lebih hemat.

## 4. Pertanyaan yang Sering Diajukan (FAQ)

### Apakah Agro Prima Greenhouse melayani jasa ganti plastik UV saja untuk greenhouse yang dulu dibangun kontraktor lain?
Ya, kami melayani jasa penggantian atap plastik UV, paranet, insect net, sekaligus perbaikan ringan rangka untuk greenhouse eksisting.

### Berapa lama proses ganti plastik UV untuk greenhouse 200 m²?
Jika rangka dalam kondisi baik dan cuaca mendukung, penggantian atap seluas 200 m² umumnya selesai dalam **1–2 hari kerja**.

### Apakah bisa beli materialnya saja jika sudah punya tukang sendiri?
Bisa. Anda dapat memesan roll plastik UV 200 mikron, insect net 50 mesh, dan spring clip, lalu tim kami juga siap memberi panduan pemasangan.

---

Atap greenhouse Anda mulai kusam atau sobek? Cek [material plastik UV & insect net](/produk/perlengkapan-greenhouse/) atau langsung [tanya estimasi jasa ganti plastik UV via WhatsApp](${WA_BASE}${encodeURIComponent('Halo Agro Prima Greenhouse, saya ingin tanya estimasi jasa ganti plastik UV / insect net greenhouse.')}).`,
  },
  {
    slug: 'cara-memilih-kontraktor-jasa-pembuatan-greenhouse-terpercaya',
    title: 'Cara Memilih Kontraktor Jasa Pembuatan Greenhouse Terpercaya: 6 Checklist Sebelum DP',
    description: 'Panduan objektif memilih kontraktor jasa pembuatan greenhouse terpercaya: 6 checklist cek spesifikasi RAB, workshop fisik, portofolio, dan garansi.',
    heroImage: '/images/about/kontraktor-greenhouse-malang.webp',
    category: 'Panduan Konstruksi',
    tags: [
      'kontraktor jasa pembuatan greenhouse terpercaya',
      'tips memilih kontraktor greenhouse',
      'rab pembuatan greenhouse',
      'kontraktor greenhouse malang',
      'jasa bangun greenhouse indonesia',
    ],
    author: 'Tim Ahli Agro Prima Greenhouse',
    status: 'scheduled',
    featured: true,
    scheduledAt: new Date('2027-01-11T01:00:00.000Z'),
    content: `## Jawaban Singkat

> Sebelum mentransfer DP ke **kontraktor jasa pembuatan greenhouse**, pastikan 6 hal ini terpenuhi: **(1) alamat workshop/toko fisik jelas**, **(2) RAB mencantumkan ketebalan material dalam mm & mikron secara spesifik**, **(3) memiliki dokumentasi proyek lapangan asli**, **(4) berani membahas desain ventilasi & ketahanan angin sesuai komoditas**, **(5) sistem penguncian plastik pakai spring clip/lock profile**, dan **(6) alur pembayaran bertahap sesuai progres**.

Membangun greenhouse adalah investasi bernilai puluhan hingga ratusan juta rupiah. Selisih harga murah di awal sering berubah menjadi biaya perbaikan besar jika material diperkecil diam-diam atau desain tidak sesuai iklim lokal.

## 1. 6 Checklist Wajib Sebelum Memilih Kontraktor Greenhouse

| No | Poin Verifikasi | Tanda Kontraktor Profesional | Tanda Bahaya (Red Flag) |
| --- | --- | --- | --- |
| 1 | Alamat Workshop & Gudang | Punya lokasi fisik jelas & bisa dikunjungi | Hanya nomor WA tanpa alamat yang bisa dicek |
| 2 | Transparansi RAB | Menulis ukuran pipa (inch & mm), mikron UV, mesh insect net | Hanya menulis "harga borongan per m²" tanpa rincian bahan |
| 3 | Portofolio Asli | Punya foto/video proses pengerjaan & hasil jadi | Hanya memakai foto dari internet / luar negeri |
| 4 | Pemahaman Budidaya | Menanyakan komoditas, ketinggian lokasi & arah angin | Langsung kasih 1 desain sama untuk semua tanaman |
| 5 | Standar Pemasangan | Memakai pondasi cor, bracing silang & spring clip lock | Rangka hanya ditancap tanah & plastik dipaku |
| 6 | Skema Pembayaran | Bertahap (DP fabrikasi → material tiba → serah terima) | Meminta lunas 100% di muka tanpa kontrak jelas |

## 2. Mengapa "Harga Termurah per m²" Sering Menjebak?

Dua penawaran greenhouse ukuran sama bisa berbeda harga 20%–35%. Sebelum memilih yang termurah, bandingkan:
- **Ketebalan pipa galvanis / baja ringan:** selisih 0,3–0,5 mm sangat memengaruhi kekuatan menahan angin dan beban buah.
- **Tinggi tiang & ventilasi atap:** greenhouse rendah memang lebih murah bahannya, tetapi suhu di dalam akan terlalu panas untuk tanaman.
- **Kelengkapan item:** apakah harga sudah termasuk pondasi, pintu ganda, talang air, dan ongkos kirim material?

Untuk patokan awal komponen biaya, Anda bisa membaca [panduan biaya pembuatan greenhouse](/artikel/biaya-pembuatan-greenhouse/).

## 3. Pertanyaan Kritis yang Sebaiknya Anda Ajukan Saat Konsultasi

1. *"Untuk komoditas [melon / sayuran / anggrek] di daerah saya, tinggi tiang dan model ventilasi apa yang disarankan?"*
2. *"Boleh minta rincian ketebalan pipa (mm), merek/mikron plastik UV, dan ukuran mesh insect net di RAB?"*
3. *"Bagaimana cara mengatasi aliran air hujan dan arah angin kencang di lahan saya?"*

Kontraktor yang benar-benar berpengalaman di lapangan akan mampu menjawab ketiga pertanyaan ini dengan logika teknis yang jelas.

## 4. Pertanyaan yang Sering Diajukan (FAQ)

### Apakah saya bisa survei atau mengunjungi workshop Agro Prima Greenhouse terlebih dahulu?
Tentu. Workshop dan toko material kami berlokasi di Kedungkandang, Kota Malang, dan terbuka untuk diskusi teknis maupun pengecekan langsung kualitas material.

### Apakah Agro Prima Greenhouse melayani pembuatan di luar Jawa Timur?
Ya, kami melayani fabrikasi dan pemasangan greenhouse ke seluruh wilayah Jawa, Bali, Sumatera, Kalimantan, hingga Sulawesi.

### Apakah konsultasi awal dan estimasi RAB dikenakan biaya?
Konsultasi spesifikasi awal dan penyusunan estimasi RAB dasar melalui WhatsApp tidak dikenakan biaya.

---

Ingin membandingkan spesifikasi dan RAB secara transparan untuk proyek Anda? Kenali profil kami di [halaman Tentang Kami](/tentang-kami/), lihat [dokumentasi proyek](/proyek/), atau [konsultasi langsung via WhatsApp](${WA_BASE}${encodeURIComponent('Halo Agro Prima Greenhouse, saya ingin konsultasi spesifikasi dan estimasi RAB pembuatan greenhouse.')}).`,
  },
];

async function run() {
  console.log(`Scheduling ${BATCH_ARTICLES.length} pillar articles into Neon Postgres...\n`);

  let inserted = 0;
  let skipped = 0;

  for (const item of BATCH_ARTICLES) {
    const res = await db
      .insert(schema.articles)
      .values(item)
      .onConflictDoNothing({ target: schema.articles.slug })
      .returning({ id: schema.articles.id, slug: schema.articles.slug, scheduledAt: schema.articles.scheduledAt });

    if (res.length > 0) {
      inserted++;
      console.log(`+ SCHEDULED [${res[0].id}] ${res[0].slug} -> ${res[0].scheduledAt?.toISOString()}`);
    } else {
      skipped++;
      console.log(`= SKIPPED (already exists): ${item.slug}`);
    }
  }

  console.log(`\nDone: ${inserted} scheduled, ${skipped} skipped.`);
}

run().catch((err) => {
  console.error('Failed to schedule articles:', err);
  process.exit(1);
});
