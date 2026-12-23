// Generator soal TIU SKD CPNS: deret angka, hitung cepat, perbandingan kuantitatif, ditambah
// silogisme dan aritmetika sosial dari mesin psikotes Whetio, dan bank analogi verbal.
import { buatRng, susunOpsi, unikkan, ribuan } from "../../assets/js/gen/rng.js";
import { silogisme } from "../../assets/js/gen/silogisme.js";
import { aritmatika } from "../../assets/js/gen/aritmatika.js";
import { ANALOGI } from "../bank/analogi.js";
import { figural } from "./figural.js";
import { analitis, deretHuruf, ceritaBaru } from "./tiu2.js";

const n = (x) => ribuan(x);
const daftar = (arr) => arr.map(n).join(", ");

// ---------- deret angka ----------
const POLA_DERET = [
  (r) => { const a = r.int(2, 40), d = r.pick([2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 15]) * (r.chance(0.2) ? -1 : 1); const s = [0, 1, 2, 3, 4].map((i) => a + i * d); if (s[4] <= 0) return null;
    return { s, k: a + 5 * d, e: `Deret aritmetika: setiap suku ${d > 0 ? "ditambah" : "dikurangi"} ${Math.abs(d)}. Jadi ${n(s[4])} ${d > 0 ? "+" : "−"} ${Math.abs(d)} = ${n(a + 5 * d)}.`, sal: [a + 5 * d + 1, a + 5 * d - 1, a + 6 * d, a + 4 * d + 2 * d - Math.sign(d) * 2] }; },
  (r) => { const a = r.int(1, 20), d0 = r.int(1, 6), c = r.int(1, 4); const s = [a]; let d = d0; for (let i = 0; i < 4; i++) { s.push(s[i] + d); d += c; }
    const k = s[4] + d; return { s, k, e: `Deret bertingkat: selisihnya ${[0, 1, 2, 3].map((i) => d0 + i * c).join(", ")} (naik ${c}). Selisih berikutnya ${d}, jadi ${n(s[4])} + ${d} = ${n(k)}.`, sal: [k - c, k + c, s[4] + d0, k + 1] }; },
  (r) => { const a = r.int(1, 6), q = r.pick([2, 3, 4]); const s = [0, 1, 2, 3, 4].map((i) => a * q ** i); const k = s[4] * q; if (k > 20000) return null;
    return { s, k, e: `Deret geometri: setiap suku dikali ${q}. Jadi ${n(s[4])} × ${q} = ${n(k)}.`, sal: [s[4] + (s[4] - s[3]), k + q, k - a, s[4] * (q + 1)] }; },
  (r) => { const a = r.int(1, 20), b = r.int(10, 40), d1 = r.int(2, 6), d2 = r.int(2, 9) * (r.chance(0.3) ? -1 : 1);
    const s = []; for (let i = 0; i < 6; i++) s.push(i % 2 === 0 ? a + (i / 2) * d1 : b + ((i - 1) / 2) * d2); if (s.some((x) => x <= 0)) return null;
    const k = a + 3 * d1; return { s, k, e: `Deret selang-seling. Suku ganjil: ${daftar([a, a + d1, a + 2 * d1])} (naik ${d1}). Suku genap: ${daftar([b, b + d2, b + 2 * d2])}. Suku ketujuh ikut deret ganjil: ${n(k)}.`, sal: [b + 3 * d2, k + d1, k - 1, s[5] + d1] }; },
  (r) => { const a = r.int(1, 5), b = r.int(a, a + 6); const s = [a, b]; while (s.length < 6) s.push(s.at(-1) + s.at(-2)); const k = s[5] + s[4];
    return { s, k, e: `Setiap suku adalah jumlah dua suku sebelumnya (pola Fibonacci): ${n(s[4])} + ${n(s[5])} = ${n(k)}.`, sal: [k + 1, s[5] * 2, k - s[3], k + s[3]] }; },
  (r) => { const m = r.int(1, 6), c = r.int(-3, 6); const s = [0, 1, 2, 3, 4].map((i) => (m + i) ** 2 + c); const k = (m + 5) ** 2 + c; if (s[0] <= 0) return null;
    return { s, k, e: `Polanya bilangan kuadrat ${c === 0 ? "" : c > 0 ? `ditambah ${c}` : `dikurangi ${-c}`}: ${(m)}², ${m + 1}², … sehingga berikutnya ${m + 5}²${c === 0 ? "" : c > 0 ? ` + ${c}` : ` − ${-c}`} = ${n(k)}.`, sal: [k + 2, k - (2 * (m + 5) - 1), (m + 6) ** 2 + c, k - 1] }; },
  (r) => { const a = r.int(2, 9), p = r.int(1, 5), q = r.pick([2, 3]); const s = [a]; for (let i = 1; i < 6; i++) s.push(i % 2 ? s[i - 1] + p : s[i - 1] * q); const k = s[5] + p;
    if (k > 5000) return null; return { s, k, e: `Polanya bergantian: +${p}, ×${q}, +${p}, ×${q}, … Langkah berikutnya +${p}: ${n(s[5])} + ${p} = ${n(k)}.`, sal: [s[5] * q, k + p, k - 1, s[5] + q] }; },
];
export function deret(rng) {
  for (let i = 0; i < 200; i++) {
    const d = rng.pick(POLA_DERET)(rng);
    if (!d) continue;
    const peng = unikkan(d.k, d.sal.filter((x) => Number.isInteger(x) && x > 0), 4, (r) => d.k + r.pick([-3, -2, 2, 3, 4, 5, -5]), rng);
    if (peng.length < 4) continue;
    return { tipe: "Deret angka", q: `<p>Suku berikutnya dari deret <b class="deret">${daftar(d.s)}, …</b> adalah …</p>`, o: [n(d.k)].concat(peng.map(n)), e: d.e };
  }
  throw new Error("deret gagal");
}

