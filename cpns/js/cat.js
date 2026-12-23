// Mesin drill dan simulasi SKD CPNS (gaya CAT BKN) untuk Whetio. Progres disimpan di perangkat (localStorage).
import { kepalaSitus } from "../../assets/js/kuis.js";
import { pelatuk } from "../../assets/js/merek.js";
import { kaki } from "../../assets/js/beranda.js";
import { bukaLapor } from "../../assets/js/laporan.js";
import { akun, sinkronCpns } from "../../assets/js/sinkron.js";
import { pasangTamu } from "../../assets/js/tamu.js";
import { buatRng, esc } from "../../assets/js/gen/rng.js";
import { TWK } from "../bank/twk.js";
import { TKP, PILAR, POLA } from "../bank/tkp.js";
import { soalTIU, paketTIU, KOMPOSISI_SIM, KOMPOSISI_V2, NAMA_TIPE } from "./tiu.js";

const HURUF = "ABCDE";
export const SUBTES = {
  twk: { nama: "Tes Wawasan Kebangsaan", singkat: "TWK", n: 30, maks: 150 },
  tiu: { nama: "Tes Intelegensia Umum", singkat: "TIU", n: 35, maks: 175 },
  tkp: { nama: "Tes Karakteristik Pribadi", singkat: "TKP", n: 45, maks: 225 },
};
// NAB SKD 2026 (KepmenPANRB 674/2026).
export const FORMASI = {
  umum: { nama: "Umum", syarat: "TWK ≥ 65, TIU ≥ 80, TKP ≥ 166", lulus: (s) => s.twk >= 65 && s.tiu >= 80 && s.tkp >= 166 },
  cumlaude: { nama: "Lulusan terbaik (cum laude)", syarat: "Total ≥ 311 dan TIU ≥ 85", lulus: (s) => s.total >= 311 && s.tiu >= 85 },
  disabilitas: { nama: "Penyandang disabilitas", syarat: "Total ≥ 286 dan TIU ≥ 60", lulus: (s) => s.total >= 286 && s.tiu >= 60 },
  papua: { nama: "Putra/Putri Papua (OAP)", syarat: "Total ≥ 286 dan TIU ≥ 60", lulus: (s) => s.total >= 286 && s.tiu >= 60 },
};
const NAB_UMUM = { twk: 65, tiu: 80, tkp: 166 };
export const TOPIK = {
  twk: [...new Set(TWK.map((t) => t.topik))].map((t) => [t, t]),
  tiu: Object.entries(NAMA_TIPE),
  tkp: Object.entries(PILAR),
};

