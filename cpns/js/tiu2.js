// Generator TIU tambahan (gelombang 3): penalaran analitis (urutan, posisi duduk, jadwal),
// deret huruf, dan soal cerita peluang, himpunan, statistika, bangun datar.
import { unikkan, ribuan } from "../../assets/js/gen/rng.js";

const n = (x) => ribuan(x);
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");

// ================= penalaran analitis =================
const NAMA = ["Ani", "Bayu", "Citra", "Dedi", "Eka", "Fajar", "Gita", "Hadi", "Intan", "Joko", "Kirana", "Lukman", "Maya", "Nanda", "Oki", "Putri", "Raka", "Sari", "Tono", "Wulan"];
const KEGIATAN = ["rapat koordinasi", "pelatihan", "kunjungan lapangan", "evaluasi kinerja", "sosialisasi", "apel pagi", "audit internal", "lokakarya"];
const URUTAN = ["pertama", "kedua", "ketiga", "keempat", "kelima"];
const KURSI = ["paling kiri", "kedua dari kiri", "di tengah", "kedua dari kanan", "paling kanan"];
const HARI = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat"];
const kapital = (s) => s.charAt(0).toUpperCase() + s.slice(1);

const TEMA = [
  {
    isi: (r) => r.sample(NAMA, 5),
    buka: (x) => `<p>Lima orang, yaitu ${x.slice(0, 4).join(", ")}, dan ${x[4]}, mengantre di sebuah loket. Diketahui:</p>`,
    sebelum: (a, b) => `${a} berada di depan ${b}, tetapi tidak harus tepat di depannya.`,
    tepat: (a, b) => `${a} berdiri tepat di depan ${b}.`,
    di: (a, k) => `${a} berada di urutan ${URUTAN[k]}.`,
    bukan: (a, k) => `${a} tidak berada di urutan ${URUTAN[k]}.`,
    dekat: (a, b) => `${a} dan ${b} berdiri berdekatan.`,
    jauh: (a, b) => `${a} dan ${b} tidak berdiri berdekatan.`,
    siapa: (k) => `Siapa yang berada di urutan ${URUTAN[k]}?`,
    posisi: (a) => `${a} berada di urutan ke berapa?`,
    label: (k) => kapital(URUTAN[k]),
    pasti: "Pernyataan yang pasti benar adalah …",
    susun: (x, perm) => perm.map((it, k) => `${k + 1}. ${x[it]}`).join(" · "),
    kata: "Urutan dari depan",
  },
  {
    isi: (r) => r.sample(NAMA, 5),
    buka: (x) => `<p>${x.slice(0, 4).join(", ")}, dan ${x[4]} duduk berjajar menghadap ke depan pada lima kursi. Diketahui:</p>`,
    sebelum: (a, b) => `${a} duduk di sebelah kiri ${b}, tetapi tidak harus bersebelahan.`,
    tepat: (a, b) => `${a} duduk tepat di sebelah kiri ${b}.`,
    di: (a, k) => `${a} duduk ${KURSI[k]}.`,
    bukan: (a, k) => `${a} tidak duduk ${KURSI[k]}.`,
    dekat: (a, b) => `${a} duduk bersebelahan dengan ${b}.`,
    jauh: (a, b) => `${a} tidak duduk bersebelahan dengan ${b}.`,
    siapa: (k) => `Siapa yang duduk ${KURSI[k]}?`,
    posisi: (a) => `${a} duduk di kursi mana?`,
    label: (k) => kapital(KURSI[k]),
    pasti: "Pernyataan yang pasti benar adalah …",
    susun: (x, perm) => perm.map((it) => x[it]).join(" – "),
    kata: "Dari kiri ke kanan",
  },
  {
    isi: (r) => r.sample(KEGIATAN, 5),
    buka: (x) => `<p>Sebuah kantor menjadwalkan lima kegiatan dari Senin sampai Jumat, satu kegiatan per hari: ${x.slice(0, 4).join(", ")}, dan ${x[4]}. Diketahui:</p>`,
    sebelum: (a, b) => `${kapital(a)} dilaksanakan sebelum ${b}, tetapi tidak harus sehari sebelumnya.`,
    tepat: (a, b) => `${kapital(a)} dilaksanakan sehari sebelum ${b}.`,
    di: (a, k) => `${kapital(a)} dilaksanakan hari ${HARI[k]}.`,
    bukan: (a, k) => `${kapital(a)} tidak dilaksanakan hari ${HARI[k]}.`,
    dekat: (a, b) => `${kapital(a)} dan ${b} dilaksanakan pada hari yang berurutan.`,
    jauh: (a, b) => `${kapital(a)} dan ${b} tidak dilaksanakan pada hari yang berurutan.`,
    siapa: (k) => `Kegiatan apa yang dilaksanakan hari ${HARI[k]}?`,
    posisi: (a) => `Pada hari apa ${a} dilaksanakan?`,
    label: (k) => HARI[k],
    pasti: "Pernyataan yang pasti benar adalah …",
    susun: (x, perm) => perm.map((it, k) => `${HARI[k]}: ${x[it]}`).join(" · "),
    kata: "Jadwalnya",
    benda: true,
  },
];

