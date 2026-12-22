// Generator soal TIU figural (gambar SVG): seri rotasi, seri dua sifat, seri bangun, analogi gambar, dan gambar yang berbeda.
// Keadaan gambar = { b: bentuk, r: rotasi (kelipatan 45°), m: dicerminkan (0/1), f: "penuh"|"kosong" }.
// Semua bentuk dasar sengaja tidak simetris (kiral), jadi setiap pasangan (r, m) menghasilkan gambar yang berbeda.

const BENTUK = {
  F: "M30 18H72V31H44V44H64V57H44V82H30Z",
  bendera: "M28 14H38V86H28ZM38 16L76 30L38 46Z",
  sepatu: "M24 22H38V60H64V48L78 66L64 84V74H24Z",
  kait: "M30 16H70V30H44V56H58V44H72V70H30Z",
};
const NAMA_BENTUK = Object.keys(BENTUK);
const mod = (a) => ((a % 360) + 360) % 360;
const kunci = (s) => s.poli ? `p${s.n}-${s.t}` : `${s.b}|${mod(s.r)}|${s.m}|${s.f}`;
const putar = (s, d) => ({ ...s, r: mod(s.r + d) });
const cermin = (s) => ({ ...s, r: mod(-s.r), m: 1 - s.m });
const balikIsi = (s) => ({ ...s, f: s.f === "penuh" ? "kosong" : "penuh" });

function svgBentuk(s, uk = 64) {
  if (s.poli) return svgPoli(s, uk);
  const t = `rotate(${s.r} 50 50)${s.m ? " translate(100 0) scale(-1 1)" : ""}`;
  const isi = s.f === "penuh" ? 'fill="currentColor"' : 'fill="none"';
  return `<svg class="fig" viewBox="0 0 100 100" width="${uk}" height="${uk}" aria-hidden="true"><rect x="3" y="3" width="94" height="94" rx="10" fill="none" stroke="currentColor" stroke-opacity=".18" stroke-width="2"/><path d="${BENTUK[s.b]}" transform="${t}" ${isi} stroke="currentColor" stroke-width="4" stroke-linejoin="round"/></svg>`;
}
function svgPoli(s, uk) {
  const pts = [];
  for (let i = 0; i < s.n; i++) { const a = -Math.PI / 2 + (i * 2 * Math.PI) / s.n; pts.push(`${(50 + 34 * Math.cos(a)).toFixed(1)},${(52 + 34 * Math.sin(a)).toFixed(1)}`); }
  const titik = [];
  const posisi = [[50, 52], [40, 46], [60, 58], [60, 46], [40, 58], [50, 40], [50, 64]];
  for (let i = 0; i < s.t; i++) titik.push(`<circle cx="${posisi[i][0]}" cy="${posisi[i][1]}" r="4.2" fill="currentColor"/>`);
  return `<svg class="fig" viewBox="0 0 100 100" width="${uk}" height="${uk}" aria-hidden="true"><rect x="3" y="3" width="94" height="94" rx="10" fill="none" stroke="currentColor" stroke-opacity=".18" stroke-width="2"/><polygon points="${pts.join(" ")}" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/>${titik.join("")}</svg>`;
}
const tanya = (uk = 64) => `<svg class="fig" viewBox="0 0 100 100" width="${uk}" height="${uk}" aria-hidden="true"><rect x="3" y="3" width="94" height="94" rx="10" fill="none" stroke="currentColor" stroke-dasharray="7 6" stroke-width="3"/><text x="50" y="66" text-anchor="middle" font-size="46" font-weight="800" fill="currentColor">?</text></svg>`;
const deretan = (arr) => `<div class="fig-baris">${arr.map((s) => (s ? svgBentuk(s) : tanya())).join("")}</div>`;
const arahTeks = (d) => `${Math.abs(d)}° ${d > 0 ? "searah" : "berlawanan arah"} jarum jam`;

// Lengkapi pengecoh sampai 4 gambar unik, menolak yang sama dengan kunci.
function pengecoh(rng, benar, calon, cadangan) {
  const lihat = new Set([kunci(benar)]), out = [];
  for (const c of rng.shuffle(calon)) { const k = kunci(c); if (!lihat.has(k)) { lihat.add(k); out.push(c); } if (out.length === 4) return out; }
  for (let i = 0; out.length < 4 && i < 200; i++) { const c = cadangan(rng); const k = kunci(c); if (!lihat.has(k)) { lihat.add(k); out.push(c); } }
  return out;
}