// ---------- hitung cepat ----------
const POLA_HITUNG = [
  (r) => { const p = r.pick([10, 15, 20, 25, 30, 40, 75]), b = r.int(2, 40) * 20, c = r.int(2, 9), d = r.int(2, 30); const x = (p * b) / 100; if (!Number.isInteger(x)) return null; const k = x + c * d;
    return { q: `${p}% × ${n(b)} + ${c} × ${d} = …`, k, e: `${p}% × ${n(b)} = ${n(x)}; ${c} × ${d} = ${c * d}; jumlahnya ${n(k)}.`, sal: [x + c + d, x * c + d, k + 10, k - c] }; },
  (r) => { const [a, b] = r.pick([[3, 4], [2, 5], [5, 8], [3, 8], [2, 3], [4, 5]]), m = r.int(2, 12) * b, c = r.pick([0.25, 0.5, 0.75]), d = r.int(2, 20) * 4; const k = (a * m) / b + c * d;
    return { q: `${a}/${b} × ${n(m)} + ${String(c).replace(".", ",")} × ${d} = …`, k, e: `${a}/${b} × ${n(m)} = ${n((a * m) / b)}; ${String(c).replace(".", ",")} × ${d} = ${n(c * d)}; jumlahnya ${n(k)}.`, sal: [(a * m) / b + d, k + c * d, (m / b) + c * d, k - 1] }; },
  (r) => { const x = r.int(4, 25), y = r.int(2, 9), z = r.int(2, 12); const k = x * x - y * z;
    if (k <= 0) return null; return { q: `√${x * x} × ${x} − ${y} × ${z} = …`, k, e: `√${x * x} = ${x}, jadi ${x} × ${x} = ${x * x}; ${y} × ${z} = ${y * z}; selisihnya ${n(k)}.`, sal: [x - y * z + x * x - x, x * x + y * z, k + y, k - z] }; },
  (r) => { const a = r.int(11, 99), b = r.int(11, 99); const k = a * b; return { q: `${a} × ${b} = …`, k, e: `${a} × ${b} = ${a} × ${b - (b % 10)} + ${a} × ${b % 10} = ${n(a * (b - (b % 10)))} + ${n(a * (b % 10))} = ${n(k)}.`, sal: [k + 10, k - 10, k + a, k - b] }; },
  (r) => { const p = r.pick([12.5, 25, 37.5, 62.5, 87.5]), b = r.int(2, 30) * 8; const k = (p * b) / 100;
    return { q: `${String(p).replace(".", ",")}% dari ${n(b)} adalah …`, k, e: `${String(p).replace(".", ",")}% = ${{ 12.5: "1/8", 25: "1/4", 37.5: "3/8", 62.5: "5/8", 87.5: "7/8" }[p]}, jadi hasilnya ${n(k)}.`, sal: [k + b / 8, k - b / 8, b * p / 10, k + 1] }; },
];
export function hitungCepat(rng) {
  for (let i = 0; i < 200; i++) {
    const h = rng.pick(POLA_HITUNG)(rng);
    if (!h || !Number.isInteger(h.k)) continue;
    const peng = unikkan(h.k, h.sal.filter((x) => Number.isInteger(x) && x > 0), 4, (r) => h.k + r.pick([-12, -6, 6, 12, 20]), rng);
    if (peng.length < 4) continue;
    return { tipe: "Hitung cepat", q: `<p><b>${h.q}</b></p>`, o: [n(h.k)].concat(peng.map(n)), e: h.e };
  }
  throw new Error("hitung cepat gagal");
}