const PERM = (() => { const out = []; const f = (a, s) => { if (!s.length) return out.push(a); s.forEach((x, i) => f(a.concat(x), s.slice(0, i).concat(s.slice(i + 1)))); }; f([], [0, 1, 2, 3, 4]); return out; })();
const POS = PERM.map((p) => { const q = []; p.forEach((it, k) => { q[it] = k; }); return q; });
const cocok = (c, q) => {
  const pa = q[c.a], pb = c.b == null ? null : q[c.b];
  switch (c.t) {
    case "sebelum": return pa < pb;
    case "tepat": return pb === pa + 1;
    case "dekat": return Math.abs(pa - pb) === 1;
    case "jauh": return Math.abs(pa - pb) > 1;
    case "di": return pa === c.k;
    case "bukan": return pa !== c.k;
  }
  return false;
};
const solusi = (cs) => POS.filter((q) => cs.every((c) => cocok(c, q)));
const BOBOT = { tepat: 0.9, sebelum: 0.8, jauh: 0.6, dekat: 0.6, bukan: 0.35, di: 0.25 };

export function analitis(rng) {
  for (let coba = 0; coba < 300; coba++) {
    const tm = rng.pick(TEMA), x = tm.isi(rng), perm = rng.shuffle([0, 1, 2, 3, 4]);
    const q = []; perm.forEach((it, k) => { q[it] = k; });
    const calon = [];
    for (let a = 0; a < 5; a++) for (let b = 0; b < 5; b++) {
      if (a === b) continue;
      if (q[a] < q[b]) calon.push({ t: "sebelum", a, b });
      if (q[b] === q[a] + 1) calon.push({ t: "tepat", a, b });
      if (a < b && Math.abs(q[a] - q[b]) === 1) calon.push({ t: "dekat", a, b });
      if (a < b && Math.abs(q[a] - q[b]) > 1) calon.push({ t: "jauh", a, b });
    }
    for (let a = 0; a < 5; a++) for (let k = 0; k < 5; k++) calon.push(q[a] === k ? { t: "di", a, k } : { t: "bukan", a, k });
    const urut = calon.map((c) => ({ c, w: rng() * BOBOT[c.t] })).sort((u, v) => v.w - u.w).map((u) => u.c);
    let cs = [], sisa = POS.length;
    for (const c of urut) {
      if (c.t === "di" && cs.some((d) => d.t === "di")) continue;
      const s = solusi(cs.concat(c)).length;
      if (s < sisa) { cs.push(c); sisa = s; }
      if (sisa === 1) break;
    }
    if (sisa !== 1) continue;
    for (let i = cs.length - 1; i >= 0; i--) { const tanpa = cs.slice(0, i).concat(cs.slice(i + 1)); if (solusi(tanpa).length === 1) cs = tanpa; }
    if (cs.length < 3 || cs.length > 6) continue;
    const diberi = new Set(cs.filter((c) => c.t === "di").map((c) => c.a));
    const bebas = [0, 1, 2, 3, 4].filter((a) => !diberi.has(a));
    const jenis = rng.pick(["siapa", "posisi", "pasti"]);
    let tanya, o;
    if (jenis === "siapa") {
      const a = rng.pick(bebas), k = q[a];
      tanya = tm.siapa(k); o = [x[a]].concat(x.filter((_, i) => i !== a));
    } else if (jenis === "posisi") {
      const a = rng.pick(bebas), k = q[a];
      tanya = tm.posisi(tm.benda ? x[a] : x[a]); o = [tm.label(k)].concat([0, 1, 2, 3, 4].filter((i) => i !== k).map(tm.label));
    } else {
      // satu pernyataan benar yang tidak tertulis di petunjuk, empat salah
      const ada = new Set(cs.map((c) => JSON.stringify(c)));
      const benar = [];
      for (let a = 0; a < 5; a++) for (let b = 0; b < 5; b++) if (a !== b && q[b] === q[a] + 1 && !ada.has(JSON.stringify({ t: "tepat", a, b }))) benar.push(tm.tepat(x[a], x[b]));
      bebas.forEach((a) => benar.push(tm.di(x[a], q[a])));
      const salah = [];
      for (let a = 0; a < 5; a++) for (let b = 0; b < 5; b++) if (a !== b && q[b] !== q[a] + 1) salah.push(tm.tepat(x[a], x[b]));
      for (let a = 0; a < 5; a++) for (let k = 0; k < 5; k++) if (q[a] !== k) salah.push(tm.di(x[a], k));
      if (!benar.length) continue;
      tanya = tm.pasti; o = [rng.pick(benar)].concat(rng.sample(salah, 4));
    }
    const petunjuk = `<ol class="petunjuk">${rng.shuffle(cs).map((c) => `<li>${esc(c.b == null ? tm[c.t](x[c.a], c.k) : tm[c.t](x[c.a], x[c.b]))}</li>`).join("")}</ol>`;
    return {
      tipe: "Penalaran analitis", q: tm.buka(x) + petunjuk + `<p><b>${tanya}</b></p>`, o, id: "an:" + perm.join("") + x.join("|") + jenis,
      e: `Hanya satu susunan yang memenuhi semua petunjuk. ${tm.kata}: ${tm.susun(x, perm)}. Mulailah dari petunjuk yang paling mengikat (posisi pasti atau "tepat"), lalu uji sisa kemungkinan dengan petunjuk "tidak".`,
    };
  }
  throw new Error("analitis gagal");
}

