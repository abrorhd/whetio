# Whetio

**Asah sedikit, tajam tiap hari.** Latihan ujian harian yang singkat, berwaktu, dan terukur.
Maskot: burung pelatuk — mematuk rutin, cepat, tepat sasaran.

Whetio adalah situs persiapan ujian dengan beberapa program. Laman depan hanya berisi daftar program; menu khusus tiap program (materi, latihan, metode, Akses Penuh) ada di laman programnya.

- **Persiapan UPKP** di `/upkp/` (UPKP 2027: 15 November 2027, `TGL_UPKP` di `assets/js/rencana.js`):
  - **Persiapan Psikotes UPKP 2027** di `/psikotes/` (paket simulasi 19 Nov – 2 Des 2026 tetap bisa dipakai);
  - **Persiapan TPA UPKP 2027** di `/upkp/tpa/`: segera hadir;
  - **Persiapan TBI UPKP 2027** di `/upkp/tbi/`: segera hadir.
- **Program Persiapan CPNS 2026** di `/cpns/`: simulasi SKD CAT, drill TWK/TIU/TKP, dan materi subbab bervideo.
- **Persiapan IELTS/TOEFL** di `/ielts-toefl/`: segera hadir.

## Isi situs

| Path | Isi |
| --- | --- |
| `/` | Laman depan Whetio: daftar program (Persiapan UPKP, Persiapan CPNS; TBI dan IELTS/TOEFL segera hadir), traktir, kritik & saran |
| `/upkp/` | Laman Persiapan UPKP: hitung mundur ke 15 Nov 2027, kartu Psikotes UPKP 2027, TPA dan TBI UPKP 2027 (segera hadir) |
| `/upkp/tpa/`, `/upkp/tbi/` | Persiapan TPA dan TBI UPKP 2027: pemberitahuan "segera hadir" |
| `/psikotes/` | Laman Persiapan Psikotes UPKP 2027: hitung mundur ke UPKP 15 Nov 2027, paket terbaru, menu program (Materi, Latihan bebas, Metode, Akun, Akses Penuh), fokus latihan, progres, semua paket |
| `/cpns/` | Hub Persiapan CPNS 2026: hitung mundur SKD, aturan & NAB 2026, peta materi TWK/TIU/TKP, jadwal nasional |
| `/cpns/simulasi/` | Simulasi SKD CAT: 30 TWK + 35 TIU + 45 TKP, 100 menit, ragu-ragu, peringatan nomor kosong, skor per subtes, cek NAB per formasi, pembahasan. Progres di localStorage |
| `/cpns/drill/` | Drill per subtes/topik dengan pembahasan langsung (`?sub=twk\|tiu\|tkp&topik=…&mulai=1`) |
| `/cpns/materi/<subbab>/` | 24 subbab (11 TWK, 7 TIU, 6 TKP). Bervideo: `ham-uud-1945`, `sejarah-pancasila`, `deret-angka`, `tkp-pelayanan-publik`, `lembaga-negara`, `bahasa-indonesia-eyd`, `silogisme`, `tkp-anti-radikalisme`. Halaman berbasis data (`cpns/materi/subbab.js`): `pembukaan-amandemen-uud`, `lembaga-negara`, `nkri-wawasan-nusantara`, `ketahanan-otonomi`, `bhinneka-tunggal-ika`, `sejarah-pergerakan`, `integritas-bela-negara`, `antikorupsi-gratifikasi`, `bahasa-indonesia-eyd`, `silogisme`, `analogi-verbal`, `penalaran-analitis`, `hitung-cepat`, `soal-cerita`, `figural`, `tkp-jejaring-kerja`, `tkp-sosial-budaya`, `tkp-tik`, `tkp-profesionalisme`, `tkp-anti-radikalisme`. Video subbab berbasis data diisi lewat `"video": "<menit>"` di objek halaman, file `video.mp4` dan `poster.jpg` di folder subbab |
| `/ielts-toefl/` | Persiapan IELTS/TOEFL: pemberitahuan "segera hadir" |
| `/psikotes/paket/<tanggal>/` | Simulasi penuh 11 subtes (mode simulasi berwaktu / latihan bebas), tab Kunci dan Rekap |
| `/psikotes/latihan/` | Latihan bebas tanpa batas: pilih subtes, jumlah soal, tempo 150/100/80% |
| `/psikotes/metode/` | Metode belajar, teknik per subtes, panduan kepribadian, rencana harian sampai hari H |
| `/tip/` | Dukungan lewat Trakteer (trakteer.id/whetio) |
| `/akun/` | Daftar/masuk (email + password, verifikasi kode email), ubah password (password saat ini wajib, opsi keluarkan perangkat lain; lewat `change-password` Neon Auth), sinkron progres, keluar, hapus akun |
| `/privasi/` | Kebijakan privasi |

## Susunan paket simulasi penuh