// ---------- perbandingan kuantitatif ----------
const PK = ["X > Y", "X < Y", "X = Y", "Hubungan X dan Y tidak dapat ditentukan"];
const POLA_PK = [
  (r) => { const a = r.int(2, 9) * 5, b = r.int(2, 30) * 10; return { x: `${a}% dari ${b}`, y: `${b}% dari ${a}`, k: 2, e: `${a}% × ${b} dan ${b}% × ${a} sama-sama ${n((a * b) / 100)}, jadi X = Y.` }; },
  (r) => { const v = r.int(2, 12); return { x: `x, jika x² = ${v * v}`, y: `${v}`, k: 3, e: `x² = ${v * v} berarti x = ${v} atau x = −${v}. X bisa sama dengan atau lebih kecil dari Y, jadi hubungannya tidak dapat ditentukan.` }; },
  (r) => { const h = r.int(2, 20) * 10000; return { x: `harga Rp${n(h)} setelah diskon 20% lalu 10%`, y: `harga Rp${n(h)} setelah diskon 30%`, k: 0, e: `X = ${n(h)} × 0,8 × 0,9 = ${n(h * 0.72)}; Y = ${n(h)} × 0,7 = ${n(h * 0.7)}. Diskon bertingkat lebih kecil dari jumlahnya, jadi X > Y.` }; },
  (r) => { const [p, q, s, t] = r.pick([[3, 4, 5, 7], [2, 3, 5, 8], [4, 7, 5, 9], [5, 6, 6, 7], [7, 9, 4, 5], [3, 5, 4, 7]]); const kx = p / q, ky = s / t;
    return { x: `${p}/${q}`, y: `${s}/${t}`, k: kx > ky ? 0 : kx < ky ? 1 : 2, e: `Kali silang: ${p} × ${t} = ${p * t} dan ${s} × ${q} = ${s * q}. ${p * t > s * q ? "X > Y" : p * t < s * q ? "X < Y" : "X = Y"}.` }; },
  (r) => { const a = r.int(3, 12), b = r.int(2, 9); return { x: `(${a} + ${b})²`, y: `${a}² + ${b}²`, k: 0, e: `(${a} + ${b})² = ${(a + b) ** 2}, sedangkan ${a}² + ${b}² = ${a * a + b * b}. Selisihnya 2 × ${a} × ${b} = ${2 * a * b}, jadi X > Y.` }; },
  (r) => { const v = r.int(20, 90), w = r.int(2, 5); return { x: `kecepatan rata-rata menempuh ${v * w} km dalam ${w} jam`, y: `${v} km/jam`, k: 2, e: `${v * w} km ÷ ${w} jam = ${v} km/jam, jadi X = Y.` }; },
];
export function perbandingan(rng) {
  const p = rng.pick(POLA_PK)(rng);
  return { tipe: "Perbandingan kuantitatif", tetap: true, q: `<p>Bandingkan nilai X dan Y.</p><p><b>X</b> = ${p.x}<br><b>Y</b> = ${p.y}</p>`, o: [PK[p.k]].concat(PK.filter((_, i) => i !== p.k)), urut: PK, e: p.e };
}