export const KUNCI = { drill: "whetio:cpns:drill", sim: "whetio:cpns:sim:aktif", riwayat: "whetio:cpns:sim:riwayat", terpakai: "whetio:cpns:terpakai" };
export function baca(k) { try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : null; } catch (e) { return null; } }
function tulis(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
function hapus(k) { try { localStorage.removeItem(k); } catch (e) {} }
const jamStr = (ms) => { const s = Math.max(0, Math.ceil(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };
const polos = (h) => String(h).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

// ---------- normalisasi soal ----------
function dariTWK(rng, t) {
  const p = rng.shuffle([0, 1, 2, 3, 4]);
  return { sub: "twk", topik: t.topik, id: t.id, q: `<p>${esc(t.q)}</p>`, o: p.map((j) => esc(t.o[j])), k: p.indexOf(t.k), e: esc(t.e) };
}
function dariTKP(rng, t) {
  const p = rng.shuffle([0, 1, 2, 3, 4]);
  return { sub: "tkp", topik: t.pilar, id: t.id, q: `<p>${esc(t.q)}</p>`, o: p.map((j) => esc(t.o[j])), s: p.map((j) => t.s[j]), e: POLA[t.pilar] };
}
function dariTIU(s, tipe) { return { sub: "tiu", topik: tipe, id: s.id || null, q: s.q, o: s.o, k: s.k, e: s.e }; }
export const nilai = (q, jw) => (jw == null ? 0 : q.sub === "tkp" ? q.s[jw] : jw === q.k ? 5 : 0);
const benar = (q, jw) => jw != null && (q.sub === "tkp" ? q.s[jw] === 5 : jw === q.k);
// Subbab materi untuk setiap topik, dipakai tombol "Materi" di rincian hasil simulasi.
const MATERI_TOPIK = {
  twk: { Pancasila: "sejarah-pancasila", "UUD 1945": "pembukaan-amandemen-uud", "Lembaga negara": "lembaga-negara", NKRI: "ketahanan-otonomi", "Bhinneka Tunggal Ika": "bhinneka-tunggal-ika",
    Integritas: "antikorupsi-gratifikasi", "Bela negara": "integritas-bela-negara", Nasionalisme: "sejarah-pergerakan", "Bahasa Indonesia": "bahasa-indonesia-eyd" },
  tiu: { silogisme: "silogisme", analogi: "analogi-verbal", analitis: "penalaran-analitis", deret: "deret-angka", huruf: "deret-angka", hitung: "hitung-cepat", perbandingan: "hitung-cepat", cerita: "soal-cerita", figural: "figural" },
  tkp: { PP: "tkp-pelayanan-publik", JK: "tkp-jejaring-kerja", SB: "tkp-sosial-budaya", TIK: "tkp-tik", PR: "tkp-profesionalisme", AR: "tkp-anti-radikalisme" },
};
const tautMateri = (sub, t) => { const u = (MATERI_TOPIK[sub] || {})[t]; return u ? `<a class="btn kecil" href="/cpns/materi/${u}/">Materi</a>` : ""; };
const namaTopik = (sub, t) => (sub === "tiu" ? NAMA_TIPE[t] || t : sub === "tkp" ? PILAR[t] || t : t);

// Sebaran soal simulasi per topik/pilar, mengikuti cakupan resmi SKD 2026.
const KUOTA_TWK = { "Pancasila": 5, "UUD 1945": 5, "Lembaga negara": 4, "NKRI": 4, "Bhinneka Tunggal Ika": 3, "Integritas": 2, "Bela negara": 2, "Nasionalisme": 2, "Bahasa Indonesia": 3 };
const KUOTA_TKP = { PP: 8, JK: 7, SB: 8, TIK: 7, PR: 8, AR: 7 };
// Simulasi versi 1 (sebelum 22 Des 2026) memakai bank awal dan komposisi TIU lama; dipertahankan agar sesi lama tetap cocok.
const KOMPOSISI_V1 = [["silogisme", 8], ["analogi", 7], ["deret", 8], ["hitung", 5], ["perbandingan", 3], ["cerita", 4]];
// Capaian drill di perangkat ini ditambah perangkat lain yang tersinkron lewat akun.
export function bacaDrill() {
  const tot = JSON.parse(JSON.stringify(baca(KUNCI.drill) || {})), lain = baca("whetio:cpns:drill:lain") || {};
  const tambah = (a, b, f) => { f.forEach((k) => { a[k] = (a[k] || 0) + (Number(b[k]) || 0); }); };
  Object.values(lain).forEach((x) => {
    if (!x || typeof x !== "object") return;
    ["twk", "tiu", "tkp"].forEach((s) => { if (x[s]) tambah(tot[s] = tot[s] || {}, x[s], ["n", "b", "maks", "sesi"]); });
    Object.entries(x.topik || {}).forEach(([k, v]) => { tot.topik = tot.topik || {}; tambah(tot.topik[k] = tot.topik[k] || {}, v || {}, ["n", "b", "maks"]); });
    tot.terakhir = Math.max(tot.terakhir || 0, x.terakhir || 0);
  });
  return tot;
}
const tempatProgres = () => (akun() ? "di perangkat ini dan ikut akun Anda" : "di perangkat ini");
function terpakai() { return baca(KUNCI.terpakai) || {}; }
function catatTerpakai(sub, ids) {
  const t = terpakai();
  t[sub] = (t[sub] || []).filter((x) => !ids.includes(x)).concat(ids).slice(-300);
  tulis(KUNCI.terpakai, t);
}
// Ambil id soal per kelompok, utamakan yang belum pernah keluar, lalu yang paling lama tidak keluar.
function pilihId(rng, bank, kel, kuota, sub) {
  const riw = terpakai()[sub] || [], umur = new Map(riw.map((id, i) => [id, i]));
  const skor = (x) => (umur.has(x.id) ? umur.get(x.id) : -1);
  const out = [];
  for (const [g, n] of Object.entries(kuota)) {
    const calon = rng.shuffle(bank.filter((x) => kel(x) === g)).sort((a, b) => skor(a) - skor(b));
    out.push(...calon.slice(0, n).map((x) => x.id));
  }
  return out;
}
export function pilihSimulasi(seed) {
  const rng = buatRng(seed + ":pilih");
  const ids = { twk: pilihId(rng.sub("twk"), TWK, (t) => t.topik, KUOTA_TWK, "twk"), tkp: pilihId(rng.sub("tkp"), TKP, (t) => t.pilar, KUOTA_TKP, "tkp") };
  catatTerpakai("twk", ids.twk); catatTerpakai("tkp", ids.tkp);
  return ids;
}
// versi state: 1 = sebelum 22 Des 2026, 2 = gelombang 2, 3 = sekarang (tambah penalaran analitis dan deret huruf).
export function bangunSimulasi(seed, ids, versi = 3) {
  const rng = buatRng(seed);
  const cari = (bank, daftar) => { const m = new Map(bank.map((t) => [t.id, t])); return daftar.map((id) => m.get(id)).filter(Boolean); };
  const twkItem = ids ? rng.sub("twk-urut").shuffle(cari(TWK, ids.twk)) : rng.sub("twk").sample(TWK.slice(0, 40), 30);
  const twk = twkItem.map((t, i) => dariTWK(rng.sub("twk" + i), t));
  const v = ids ? versi || 2 : 1;
  const komposisi = v >= 3 ? KOMPOSISI_SIM : v === 2 ? KOMPOSISI_V2 : KOMPOSISI_V1;
  const tiuMentah = paketTIU(seed + ":tiu", komposisi, v);
  const tipeUrut = komposisi.flatMap(([t, n]) => Array(n).fill(t));
  const tiu = rng.sub("tiu-urut").shuffle(tiuMentah.map((s, i) => dariTIU(s, tipeUrut[i])));
  const tkpItem = ids ? rng.sub("tkp-urut").shuffle(cari(TKP, ids.tkp)) : rng.sub("tkp").shuffle(TKP.slice(0, 45));
  const tkp = tkpItem.map((t, i) => dariTKP(rng.sub("tkp" + i), t));
  return twk.concat(tiu, tkp);
}
const TIPE_KODE = Object.fromEntries(Object.entries(NAMA_TIPE).map(([k]) => [k, k]));
export function bangunDrill(seed, sub, topik, n) {
  const rng = buatRng(seed);
  if (sub === "tiu") {
    const tipe = topik && TIPE_KODE[topik] ? [topik] : Object.keys(NAMA_TIPE);
    const out = [], lihat = new Set();
    for (let i = 0, jaga = 0; out.length < n && jaga < 400; i++, jaga++) {
      const t = tipe[i % tipe.length];
      const s = soalTIU(rng.sub("d" + i), t);
      const kunci = s.id || s.q;
      if (lihat.has(kunci)) continue;
      lihat.add(kunci); out.push(dariTIU(s, t));
    }
    return rng.sub("acak").shuffle(out);
  }
  const bank = (sub === "twk" ? TWK : TKP).filter((t) => !topik || (sub === "twk" ? t.topik : t.pilar) === topik);
  const ids = pilihId(rng, bank, () => "semua", { semua: Math.min(n, bank.length) }, sub);
  catatTerpakai(sub, ids);
  const m = new Map(bank.map((t) => [t.id, t]));
  return rng.sub("urut").shuffle(ids.map((id) => m.get(id))).map((t, i) => (sub === "twk" ? dariTWK : dariTKP)(rng.sub("o" + i), t));
}
export function skor(soal, jw) {
  const s = { twk: 0, tiu: 0, tkp: 0 };
  soal.forEach((q, i) => { s[q.sub] += nilai(q, jw[i]); });
  s.total = s.twk + s.tiu + s.tkp;
  return s;
}

// ---------- tampilan bersama ----------
function opsiHtml(q, jw, tampil, ragu) {
  return `<ol class="opts">${q.o.map((o, j) => {
    let c = "";
    if (tampil) c = q.sub === "tkp" ? (q.s[j] === 5 ? " ok" : j === jw ? " no" : "") : j === q.k ? " ok" : j === jw ? " no" : "";
    const sk = tampil && q.sub === "tkp" ? `<span class="sk" title="nilai opsi">${q.s[j]}</span>` : "";
    return `<li><button class="opt${c}" data-o="${j}" aria-pressed="${jw === j}"${tampil ? " disabled" : ""}><span class="L">${HURUF[j]}</span><span>${o}</span>${sk}</button></li>`;
  }).join("")}</ol>`;
}
function umpan(q, jw) {
  if (q.sub === "tkp") {
    const v = nilai(q, jw), terbaik = q.s.indexOf(5);
    return `<div class="fb"><div class="v ${v >= 4 ? "ok" : "no"}">${jw == null ? "Tidak dijawab, nilai 0." : `Nilai jawaban Anda ${v} dari 5.`}</div>
      <p>Opsi bernilai 5: <b>${HURUF[terbaik]}</b>. ${esc(q.e)}</p><p class="hint">Angka di kanan tiap opsi adalah nilainya. Di TKP tidak ada jawaban salah, hanya nilai 1 sampai 5.</p></div>`;
  }
  const ok = benar(q, jw);
  return `<div class="fb"><div class="v ${ok ? "ok" : "no"}">${jw == null ? "Tidak dijawab." : ok ? "Benar, +5." : "Kurang tepat, 0."} Kunci: ${HURUF[q.k]}.</div><p>${q.e}</p></div>`;
}
function laporSoal(q, label, jw) {
  bukaLapor({ jenis: "soal", label, opsi: q.o.length, konteks: { program: "cpns", subtes: q.sub, topik: q.topik, id: q.id, soal: polos(q.q), opsi: q.o.map(polos), kunci: q.sub === "tkp" ? q.s : HURUF[q.k], jawaban: jw == null ? null : HURUF[jw] } });
}
function catatDrill(sub, hasil) {
  const d = baca(KUNCI.drill) || {};
  const a = d[sub] || { n: 0, b: 0, maks: 0, sesi: 0 };
  a.sesi++;
  hasil.forEach(([q, jw]) => {
    a.n++; a.b += nilai(q, jw); a.maks += 5;
    const kt = sub + ":" + q.topik; const t = (d.topik = d.topik || {})[kt] || { n: 0, b: 0, maks: 0 };
    t.n++; t.b += nilai(q, jw); t.maks += 5; d.topik[kt] = t;
  });
  d[sub] = a; d.terakhir = Date.now();
  tulis(KUNCI.drill, d);
  sinkronCpns().catch(() => {});
}

// ---------- DRILL ----------
export function mulaiDrill(app) {
  const u = new URLSearchParams(location.search);
  const st = { sub: SUBTES[u.get("sub")] ? u.get("sub") : "twk", topik: u.get("topik") || "", n: Number(u.get("n")) || 10, soal: null, i: 0, jw: [], tampil: [] };
  if (!TOPIK[st.sub].some(([k]) => k === st.topik)) st.topik = "";
  const pasang = (html) => { app.innerHTML = kepalaSitus("cpns") + `<main class="wrap cpns">${html}</main>` + kaki(); };

  function setelan() {
    const d = bacaDrill();
    const ringkas = (k) => { const a = d[k]; return a && a.maks ? `${Math.round((a.b / a.maks) * 100)}% dari ${a.n} soal` : "belum ada"; };
    pasang(`<p class="remah"><a href="/cpns/">Persiapan CPNS</a> · Drill</p>
      <section class="card intro"><span class="tag">Drill per subtes</span><h1 class="c-judul">Asah satu kemampuan sampai tajam</h1>
      <p>Pilih subtes dan topik. Setiap soal langsung diberi pembahasan, jadi Anda belajar dari kesalahan saat itu juga. Untuk latihan dengan waktu dan penilaian penuh, pakai <a href="/cpns/simulasi/">simulasi SKD</a>.</p>
      <h3 class="c-sub">Subtes</h3><div class="c-chips">${Object.entries(SUBTES).map(([k, s]) => `<button class="chip" data-sub="${k}" aria-pressed="${st.sub === k}">${s.singkat}<span class="c-kecil">${ringkas(k)}</span></button>`).join("")}</div>
      <h3 class="c-sub">Topik</h3><div class="c-chips"><button class="chip" data-topik="" aria-pressed="${!st.topik}">Semua topik</button>${TOPIK[st.sub].map(([k, t]) => { const a = (d.topik || {})[st.sub + ":" + k]; return `<button class="chip" data-topik="${esc(k)}" aria-pressed="${st.topik === k}">${esc(t)}${a && a.maks ? `<span class="c-kecil">${Math.round((a.b / a.maks) * 100)}%</span>` : ""}</button>`; }).join("")}</div>
      <h3 class="c-sub">Jumlah soal</h3><div class="c-chips">${[5, 10, 20, 30].map((n) => `<button class="chip" data-n="${n}" aria-pressed="${st.n === n}">${n}</button>`).join("")}</div>
      <p class="hint">${st.sub === "tiu" ? "Soal TIU dibuat mesin Whetio, jadi tidak pernah habis." : `Bank ${SUBTES[st.sub].singkat} Whetio saat ini ${st.sub === "twk" ? TWK.length : TKP.length} soal orisinal dan terus bertambah.`} Progres tersimpan ${tempatProgres()}.</p>
      <div class="nav"><a class="btn" href="/cpns/">Kembali</a><button class="btn pri" data-act="mulai">Mulai drill</button></div></section>`);
  }
  function mulai() {
    st.soal = bangunDrill("drill-" + Date.now(), st.sub, st.topik, st.n);
    st.i = 0; st.jw = Array(st.soal.length).fill(null); st.tampil = Array(st.soal.length).fill(false);
    jalan();
  }
  function jalan() {
    const q = st.soal[st.i], n = st.soal.length, tampil = st.tampil[st.i];
    pasang(`<div class="run-top"><div class="r1"><span class="nm">Drill ${SUBTES[st.sub].singkat}${st.topik ? " · " + esc(namaTopik(st.sub, st.topik)) : ""}</span><span class="qno">${st.i + 1}/${n}</span></div><div class="bar-prog"><i style="width:${Math.round((st.tampil.filter(Boolean).length / n) * 100)}%"></i></div></div>
      <article class="card" aria-live="polite"><div class="meta"><span class="tag">${esc(namaTopik(q.sub, q.topik))}</span></div><div class="stem">${q.q}</div>${opsiHtml(q, st.jw[st.i], tampil)}
      ${tampil ? umpan(q, st.jw[st.i]) + `<p><button type="button" class="lapor" data-act="lapor">&#9873; Laporkan soal ini</button></p>` : '<p class="hint" style="margin-top:10px">Pilih satu jawaban. Pembahasan muncul setelah Anda memilih.</p>'}
      <div class="nav"><button class="btn" data-act="keluar">Akhiri</button>${tampil ? `<button class="btn pri" data-act="lanjut">${st.i + 1 >= n ? "Lihat hasil" : "Berikutnya &rarr;"}</button>` : ""}</div></article>`);
  }
  function hasil() {
    const pasangan = st.soal.map((q, i) => [q, st.jw[i]]).filter((_, i) => st.tampil[i]);
    if (pasangan.length) catatDrill(st.sub, pasangan);
    const tot = pasangan.reduce((a, [q, jw]) => a + nilai(q, jw), 0), maks = pasangan.length * 5;
    const pc = maks ? Math.round((tot / maks) * 100) : 0;
    const perTopik = {};
    pasangan.forEach(([q, jw]) => { const t = (perTopik[q.topik] = perTopik[q.topik] || { n: 0, b: 0 }); t.n++; t.b += nilai(q, jw); });
    const mood = pc >= 80 ? "senyum" : "fokus";
    pasang(`<section class="card hasil"><div class="hasil-atas">${pelatuk(mood)}<div class="gelembung">${pc >= 80 ? "Tajam! Naikkan jumlah soal atau coba topik lain." : pc >= 60 ? "Sudah lumayan. Ulangi topik yang masih rendah." : "Pelan-pelan. Baca pembahasannya, lalu ulangi."}</div></div>
      <div class="tag">Drill ${SUBTES[st.sub].singkat} selesai</div><div class="skor">${pc}%</div><p class="hint">${st.sub === "tkp" ? `Nilai ${tot} dari ${maks}` : `${pasangan.filter(([q, jw]) => benar(q, jw)).length} benar dari ${pasangan.length} soal`}</p>
      <table class="tbl" style="margin-top:12px"><thead><tr><th>Topik</th><th class="n">Soal</th><th class="n">Capaian</th></tr></thead><tbody>${Object.entries(perTopik).map(([t, a]) => `<tr><td>${esc(namaTopik(st.sub, t))}</td><td class="n">${a.n}</td><td class="n">${Math.round((a.b / (a.n * 5)) * 100)}%</td></tr>`).join("")}</tbody></table>
      <div class="nav"><button class="btn" data-act="setelan">Ganti pengaturan</button><button class="btn pri" data-act="mulai">Drill lagi</button></div></section>`);
  }
  app.addEventListener("click", (e) => {
    const b = e.target.closest("button,[data-act]"); if (!b) return;
    if (b.dataset.sub) { st.sub = b.dataset.sub; st.topik = ""; return setelan(); }
    if (b.dataset.topik != null && !st.soal) { st.topik = b.dataset.topik; return setelan(); }
    if (b.dataset.n) { st.n = Number(b.dataset.n); return setelan(); }
    if (b.dataset.o != null && st.soal && !st.tampil[st.i]) { st.jw[st.i] = Number(b.dataset.o); st.tampil[st.i] = true; jalan(); return; }
    const a = b.dataset.act;
    if (a === "mulai") mulai();
    else if (a === "setelan") { st.soal = null; setelan(); }
    else if (a === "lanjut") { if (st.i + 1 >= st.soal.length) hasil(); else { st.i++; jalan(); window.scrollTo(0, 0); } }
    else if (a === "keluar") hasil();
    else if (a === "lapor") laporSoal(st.soal[st.i], `Drill ${SUBTES[st.sub].singkat} no. ${st.i + 1}`, st.jw[st.i]);
  });
  document.addEventListener("keydown", (e) => {
    if (!st.soal || document.querySelector("dialog[open]") || e.ctrlKey || e.metaKey || e.altKey) return;
    const i = "abcde".indexOf(e.key.toLowerCase()), j = "12345".indexOf(e.key);
    const pilih = i >= 0 ? i : j;
    if (pilih >= 0 && !st.tampil[st.i]) { const b = app.querySelector(`[data-o="${pilih}"]`); if (b) b.click(); }
    else if ((e.key === "Enter" || e.key === "ArrowRight") && st.tampil[st.i]) { const b = app.querySelector('[data-act="lanjut"]'); if (b) b.click(); }
  });
  if (u.get("mulai")) mulai(); else setelan();
  pasangTamu({ pesan: "Skor drill Anda baru tersimpan di perangkat ini." });
  window.addEventListener("whetio:cpns-sinkron", () => { if (!st.soal) setelan(); });
}

// ---------- SIMULASI ----------
const DURASI = 100 * 60 * 1000;
export function mulaiSimulasi(app) {
  let st = baca(KUNCI.sim), soal = null, detak = null, saring = "semua", formasi = (st && st.formasi) || "umum";
  const pasang = (html) => { app.innerHTML = kepalaSitus("cpns") + `<main class="wrap cpns">${html}</main>` + kaki(); };
  const sekarang = () => Date.now();

  let diPembuka = false;
  function pembuka() {
    diPembuka = true;
    const aktif = st && !st.selesai;
    const riw = baca(KUNCI.riwayat) || [];
    pasang(`<p class="remah"><a href="/cpns/">Persiapan CPNS</a> · Simulasi SKD</p>
      <section class="card intro"><span class="tag">Simulasi SKD CAT</span><h1 class="c-judul">110 soal, 100 menit, satu sesi</h1>
      <p>Susunannya mengikuti SKD CPNS 2026: <b>30 TWK</b>, <b>35 TIU</b>, dan <b>45 TKP</b>. Anda bebas melompat antarnomor, menandai ragu-ragu, dan mengganti jawaban sampai waktu habis. Jawaban salah tidak mengurangi nilai, jadi isi semua nomor.</p>
      <table class="tbl" style="margin:12px 0"><thead><tr><th>Subtes</th><th class="n">Soal</th><th class="n">Maks</th><th>Penilaian</th></tr></thead><tbody>
      <tr><td>TWK</td><td class="n">30</td><td class="n">150</td><td>Benar 5, salah atau kosong 0</td></tr><tr><td>TIU</td><td class="n">35</td><td class="n">175</td><td>Benar 5, salah atau kosong 0</td></tr><tr><td>TKP</td><td class="n">45</td><td class="n">225</td><td>Tiap opsi 1–5, kosong 0</td></tr></tbody></table>
      <h3 class="c-sub">Jenis formasi Anda</h3><div class="c-chips">${Object.entries(FORMASI).map(([k, f]) => `<button class="chip" data-formasi="${k}" aria-pressed="${formasi === k}">${f.nama}</button>`).join("")}</div>
      <p class="hint">Ambang batas: ${FORMASI[formasi].syarat}. Hasil simulasi akan dicek terhadap semua jenis formasi.</p>
      ${aktif ? `<div class="fb"><div class="v">Ada simulasi yang belum selesai.</div><p>Sisa waktu ${jamStr(st.akhir - sekarang())}. ${st.jw.filter((x) => x != null).length} dari 110 nomor sudah dijawab.</p></div>` : ""}
      <div class="nav"><a class="btn" href="/cpns/">Kembali</a>${aktif ? '<button class="btn" data-act="buang">Mulai ulang</button><button class="btn pri" data-act="lanjut">Lanjutkan</button>' : '<button class="btn pri" data-act="mulai">Mulai simulasi</button>'}</div>
      <p class="hint" style="margin-top:12px">Pintasan papan ketik: A–E memilih jawaban, panah kiri/kanan pindah nomor, R menandai ragu-ragu. Progres tersimpan di perangkat ini, jadi halaman boleh tertutup dan dibuka lagi.${akun() ? " Hasil yang selesai ikut tersimpan di akun Anda." : ""}</p></section>
      ${riw.length ? `<section class="panel"><h2>Riwayat simulasi${akun() ? "" : " di perangkat ini"}</h2><table class="tbl"><thead><tr><th>Tanggal</th><th class="n">TWK</th><th class="n">TIU</th><th class="n">TKP</th><th class="n">Total</th><th>Umum</th></tr></thead><tbody>${riw.slice(0, 10).map((r) => `<tr><td>${new Date(r.t).toLocaleDateString("id-ID", { day: "numeric", month: "short" })} ${new Date(r.t).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })}</td><td class="n">${r.twk}</td><td class="n">${r.tiu}</td><td class="n">${r.tkp}</td><td class="n"><b>${r.total}</b></td><td>${FORMASI.umum.lulus(r) ? '<span class="tag ok">Lulus NAB</span>' : '<span class="tag no">Belum</span>'}</td></tr>`).join("")}</tbody></table></section>` : ""}`);
  }
  function mulaiBaru() {
    const seed = "sim-" + sekarang().toString(36);
    st = { v: 3, seed, ids: pilihSimulasi(seed), formasi, mulai: sekarang(), akhir: sekarang() + DURASI, jw: Array(110).fill(null), rg: Array(110).fill(false), i: 0, selesai: false };
    tulis(KUNCI.sim, st); soal = bangunSimulasi(st.seed, st.ids, st.v); jalan(); pasangDetak();
  }
  function lanjutkan() { soal = bangunSimulasi(st.seed, st.ids, st.v); if (st.akhir <= sekarang()) return selesai(true); jalan(); pasangDetak(); }
  const bagian = (i) => (i < 30 ? "twk" : i < 65 ? "tiu" : "tkp");
  function petaHtml() {
    const kel = [["twk", 0, 30], ["tiu", 30, 65], ["tkp", 65, 110]];
    return kel.map(([k, a, b]) => `<div class="c-peta-kel"><span>${SUBTES[k].singkat}</span><div class="peta">${Array.from({ length: b - a }, (_, j) => { const i = a + j; const c = st.rg[i] ? "rg" : st.jw[i] != null ? "isi" : ""; return `<button class="${c}${i === st.i ? " kini" : ""}" data-go="${i}" aria-label="Nomor ${i + 1}${st.rg[i] ? ", ragu-ragu" : st.jw[i] != null ? ", terjawab" : ", kosong"}">${i + 1}</button>`; }).join("")}</div></div>`).join("");
  }
  function jalan() {
    diPembuka = false;
    const q = soal[st.i], sisa = st.akhir - sekarang(), dijawab = st.jw.filter((x) => x != null).length;
    pasang(`<div class="run-top"><div class="r1"><span class="nm">SKD · ${SUBTES[bagian(st.i)].singkat}</span><span class="qno">${st.i + 1}/110</span>${pelatuk("fokus", "mini")}<span class="jam${sisa < 5 * 60000 ? " kritis" : ""}" id="jam">${jamStr(sisa)}</span></div>
      <div class="bar-waktu" id="bar-waktu"><i style="transform:scaleX(${Math.max(0, sisa / DURASI)})"></i></div></div>
      <article class="card" aria-live="polite"><div class="meta"><span class="qno">Nomor ${st.i + 1}</span><span class="tag">${SUBTES[q.sub].nama}</span>${st.rg[st.i] ? '<span class="tag spark">ragu-ragu</span>' : ""}</div>
      <div class="stem">${q.q}</div>${opsiHtml(q, st.jw[st.i], false)}
      <div class="nav c-nav3"><button class="btn" data-go="${st.i - 1}"${st.i ? "" : " disabled"}>&larr; Sebelumnya</button><button class="btn${st.rg[st.i] ? " spark" : ""}" data-act="ragu" aria-pressed="${st.rg[st.i]}">Ragu-ragu</button>${st.i + 1 < 110 ? `<button class="btn pri" data-go="${st.i + 1}">Berikutnya &rarr;</button>` : '<button class="btn pri" data-act="akhiri">Selesai</button>'}</div></article>
      <section class="panel c-panel-peta"><div class="c-peta-kepala"><h2>Nomor soal</h2><span class="hint">${dijawab}/110 terjawab</span></div>${petaHtml()}
      <div class="c-legenda"><span><i class="isi"></i>Terjawab</span><span><i class="rg"></i>Ragu-ragu</span><span><i></i>Kosong</span></div>
      <div class="nav"><button class="btn" data-act="jeda">Simpan &amp; keluar</button><button class="btn pri" data-act="akhiri">Selesai ujian</button></div></section>`);
  }
  function pasangDetak() {
    clearInterval(detak);
    detak = setInterval(() => {
      if (!st || st.selesai) return clearInterval(detak);
      const sisa = st.akhir - sekarang();
      const j = document.getElementById("jam"), b = document.querySelector("#bar-waktu i");
      if (j) { j.textContent = jamStr(sisa); j.classList.toggle("kritis", sisa < 5 * 60000); }
      if (b) b.style.transform = `scaleX(${Math.max(0, sisa / DURASI)})`;
      if (sisa <= 0) { clearInterval(detak); selesai(true); }
    }, 1000);
  }
  function konfirmasi() {
    const kosong = st.jw.map((x, i) => (x == null ? i + 1 : 0)).filter(Boolean), ragu = st.rg.map((x, i) => (x ? i + 1 : 0)).filter(Boolean);
    const d = document.createElement("dialog"); d.className = "lapor-dlg c-dlg";
    d.innerHTML = `<form method="dialog" class="lapor-form"><div class="lapor-kepala">${pelatuk(kosong.length ? "ramah" : "fokus", "mini")}<div><h2>Akhiri simulasi?</h2><div class="hint">Sisa waktu ${jamStr(st.akhir - sekarang())}</div></div></div>
      ${kosong.length ? `<div class="fb"><div class="v no">${kosong.length} nomor masih kosong</div><p>Nomor kosong bernilai 0, padahal menebak tidak mengurangi nilai. Nomor: ${kosong.slice(0, 40).join(", ")}${kosong.length > 40 ? ", …" : ""}</p></div>` : '<p>Semua nomor sudah terisi.</p>'}
      ${ragu.length ? `<p class="hint">${ragu.length} nomor bertanda ragu-ragu: ${ragu.join(", ")}.</p>` : ""}
      <div class="nav"><button class="btn" value="batal">Kembali mengerjakan</button><button class="btn pri" value="ya">Akhiri &amp; lihat nilai</button></div></form>`;
    document.body.appendChild(d);
    d.addEventListener("close", () => { const v = d.returnValue; d.remove(); if (v === "ya") selesai(false); });
    d.showModal();
  }
  function selesai(waktuHabis) {
    clearInterval(detak);
    st.selesai = true; st.berakhir = Math.min(sekarang(), st.akhir); st.waktuHabis = !!waktuHabis;
    const s = skor(soal, st.jw);
    st.skor = s; tulis(KUNCI.sim, st);
    const riw = baca(KUNCI.riwayat) || [];
    if (!riw.some((r) => r.seed === st.seed)) { riw.unshift({ seed: st.seed, t: st.berakhir, twk: s.twk, tiu: s.tiu, tkp: s.tkp, total: s.total, menit: Math.round((st.berakhir - st.mulai) / 60000) }); tulis(KUNCI.riwayat, riw.slice(0, 30)); sinkronCpns().catch(() => {}); }
    hasil();
  }
  function hasil() {
    diPembuka = false;
    const s = st.skor || skor(soal, st.jw), f = FORMASI[st.formasi] || FORMASI.umum, lulus = f.lulus(s);
    const perTopik = {};
    soal.forEach((q, i) => { const k = q.sub + ":" + q.topik; const t = (perTopik[k] = perTopik[k] || { sub: q.sub, topik: q.topik, n: 0, b: 0 }); t.n++; t.b += nilai(q, st.jw[i]); });
    const baris = (k) => { const nab = NAB_UMUM[k], v = s[k], m = SUBTES[k].maks; return `<div class="c-bar"><div class="c-bar-l"><b>${SUBTES[k].singkat}</b><span>${v} / ${m}</span></div><div class="c-bar-t"><i style="width:${(v / m) * 100}%" class="${v >= nab ? "ok" : "no"}"></i><em style="left:${(nab / m) * 100}%" title="NAB umum ${nab}"></em></div><small>NAB umum ${nab}${v >= nab ? " · tercapai" : ` · kurang ${nab - v}`}</small></div>`; };
    const kosong = st.jw.filter((x) => x == null).length;
    pasang(`<section class="card hasil"><div class="hasil-atas">${pelatuk(lulus ? "senyum" : "fokus")}<div class="gelembung">${lulus ? "Lolos ambang batas! Pertahankan, lalu kejar nilai setinggi mungkin untuk peringkat." : "Belum lolos ambang batas. Lihat subtes yang kurang dan drill topiknya."}</div></div>
      <div class="tag">${st.waktuHabis ? "Waktu habis" : "Simulasi selesai"} · ${Math.round((st.berakhir - st.mulai) / 60000)} menit</div><div class="skor">${s.total}<small>/550</small></div>
      <p>${lulus ? '<span class="tag ok">Memenuhi NAB</span>' : '<span class="tag no">Belum memenuhi NAB</span>'} formasi ${esc(f.nama.toLowerCase())}</p>
      <div class="c-bars">${baris("twk")}${baris("tiu")}${baris("tkp")}</div>
      ${kosong ? `<p class="hint">${kosong} nomor kosong. Di SKD, menebak tetap lebih baik daripada mengosongkan.</p>` : ""}</section>
      <section class="panel"><h2>Semua jenis formasi</h2><table class="tbl"><thead><tr><th>Formasi</th><th>Syarat</th><th>Hasil</th></tr></thead><tbody>${Object.values(FORMASI).map((x) => `<tr${x === f ? ' class="c-kini"' : ""}><td>${x.nama}</td><td>${x.syarat}</td><td>${x.lulus(s) ? '<span class="tag ok">Lulus</span>' : '<span class="tag no">Belum</span>'}</td></tr>`).join("")}</tbody></table>
      <p class="hint">Lulus NAB baru syarat awal. Peserta juga harus masuk peringkat 3× jumlah formasi jabatan yang dilamar.</p></section>
      <section class="panel"><h2>Rincian per topik</h2><table class="tbl"><thead><tr><th>Topik</th><th class="n">Soal</th><th class="n">Capaian</th><th></th></tr></thead><tbody>${Object.values(perTopik).sort((a, b) => a.b / a.n - b.b / b.n).map((t) => { const pc = Math.round((t.b / (t.n * 5)) * 100); return `<tr><td><span class="c-kecil" style="margin:0 6px 0 0">${SUBTES[t.sub].singkat}</span>${esc(namaTopik(t.sub, t.topik))}</td><td class="n">${t.n}</td><td class="n">${pc}%</td><td class="aksi-topik">${tautMateri(t.sub, t.topik)}${pc < 70 ? `<a class="btn kecil" href="/cpns/drill/?sub=${t.sub}&topik=${encodeURIComponent(t.topik)}&mulai=1">Drill</a>` : ""}</td></tr>`; }).join("")}</tbody></table></section>
      <div class="nav"><button class="btn" data-act="bahas">Pembahasan</button><button class="btn pri" data-act="baru">Simulasi baru</button></div>`);
  }
  function bahas() {
    const pilih = (q, i) => saring === "semua" || (saring === "salah" ? st.jw[i] != null && !benar(q, st.jw[i]) : saring === "kosong" ? st.jw[i] == null : saring === "ragu" ? st.rg[i] : q.sub === saring);
    const daftar = soal.map((q, i) => [q, i]).filter(([q, i]) => pilih(q, i));
    pasang(`<p class="remah"><a href="/cpns/">Persiapan CPNS</a> · <a href="#" data-act="hasil">Hasil simulasi</a> · Pembahasan</p><h1 class="c-judul">Pembahasan simulasi</h1>
      <div class="c-chips">${[["semua", "Semua"], ["salah", "Belum tepat"], ["kosong", "Kosong"], ["ragu", "Ragu-ragu"], ["twk", "TWK"], ["tiu", "TIU"], ["tkp", "TKP"]].map(([k, t]) => `<button class="chip" data-saring="${k}" aria-pressed="${saring === k}">${t}</button>`).join("")}</div>
      ${daftar.length ? daftar.map(([q, i]) => { const jw = st.jw[i]; const v = nilai(q, jw); return `<article class="card"><div class="meta"><span class="qno">${i + 1}/110</span><span class="tag">${SUBTES[q.sub].singkat} · ${esc(namaTopik(q.sub, q.topik))}</span>${jw == null ? '<span class="tag spark">kosong</span>' : q.sub === "tkp" ? `<span class="tag ${v >= 4 ? "ok" : "no"}">nilai ${v}</span>` : benar(q, jw) ? '<span class="tag ok">benar</span>' : '<span class="tag no">salah</span>'}${st.rg[i] ? '<span class="tag o">ragu</span>' : ""}</div><div class="stem">${q.q}</div>${opsiHtml(q, jw, true)}${umpan(q, jw)}<p><button type="button" class="lapor" data-lapor="${i}">&#9873; Laporkan soal ini</button></p></article>`; }).join("") : '<p class="hint">Tidak ada soal untuk saringan ini.</p>'}
      <div class="nav"><button class="btn" data-act="hasil">Kembali ke hasil</button><button class="btn pri" data-act="baru">Simulasi baru</button></div>`);
  }
  app.addEventListener("click", (e) => {
    const b = e.target.closest("button,a[data-act]"); if (!b) return;
    if (b.dataset.formasi) { formasi = b.dataset.formasi; if (st && !st.selesai) { st.formasi = formasi; tulis(KUNCI.sim, st); } return pembuka(); }
    if (b.dataset.saring) { saring = b.dataset.saring; return bahas(); }
    if (b.dataset.lapor) { const i = Number(b.dataset.lapor); return laporSoal(soal[i], `Simulasi SKD no. ${i + 1}`, st.jw[i]); }
    if (b.dataset.go != null && st && !st.selesai) { const i = Number(b.dataset.go); if (i >= 0 && i < 110) { st.i = i; tulis(KUNCI.sim, st); jalan(); const c = app.querySelector("article.card"); if (c && c.getBoundingClientRect().top < 0) window.scrollTo(0, 0); } return; }
    if (b.dataset.o != null && st && !st.selesai) { const j = Number(b.dataset.o); st.jw[st.i] = st.jw[st.i] === j ? null : j; tulis(KUNCI.sim, st); jalan(); return; }
    const a = b.dataset.act; if (!a) return;
    e.preventDefault();
    if (a === "mulai") mulaiBaru();
    else if (a === "lanjut") lanjutkan();
    else if (a === "buang") { hapus(KUNCI.sim); st = null; pembuka(); }
    else if (a === "ragu") { st.rg[st.i] = !st.rg[st.i]; tulis(KUNCI.sim, st); jalan(); }
    else if (a === "akhiri") konfirmasi();
    else if (a === "jeda") { clearInterval(detak); pembuka(); }
    else if (a === "bahas") { saring = "semua"; bahas(); window.scrollTo(0, 0); }
    else if (a === "hasil") { hasil(); window.scrollTo(0, 0); }
    else if (a === "baru") { hapus(KUNCI.sim); st = null; soal = null; pembuka(); window.scrollTo(0, 0); }
  });
  document.addEventListener("keydown", (e) => {
    if (!st || st.selesai || !soal || document.querySelector("dialog[open]") || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.target.closest && e.target.closest("input,textarea,select")) return;
    const k = e.key.toLowerCase(), i = "abcde".indexOf(k);
    if (i >= 0 && e.key.length === 1) { const b = app.querySelector(`[data-o="${i}"]`); if (b) b.click(); }
    else if (e.key === "ArrowRight" && st.i < 109) { st.i++; tulis(KUNCI.sim, st); jalan(); }
    else if (e.key === "ArrowLeft" && st.i > 0) { st.i--; tulis(KUNCI.sim, st); jalan(); }
    else if (k === "r") { st.rg[st.i] = !st.rg[st.i]; tulis(KUNCI.sim, st); jalan(); }
  });
  if (st && st.selesai && st.skor) { soal = bangunSimulasi(st.seed, st.ids, st.v); hasil(); }
  else pembuka();
  pasangTamu({ pesan: "Hasil simulasi Anda baru tersimpan di perangkat ini." });
  window.addEventListener("whetio:cpns-sinkron", () => { if (diPembuka) pembuka(); });
}