const POLA = {
  rotasi(rng) {
    const d = rng.pick([45, 90, 135, -45, -90]);
    const a = { b: rng.pick(NAMA_BENTUK), r: rng.pick([0, 45, 90, 180, 270]), m: rng.int(0, 1), f: rng.pick(["penuh", "kosong"]) };
    const seri = [0, 1, 2, 3].map((i) => putar(a, i * d)), benar = putar(a, 4 * d);
    const salah = pengecoh(rng, benar, [putar(a, 3 * d), putar(a, 5 * d), cermin(benar), putar(benar, 90), putar(benar, 180), balikIsi(benar)], (r) => putar(benar, r.pick([45, 90, 135, 180, 225, 270, 315])));
    return { q: `<p>Gambar berikutnya dari seri ini adalah …</p>${deretan([...seri, null])}`, benar, salah,
      e: `Setiap langkah, gambar diputar ${arahTeks(d)} tanpa dicerminkan. Gambar kelima adalah gambar keempat diputar ${Math.abs(d)}° lagi.` };
  },
  duaSifat(rng) {
    const d = rng.pick([90, -90, 45]);
    const a = { b: rng.pick(NAMA_BENTUK), r: rng.pick([0, 90, 180]), m: rng.int(0, 1), f: "penuh" };
    const seri = [0, 1, 2, 3].map((i) => { const s = putar(a, i * d); return i % 2 ? balikIsi(s) : s; });
    const benar = putar(a, 4 * d);
    const salah = pengecoh(rng, benar, [balikIsi(benar), putar(benar, d), balikIsi(putar(benar, d)), cermin(benar), putar(a, 3 * d)], (r) => putar(benar, r.pick([90, 180, 270])));
    return { q: `<p>Perhatikan arah dan warna gambar. Gambar berikutnya adalah …</p>${deretan([...seri, null])}`, benar, salah,
      e: `Ada dua pola sekaligus: gambar berputar ${arahTeks(d)} setiap langkah, dan warnanya bergantian penuh–kosong. Gambar kelima harus berwarna penuh dan berada pada putaran berikutnya.` };
  },
  bangun(rng) {
    const n0 = rng.int(3, 4), t0 = rng.int(5, 6), arah = rng.chance(0.5) ? 1 : -1;
    const seri = [0, 1, 2, 3].map((i) => ({ poli: 1, n: n0 + i, t: arah > 0 ? t0 - i : 1 + i }));
    const benar = { poli: 1, n: n0 + 4, t: arah > 0 ? t0 - 4 : 5 };
    const salah = pengecoh(rng, benar, [{ poli: 1, n: n0 + 4, t: benar.t + 1 }, { poli: 1, n: n0 + 3, t: benar.t }, { poli: 1, n: n0 + 5, t: benar.t }, { poli: 1, n: n0 + 4, t: Math.max(0, benar.t - 1) }, { poli: 1, n: n0 + 3, t: benar.t + 1 }], (r) => ({ poli: 1, n: n0 + r.int(2, 6), t: r.int(0, 6) }));
    return { q: `<p>Perhatikan jumlah sisi bangun dan jumlah titik. Gambar berikutnya adalah …</p>${deretan([...seri, null])}`, benar, salah,
      e: `Jumlah sisi bertambah satu setiap langkah (${n0}, ${n0 + 1}, ${n0 + 2}, ${n0 + 3}, lalu ${n0 + 4}), sedangkan jumlah titik ${arah > 0 ? "berkurang" : "bertambah"} satu (${seri.map((s) => s.t).join(", ")}, lalu ${benar.t}).` };
  },
  analogi(rng) {
    const T = rng.pick([
      ["diputar 90° searah jarum jam", (s) => putar(s, 90)],
      ["diputar 180°", (s) => putar(s, 180)],
      ["dicerminkan kiri–kanan", cermin],
      ["warnanya dibalik", balikIsi],
      ["diputar 90° berlawanan arah jarum jam lalu warnanya dibalik", (s) => balikIsi(putar(s, -90))],
    ]);
    const [b1, b2] = rng.shuffle(NAMA_BENTUK.slice()).slice(0, 2);
    const A = { b: b1, r: rng.pick([0, 90, 180, 270]), m: 0, f: rng.pick(["penuh", "kosong"]) }, C = { b: b2, r: rng.pick([0, 90, 180, 270]), m: rng.int(0, 1), f: rng.pick(["penuh", "kosong"]) };
    const benar = T[1](C);
    const salah = pengecoh(rng, benar, [C, putar(C, 90), putar(C, -90), putar(C, 180), cermin(C), balikIsi(C), balikIsi(putar(C, 90))], (r) => putar(C, r.pick([45, 135, 225, 315])));
    return { q: `<p>Gambar pertama berubah menjadi gambar kedua. Dengan aturan yang sama, gambar ketiga berubah menjadi …</p><div class="fig-baris">${svgBentuk(A)}<span class="fig-tanda">→</span>${svgBentuk(T[1](A))}<span class="fig-tanda">::</span>${svgBentuk(C)}<span class="fig-tanda">→</span>${tanya()}</div>`, benar, salah,
      e: `Aturannya: gambar ${T[0]}. Terapkan aturan yang sama pada gambar ketiga.` };
  },
  berbeda(rng) {
    const b = rng.pick(NAMA_BENTUK), f = rng.pick(["penuh", "kosong"]);
    const sudut = rng.shuffle([0, 45, 90, 135, 180, 225, 270, 315]).slice(0, 5);
    const semua = sudut.slice(0, 4).map((r) => ({ b, r, m: 0, f }));
    const beda = { b, r: sudut[4], m: 1, f };
    return { q: `<p>Empat gambar berikut adalah bentuk yang sama yang hanya diputar. Gambar yang berbeda adalah …</p>`, benar: beda, salah: semua, ganjil: true,
      e: "Empat gambar bisa saling berimpit bila diputar. Gambar kunci adalah bayangan cermin, jadi tidak akan pernah berimpit dengan yang lain hanya dengan diputar." };
  },
};
export const JENIS_FIGURAL = Object.keys(POLA);

// Soal figural siap pakai: { q, o: [5 SVG], k, e }. Opsi diacak di sini.
export function figural(rng, jenis) {
  const p = POLA[jenis || rng.pick(JENIS_FIGURAL)](rng);
  const semua = [p.benar, ...p.salah].map((s) => svgBentuk(s, 56));
  const urut = rng.shuffle([0, 1, 2, 3, 4]);
  return { tipe: "Figural", q: p.q, o: urut.map((i) => semua[i]), k: urut.indexOf(0), e: p.e, sudah: true };
}