// ================= deret huruf =================
const AB = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const H = (i) => AB[i - 1];
const sebut = (arr) => arr.map((i) => `${H(i)}(${i})`).join(", ");
const POLA_HURUF = [
  (r) => { const d = r.pick([2, 3, 4, 5]) * (r.chance(0.3) ? -1 : 1), a = d > 0 ? r.int(1, 26 - 5 * d) : r.int(1 - 5 * d, 26); const s = [0, 1, 2, 3, 4].map((i) => a + i * d), k = a + 5 * d;
    if (k < 1 || k > 26) return null; return { s: s.map(H), k: H(k), sal: [H(k + 1), H(k - 1), H(k + d), H(k - d + (d > 0 ? 1 : -1))], e: `Ubah huruf menjadi nomor urut: ${sebut(s)}. Setiap langkah ${d > 0 ? "maju" : "mundur"} ${Math.abs(d)}, jadi berikutnya ${H(k)}(${k}).` }; },
  (r) => { const a = r.int(1, 5), d0 = r.int(1, 2); const s = [a]; let d = d0; for (let i = 0; i < 4; i++) { s.push(s[i] + d); d++; } const k = s[4] + d;
    if (k > 26) return null; return { s: s.map(H), k: H(k), sal: [H(k - 1), H(k + 1), H(s[4] + d - 2), H(k + 2)], e: `Nomor urutnya ${sebut(s)}. Lompatannya ${d0}, ${d0 + 1}, ${d0 + 2}, ${d0 + 3}, jadi berikutnya ${H(s[4])} + ${d} = ${H(k)}(${k}).` }; },
  (r) => { const a = r.int(1, 6), d1 = r.int(2, 3), b = r.int(18, 26), d2 = r.int(1, 3); const s = []; for (let i = 0; i < 6; i++) s.push(i % 2 === 0 ? a + (i / 2) * d1 : b - ((i - 1) / 2) * d2); const k = a + 3 * d1;
    if (k > 26 || s.some((v) => v < 1 || v > 26)) return null; return { s: s.map(H), k: H(k), sal: [H(b - 3 * d2), H(k + 1), H(k - 1), H(k + d1)], e: `Ada dua deret yang berselang-seling. Suku ganjil ${sebut([a, a + d1, a + 2 * d1])} maju ${d1}; suku genap ${sebut([b, b - d2, b - 2 * d2])} mundur ${d2}. Suku ketujuh ikut deret ganjil: ${H(k)}(${k}).` }; },
  (r) => { const a = r.int(1, 6), d = r.int(1, 2); const pas = (i) => H(a + i * d) + H(27 - (a + i * d)); const s = [0, 1, 2, 3].map(pas), k = pas(4); const ki = a + 4 * d;
    if (ki >= 14) return null; return { s, k, sal: [H(ki) + H(26 - ki), H(ki + 1) + H(27 - ki), H(ki) + H(28 - ki), H(ki - 1) + H(27 - ki)], e: `Setiap pasangan berisi huruf dari depan dan pasangannya dari belakang abjad (nomor urut keduanya berjumlah 27). Huruf depan maju ${d}: ${H(ki)}(${ki}), pasangannya ${H(27 - ki)}(${27 - ki}).` }; },
  (r) => { const a = r.int(1, 8), g = r.int(2, 4), d = r.int(1, 3); const pas = (i) => H(a + i * d) + H(a + i * d + g); const s = [0, 1, 2, 3].map(pas), k = pas(4), ki = a + 4 * d;
    if (ki + g > 26) return null; return { s, k, sal: [H(ki) + H(ki + g + 1), H(ki + 1) + H(ki + g), H(ki - d) + H(ki + g), H(ki) + H(ki + g - 1)], e: `Huruf kedua selalu ${g} langkah setelah huruf pertama, dan huruf pertama maju ${d} tiap pasangan. Pasangan berikutnya ${H(ki)}(${ki}) dan ${H(ki + g)}(${ki + g}).` }; },
];
export function deretHuruf(rng) {
  for (let i = 0; i < 300; i++) {
    const d = rng.pick(POLA_HURUF)(rng);
    if (!d) continue;
    const sah = (v) => typeof v === "string" && /^[A-Z]{1,2}$/.test(v) && v.length === d.k.length;
    const cad = (r) => { const i0 = AB.indexOf(d.k[0]) + r.pick([-3, -2, 2, 3]); return i0 < 0 || i0 > 25 ? null : AB[i0] + d.k.slice(1); };
    const peng = unikkan(d.k, d.sal.filter(sah), 4, (r) => cad(r), rng).filter(sah);
    if (peng.length < 4) continue;
    return { tipe: "Deret huruf", q: `<p>Huruf berikutnya dari deret <b class="deret">${d.s.join(", ")}, …</b> adalah …</p>`, o: [d.k].concat(peng.slice(0, 4)), e: d.e, id: "hf:" + d.s.join("") };
  }
  throw new Error("deret huruf gagal");
}