| No | Subtes | Soal | Waktu | Batas/soal | Sumber soal |
| --- | --- | --- | --- | --- | --- |
| 1 | Logika Penalaran Instruksi | 20 | 14 mnt | 45 dtk | generator |
| 2 | Penalaran Silogisme | 24 | 20 mnt | 60 dtk | generator (dibuktikan lewat semua model Venn / tabel kebenaran) |
| 3 | Diagram Reasoning | 20 | 18 mnt | 60 dtk | generator SVG |
| 4 | Sinonim-Antonim | 30 | 10 mnt | 30 dtk | ditulis Claude tiap hari |
| 5 | Pengelompokan Kata | 25 | 8 mnt | 30 dtk | ditulis Claude tiap hari |
| 6 | Operasi Matematika | 20 | 12 mnt | 45 dtk | generator |
| 7 | Aritmatika Sosial | 20 | 12 mnt | 45 dtk | generator |
| 8 | Block Pattern | 30 | 4 mnt | 10 dtk | generator SVG |
| 9 | Visual Matching | 150 | 12,5 mnt | 5 dtk | generator SVG |
| 10 | Tes Penilaian Diri | 61 | 30 mnt | – | bank `data/kepribadian.json` (248 pernyataan; 6 butir berulang + 4 pasangan berlawanan) |
| 11 | Tes Kepribadian (Kantor & Lingkungan) | 68 | 40 mnt | – | bank `data/kepribadian.json` (75 situasi × 4 pernyataan) |

Generator memakai benih tanggal, jadi paket sebuah tanggal selalu sama. Kunci pilihan ganda diratakan A–E per subtes. Butir kepribadian diperbarui tiap hari: `buat-paket.mjs` mendahulukan pernyataan dan situasi yang belum pernah keluar di paket sebelumnya (lalu yang paling jarang), dengan sebaran dimensi tetap seimbang.

## Struktur kode

| Path | Isi |
| --- | --- |
| `assets/js/gen/*.js` | Generator per subtes + metadata (`index.js`); dipakai browser (latihan bebas) dan Node (penerbit paket) |
| `assets/js/kuis.js` | Mesin simulasi: timer subtes & per soal, 4 jenis jawaban, hasil, pembahasan, kunci, rekap |
| `assets/js/beranda.js`, `latihan.js`, `paket.js`, `rencana.js`, `merek.js` | Beranda, latihan bebas, pemuat paket, rencana belajar, logo & maskot |
| `assets/js/merek.js` (lanjutan) | Ikon (`IKON`), ilustrasi kartu program (`ILUSTRASI`), tombol "Ke atas" melayang, suara tok saat maskot diklik |
| `assets/js/segera.js` | Halaman program "segera hadir" (TPA, TBI, IELTS/TOEFL): hero navy dengan ubin maskot miring |
| `assets/whetio.css` · bagian "Pola visual" | Komponen dari kanvas Rekomendasi Visual: `.stabilo`, `.label-kecil`, `.deret-angka`, `.tautan-garis`, `.pejal`, `.ke-atas`, `.kartu-program`, `.narasi-asah` (batang patukan), `.cara-kerja`, `.tiket`, `.chip-bayar`, `.hero-segera`, `.ubin-maskot` |
| `scripts/buat-paket.mjs` | Terbitkan paket: `node scripts/buat-paket.mjs <YYYY-MM-DD> --verbal <verbal.json>` |
| `scripts/cek-verbal.mjs` | Validasi soal verbal (jumlah, format, tidak mengulang 7 paket terakhir, panjang kata tidak jadi petunjuk, variasi PK) |
| `scripts/uji-generator.mjs` | Uji tahan banting generator di banyak benih |

## Format soal verbal (`verbal.json`, di luar repo)

```json
[
  {"t":"SA","w":["KUNCI1","KUNCI2","pengecoh","pengecoh","pengecoh"],"r":"S","e":"pembahasan"},
  {"t":"PK","f":"L","q":["kata1","kata2","kata3"],"o":["KUNCI","pengecoh","pengecoh","pengecoh","pengecoh"],"g":"nama kelompok","kk":"kerja","dasar":"makna","d":"gerak-tindakan","e":"pembahasan"},
  {"t":"PK","f":"B","o":["KATA_PALING_BERBEDA","anggota","anggota","anggota","anggota"],"g":"nama kelompok","kk":"benda","dasar":"fungsi","d":"rumah-benda","e":"pembahasan"}
]
```

30 SA (sinonim dan antonim masing-masing ≥12) + 25 PK (format L dan B masing-masing ≥10).

Variasi PK (diperiksa `cek-verbal.mjs`, daftar lengkap di `VARIASI`): label `kk` (benda/nama/abstrak/kerja/sifat), `dasar` (jenis/fungsi/ciri/bagian/makna), dan `d` (bidang). Per paket: kerja ≥4, sifat ≥4, abstrak ≥3, benda ≤10, nama ≤5; makna ≥3, fungsi/ciri/bagian ≥2, jenis ≤12; tiap bidang ≤2 dan minimal 12 bidang. Kata PK diperbarui setiap hari: tidak boleh ada kata (3 kata soal + 5 opsi) maupun nama kelompok yang pernah dipakai di PK paket mana pun sebelumnya.