// versi = versi state simulasi. Simulasi v2 (22 Des 2026) memakai 60 analogi pertama dan soal cerita lama,
// supaya simulasi lama yang dibuka ulang tetap menampilkan soal yang sama.
export function analogi(rng, versi = 3) {
  const a = rng.pick(versi < 3 ? ANALOGI.slice(0, 60) : ANALOGI);
  return { tipe: "Analogi", q: `<p><b>${a.q}</b></p>`, o: a.o.slice(), e: a.e, id: a.q };
}
export function silo(rng) { const s = silogisme(rng); return { tipe: "Silogisme", q: s.q, o: s.o, e: s.e }; }
export function cerita(rng, versi = 3) {
  if (versi >= 3 && rng.chance(0.5)) return ceritaBaru(rng);
  const s = aritmatika(rng); return { tipe: "Soal cerita", q: s.q, o: s.o, e: s.e };
}

export const TIPE_TIU = { silogisme: silo, analogi, analitis, deret, huruf: deretHuruf, hitung: hitungCepat, perbandingan, cerita, figural: (rng) => figural(rng) };
export const NAMA_TIPE = { silogisme: "Silogisme", analogi: "Analogi", analitis: "Penalaran analitis", deret: "Deret angka", huruf: "Deret huruf", hitung: "Hitung cepat", perbandingan: "Perbandingan kuantitatif", cerita: "Soal cerita", figural: "Figural" };
// Komposisi 35 soal TIU simulasi (BKN tidak merilis komposisi resmi): verbal 12, numerik 15, figural 8.
export const KOMPOSISI_SIM = [["silogisme", 5], ["analogi", 4], ["analitis", 3], ["deret", 4], ["huruf", 2], ["hitung", 4], ["perbandingan", 2], ["cerita", 3], ["figural", 8]];
// Komposisi simulasi v2 (22 Des 2026), dipakai untuk membuka ulang simulasi lama.
export const KOMPOSISI_V2 = [["silogisme", 6], ["analogi", 6], ["deret", 6], ["hitung", 4], ["perbandingan", 2], ["cerita", 3], ["figural", 8]];

// Susun satu soal siap tampil: {q, o, k, e, tipe}
export function soalTIU(rng, tipe, versi = 3) {
  for (let i = 0; i < 20; i++) {
    const s = TIPE_TIU[tipe](rng, versi);
    if (s.sudah) return { tipe: s.tipe, q: s.q, o: s.o, k: s.k, e: s.e };
    if (s.tetap) return { tipe: s.tipe, q: s.q, o: s.urut, k: s.urut.indexOf(s.o[0]), e: s.e };
    const { o, k } = susunOpsi(rng, s.o);
    return { tipe: s.tipe, q: s.q, o, k, e: s.e, id: s.id };
  }
}
export function paketTIU(seed, komposisi, versi = 3) {
  const rng = buatRng(seed), out = [], pakai = new Set();
  for (const [tipe, jml] of komposisi) {
    let jaga = 0;
    for (let i = 0; i < jml && jaga < 200; jaga++) {
      const s = soalTIU(rng.sub(tipe + ":" + jaga), tipe, versi);
      const kunci = s.id || s.q;
      if (pakai.has(kunci)) continue;
      pakai.add(kunci); out.push(s); i++;
    }
  }
  return out;
}