// ================= soal cerita: peluang, himpunan, statistika, bangun datar =================
const fpb = (a, b) => (b ? fpb(b, a % b) : a);
const pecahan = (p, q) => { const g = fpb(p, q); return `${p / g}/${q / g}`; };
const POLA_CERITA = [
  (r) => { const m = r.int(2, 8), b = r.int(2, 8), h = r.int(2, 8), t = m + b + h, bukan = r.chance(0.5);
    const p = bukan ? b + h : b;
    return { q: `Sebuah kotak berisi ${m} bola merah, ${b} bola biru, dan ${h} bola hijau. Satu bola diambil secara acak. Peluang terambil bola ${bukan ? "yang bukan merah" : "biru"} adalah …`, k: pecahan(p, t),
      sal: [pecahan(bukan ? m : b + h, t), pecahan(p, t + 1), pecahan(Math.max(1, p - 1), t), pecahan(bukan ? b : m, t), pecahan(p + 1, t)], e: `Jumlah bola ${m} + ${b} + ${h} = ${t}. Bola ${bukan ? "bukan merah" : "biru"} ada ${p}, jadi peluangnya ${p}/${t}${pecahan(p, t) !== `${p}/${t}` ? ` = ${pecahan(p, t)}` : ""}.` }; },
  (r) => { const s = r.int(3, 11), c = 6 - Math.abs(s - 7);
    return { q: `Dua dadu dilempar bersamaan satu kali. Peluang muncul mata dadu berjumlah ${s} adalah …`, k: pecahan(c, 36),
      sal: [pecahan(c + 1, 36), pecahan(Math.max(1, c - 1), 36), pecahan(c, 12), `${c}/6`, pecahan(s, 36)], e: `Ruang sampel dua dadu ada 6 × 6 = 36. Pasangan berjumlah ${s} ada ${c}: ${[1, 2, 3, 4, 5, 6].filter((x) => s - x >= 1 && s - x <= 6).map((x) => `(${x},${s - x})`).join(", ")}. Peluangnya ${c}/36${pecahan(c, 36) !== `${c}/36` ? ` = ${pecahan(c, 36)}` : ""}.` }; },
  (r) => { const N = r.int(30, 60), a = r.int(12, Math.floor(N * 0.7)), b = r.int(10, Math.floor(N * 0.6)), c = r.int(3, Math.min(a, b) - 2), k = N - (a + b - c);
    if (k <= 0) return null; const [x, y] = r.pick([["voli", "futsal"], ["matematika", "bahasa Inggris"], ["membaca", "menulis"], ["teh", "kopi"]]);
    return { q: `Dari ${N} peserta, ${a} orang menyukai ${x}, ${b} orang menyukai ${y}, dan ${c} orang menyukai keduanya. Banyak peserta yang tidak menyukai keduanya adalah …`, k: n(k),
      sal: [n(N - a - b > 0 ? N - a - b : k + c), n(k + c), n(Math.max(1, k - c)), n(k + 1), n(N - c - a)], e: `Yang menyukai paling sedikit satu: ${a} + ${b} − ${c} = ${a + b - c}. Yang tidak menyukai keduanya: ${N} − ${a + b - c} = ${k}.` }; },
  (r) => { const a = r.int(10, 30), c = r.int(3, a - 4), b = r.int(8, 25);
    return { q: `Dalam sebuah kelas, ${a} siswa ikut lomba cerdas cermat dan ${b} siswa ikut lomba pidato. Sebanyak ${c} siswa ikut kedua lomba. Banyak siswa yang hanya ikut lomba cerdas cermat adalah …`, k: n(a - c),
      sal: [n(a), n(a + b - c), n(b - c > 0 ? b - c : a - c + 2), n(a - c + 1), n(a + c)], e: `Yang ikut cerdas cermat ${a} orang, ${c} di antaranya juga ikut pidato. Jadi yang hanya ikut cerdas cermat ${a} − ${c} = ${a - c}.` }; },
  (r) => { const m = r.int(10, 30), x = r.int(60, 80), d = r.pick([1, 2]) * (r.chance(0.7) ? 1 : -1), y = x + d, k = (m + 1) * y - m * x;
    if (k > 100 || k < 30) return null;
    return { q: `Rata-rata nilai ${m} peserta adalah ${x}. Setelah nilai satu peserta susulan ditambahkan, rata-ratanya menjadi ${y}. Nilai peserta susulan itu adalah …`, k: n(k),
      sal: [n(y), n(k + d), n(k - m), n((m + 1) * y - m * x + (d > 0 ? 1 : -1) * (m > 20 ? 2 : 1)), n(x + m * d)], e: `Jumlah awal ${m} × ${x} = ${n(m * x)}. Jumlah baru ${m + 1} × ${y} = ${n((m + 1) * y)}. Selisihnya nilai peserta susulan: ${n((m + 1) * y)} − ${n(m * x)} = ${k}.` }; },
  (r) => { const len = r.pick([7, 9]), data = Array.from({ length: len }, () => r.int(5, 20)), urut = data.slice().sort((a, b) => a - b), k = urut[(len - 1) / 2];
    const rata = data.reduce((s, v) => s + v, 0) / len;
    return { q: `Median dari data ${data.join(", ")} adalah …`, k: n(k),
      sal: [n(data[(len - 1) / 2]), n(Math.round(rata)), n(urut[(len - 1) / 2 + 1]), n(urut[(len - 1) / 2 - 1]), n(k + 1)], e: `Urutkan dulu: ${urut.join(", ")}. Ada ${len} data, jadi median adalah data ke-${(len + 1) / 2}, yaitu ${k}.` }; },
  (r) => { const nn = 5, rt = r.int(8, 20), xs = Array.from({ length: 4 }, () => r.int(rt - 6, rt + 6)), k = nn * rt - xs.reduce((s, v) => s + v, 0);
    if (k < 1 || k > 40) return null;
    return { q: `Rata-rata lima bilangan adalah ${rt}. Empat di antaranya ${xs.join(", ")}. Bilangan kelima adalah …`, k: n(k),
      sal: [n(rt), n(k + 1), n(k - 1), n(k + 5), n(Math.abs(4 * rt - xs.reduce((s, v) => s + v, 0)))], e: `Jumlah kelima bilangan 5 × ${rt} = ${nn * rt}. Jumlah empat bilangan ${xs.reduce((s, v) => s + v, 0)}. Bilangan kelima ${nn * rt} − ${xs.reduce((s, v) => s + v, 0)} = ${k}.` }; },
  (r) => { const p = r.int(8, 30), l = r.int(4, p - 2), K = 2 * (p + l), L = p * l;
    return { q: `Sebuah persegi panjang memiliki keliling ${K} cm dan panjang ${p} cm. Luasnya adalah …`, k: `${n(L)} cm²`,
      sal: [`${n(p * (K - p))} cm²`, `${n(p * (K / 2))} cm²`, `${n(L + p)} cm²`, `${n((p + l) * l)} cm²`, `${n(L - l)} cm²`], e: `Keliling 2 × (p + l) = ${K}, jadi p + l = ${K / 2} dan lebarnya ${K / 2} − ${p} = ${l} cm. Luas ${p} × ${l} = ${L} cm².` }; },
  (r) => { const jr = r.pick([7, 14, 21, 28]), luas = r.chance(0.5), k = luas ? (22 * jr * jr) / 7 : (2 * 22 * jr) / 7;
    return { q: `Sebuah taman berbentuk lingkaran dengan jari-jari ${jr} m. ${luas ? "Luas" : "Keliling"} taman itu adalah … (π = 22/7)`, k: `${n(k)} ${luas ? "m²" : "m"}`,
      sal: luas ? [`${n((2 * 22 * jr) / 7)} m²`, `${n((22 * jr * jr * 4) / 7)} m²`, `${n(k / 2)} m²`, `${n(k + 22)} m²`] : [`${n((22 * jr * jr) / 7)} m`, `${n(k / 2)} m`, `${n(k * 2)} m`, `${n(k + 22)} m`],
      e: luas ? `Luas lingkaran = π × r² = 22/7 × ${jr} × ${jr} = ${n(k)} m².` : `Keliling lingkaran = 2 × π × r = 2 × 22/7 × ${jr} = ${n(k)} m.` }; },
  (r) => { const [a, b, c] = r.pick([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15]]), m = r.int(1, 3), K = (a + b + c) * m;
    return { q: `Sebuah segitiga siku-siku memiliki sisi tegak ${a * m} cm dan ${b * m} cm. Keliling segitiga itu adalah …`, k: `${n(K)} cm`,
      sal: [`${n((a + b) * m)} cm`, `${n((a * b * m * m) / 2)} cm`, `${n(K + m)} cm`, `${n((a + b + c + 1) * m)} cm`, `${n(K - 2)} cm`], e: `Sisi miring = √(${a * m}² + ${b * m}²) = √${(a * m) ** 2 + (b * m) ** 2} = ${c * m} cm. Keliling ${a * m} + ${b * m} + ${c * m} = ${K} cm.` }; },
  (r) => { const a = r.int(4, 14) * 2, b = a + r.int(2, 8) * 2, t = r.int(3, 12), L = ((a + b) / 2) * t;
    return { q: `Sebuah trapesium memiliki sisi sejajar ${a} cm dan ${b} cm, dengan tinggi ${t} cm. Luasnya adalah …`, k: `${n(L)} cm²`,
      sal: [`${n((a + b) * t)} cm²`, `${n(a * t)} cm²`, `${n(b * t)} cm²`, `${n(L + t)} cm²`, `${n(L - a)} cm²`], e: `Luas trapesium = (jumlah sisi sejajar) ÷ 2 × tinggi = (${a} + ${b}) ÷ 2 × ${t} = ${n(L)} cm².` }; },
];
export function ceritaBaru(rng) {
  for (let i = 0; i < 300; i++) {
    const c = rng.pick(POLA_CERITA)(rng);
    if (!c) continue;
    const peng = [...new Set(c.sal.filter((v) => v && v !== c.k && !/NaN|−|-\d|^0\b|^0 |\/0$/.test(v)))].slice(0, 4);
    if (peng.length < 4) continue;
    return { tipe: "Soal cerita", q: `<p>${c.q}</p>`, o: [c.k].concat(peng), e: c.e, id: "cr:" + c.q };
  }
  throw new Error("cerita baru gagal");
}