Block Pattern memakai pola 6×6 (kuadran 3×3, sel segitiga dan setengah) dengan pengecoh nyaris sama; Visual Matching memakai gambar 5–7 ruas garis yang berkeluarga (diputar, dicerminkan, atau digeser satu ruas). Paket yang sudah terbit menyimpan gambarnya sendiri, jadi tidak ikut berubah.

## Akun & database

- Neon (dibuat lewat integrasi Vercel Marketplace, region Singapura; organisasi Neon "Vercel: abrorhd" — JANGAN uninstall integrasi Neon di Vercel karena ikut menghapus database). Login memakai Neon Managed Better Auth; proxy `api/auth-proxy.js` membuat cookie sesi menjadi milik domain situs.
- `api/progres.js` menyimpan progres per pengguna (`profil`, `hasil` per paket×subtes, `latihan`). Progres tetap utama di browser; bila masuk, otomatis dikirim setiap subtes selesai dan ditarik saat membuka beranda/paket.
- Akses tabel hanya lewat fungsi server yang memeriksa sesi; `DATABASE_URL` tidak pernah dikirim ke browser.

## Deploy

Cloudflare Workers (Workers Builds, terhubung ke repo): setiap push ke `main` dideploy dengan `npx wrangler deploy` ke https://whetio.com. `worker.js` + `server/adapter.js` menjalankan handler `api/*.js`; aset statis dari root (pengecualian di `.assetsignore`, header di `_headers`). Variabel: `DATABASE_URL` (secret), `NEON_AUTH_BASE_URL`, `ADMIN_EMAILS`, nanti `TRAKTEER_WEBHOOK_TOKEN` (secret) dan `TRAKTEER_URL`.
`whetio.vercel.app` hanya pengalih ke whetio.com (vercel.json). Laporan soal masuk ke `/admin/`.

## Program Persiapan CPNS

- Mesin: `cpns/js/cat.js` (drill + simulasi), `cpns/js/tiu.js` (generator TIU: deret, hitung cepat, perbandingan kuantitatif, ditambah silogisme dan aritmetika sosial dari `assets/js/gen/`), gaya `cpns/cpns.css`.
- Bank soal orisinal: `cpns/bank/twk.js` (TWK, 251 butir), `cpns/bank/tkp.js` (TKP enam pilar 2026, 240 butir, 40 per pilar, nilai opsi 1–5), `cpns/bank/analogi.js` (analogi TIU, 100 butir). TIU figural dibuat `cpns/js/figural.js` (SVG); penalaran analitis, deret huruf, dan soal cerita peluang/himpunan/statistika/bangun datar dibuat `cpns/js/tiu2.js`.
- Versi simulasi (`st.v`): 1 = sebelum 22 Des 2026, 2 = 22 Des 2026, 3 = sekarang. `bangunSimulasi(seed, ids, versi)` memakai komposisi dan generator versi itu (`KOMPOSISI_V1`, `KOMPOSISI_V2`, `KOMPOSISI_SIM`; analogi v2 = 60 butir pertama), sehingga simulasi lama yang dibuka ulang tetap menampilkan soal yang sama. Bank TWK/TKP hanya boleh ditambah di akhir.
- Simulasi memilih TWK/TKP per kuota topik dan mengutamakan soal yang belum keluar (riwayat di localStorage `whetio:cpns:terpakai`). Sesi simulasi lama (tanpa `ids`) tetap dibangun dengan bank dan komposisi versi 1.
- Mode tamu: `assets/js/tamu.js` memasang bilah "Mode tamu" (Masuk gratis, Apa untungnya?, tutup 7 hari di `whetio:tamu:tutup`) di atas semua halaman CPNS bila belum masuk. Bila sudah masuk, modul yang sama memanggil `sinkronCpns()`.
- Progres CPNS ikut akun lewat `api/progres.js` sebagai tiga baris `hasil` dengan `paket_id = "cpns"`: `SIM` (riwayat simulasi, digabung per seed), `DRL` (capaian drill per perangkat, kunci `whetio:perangkat`; perangkat lain disimpan di `whetio:cpns:drill:lain` dan dijumlah `bacaDrill()`), `PAK` (id soal yang sudah keluar). Baris hanya dikirim bila isinya beda dari yang terakhir dilihat di server (`whetio:cpns:server`).
- Halaman subbab ringkas: isi berupa objek data di `index.html` masing-masing, dirender `cpns/materi/subbab.js`. Latihan diambil dari bank (id tetap) atau generator TIU dengan benih tetap.
- Subbab materi: `cpns/materi/materi.css` dan `materi.js` (kartu balik + dek latihan) dipakai semua halaman subbab; `video.mp4` dan `poster.jpg` ada di folder subbab.
- NAB SKD 2026 (KepmenPANRB 674/2026): umum TWK ≥ 65, TIU ≥ 80, TKP ≥ 166; cum laude total ≥ 311 dan TIU ≥ 85; disabilitas dan Putra/Putri Papua total ≥ 286 dan TIU ≥ 60.
