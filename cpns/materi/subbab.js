// Mesin halaman subbab materi CPNS berbasis data. Setiap halaman cukup memanggil tampilkanSubbab({...}).
// Bagian: hero (B, dengan video atau tanda video menyusul), bagian A/B bebas, kartu balik (C), strategi + jebakan,
// latihan 5 soal (dari bank TWK/TKP atau generator TIU), dan penutup "Ingat ini".
import { kepalaSitus } from "/assets/js/kuis.js";
import { kaki } from "/assets/js/beranda.js";
import { pelatuk } from "/assets/js/merek.js";
import { buatRng, esc } from "/assets/js/gen/rng.js";
import { pelatukDepan } from "./pelatuk-depan.js";
import { bagianLatihan, aktifkan } from "./materi.js";
import { TWK } from "../bank/twk.js";
import { TKP, POLA } from "../bank/tkp.js";
import { soalTIU } from "../js/tiu.js";
import { pasangTamu } from "/assets/js/tamu.js";

const NAMA_SUB = { twk: "TWK", tiu: "TIU", tkp: "TKP" };

function soalDariBank(spec) {
  if (spec.bank === "twk") {
    const m = new Map(TWK.map((t) => [t.id, t]));
    return spec.ids.map((id) => m.get(id)).filter(Boolean).map((t) => ({ q: esc(t.q), o: t.o.map(esc), k: t.k, e: esc(t.e) }));
  }
  if (spec.bank === "tkp") {
    const m = new Map(TKP.map((t) => [t.id, t]));
    return spec.ids.map((id) => m.get(id)).filter(Boolean).map((t) => ({ q: esc(t.q), o: t.o.map(esc), k: t.s.indexOf(5), nilai: t.s, e: esc(POLA[t.pilar]) }));
  }
  const rng = buatRng(spec.seed), out = [];
  for (let i = 0; out.length < spec.n; i++) {
    const tipe = Array.isArray(spec.gen) ? spec.gen[i % spec.gen.length] : spec.gen;
    const s = soalTIU(rng.sub("s" + i), tipe);
    if (!out.some((x) => x.q === s.q)) out.push({ q: s.q, o: s.o, k: s.k, e: s.e });
  }
  return out;
}

function bagian(b) {
  if (b.gaya === "kartu") return `<section class="sek g-c">
    <div class="lbl-bab">${b.lbl}</div><h2>${b.h2}</h2>${b.p ? `<p style="margin:0">${b.p}</p>` : ""}
    <div class="tumpukan"><div class="pd-c" aria-hidden="true">${pelatukDepan("fokus")}</div>
      <div class="flip"><div class="dalam">
        <div class="h-kartu muka"><div class="atas"><span class="jenis biru">TEBAK DULU</span><span class="pojok">${b.pojok}</span></div>${b.depan}
          <div class="tombol"><button class="h-tbl utama" data-aksi="balik">Balik kartu</button></div></div>
        <div class="h-kartu muka belakang"><div class="atas"><span class="jenis hijau">JAWABAN</span><span class="pojok">${b.pojok}</span></div>${b.belakang}
          <div class="tombol"><button class="h-tbl" data-aksi="balik">↺ Balik lagi</button></div></div>
      </div></div></div></section>`;
  if (b.gaya === "strategi") return `<section class="sek g-a">
    <div class="lbl-bab">Strategi</div><h2>${b.h2 || "Langkah menjawab"}</h2>
    <ol class="h-langkah">${b.langkah.map((x) => `<li>${x}</li>`).join("")}</ol>
    <h2 style="margin-top:18px;color:#D64534">Jebakan yang sering muncul</h2>
    <ul class="jebak">${b.jebakan.map((x) => `<li>${x}</li>`).join("")}</ul>
    <div class="pel-a" aria-hidden="true">${pelatuk("fokus")}</div></section>`;
  const angka = b.angka ? `<div class="h-angka${String(b.angka).length > 2 ? " kecil" : ""}" aria-hidden="true">${b.angka}</div>` : "";
  return `<section class="sek g-${b.gaya}">${angka}<div class="lbl-bab">${b.lbl}</div><h2>${b.h2}</h2>${b.isi}</section>`;
}

export function tampilkanSubbab(D) {
  const SOAL = soalDariBank(D.latihan);
  const vid = D.video
    ? `<div class="vid"><video controls playsinline preload="metadata" poster="poster.jpg" src="video.mp4"></video></div>`
    : `<div class="vid-segera"><div class="pd-s" aria-hidden="true">${pelatukDepan("fokus")}</div><p><b>Video subbab ini sedang disiapkan.</b> Sambil menunggu, pelajari materi ringkas di bawah lalu kerjakan latihannya.</p></div>`;
  document.getElementById("app").innerHTML = kepalaSitus("cpns") + `<main class="wrap">
  <div class="remah"><a href="/cpns/">Persiapan CPNS</a> › ${D.jalur}</div>
  <section class="sek g-b h-hero">
    <div class="pd" aria-hidden="true">${pelatukDepan("lambai")}</div>
    <div class="lbl-bab">Persiapan CPNS · ${NAMA_SUB[D.subtes]} · ${D.label}</div>
    <h1>${D.judul}</h1>
    <p style="margin:0;font-weight:600">${D.sub}</p>
    <div class="h-meta">${D.video ? `<span>Video bernarasi ±${D.video} menit</span>` : "<span>Materi ringkas</span>"}<span>Baca ±${D.menit} menit</span><span>5 soal latihan</span></div>
    ${vid}
    <p style="margin:14px 0 0;font-size:14.5px;line-height:1.5">${D.intro}</p>
    <div class="daun3">${D.daun3.map(([b, t]) => `<div><b>${b}</b>${t}</div>`).join("")}</div>
  </section>
  ${D.bagian.map(bagian).join("\n")}
  ${bagianLatihan(SOAL, "5 soal, satu kartu sekali jawab", D.drill)}
  ${D.drillLain ? `<div class="h-latih" style="justify-content:center;margin:-4px 0 18px">${D.drillLain.map(([h, t]) => `<a class="btn kecil" href="${h}">${t}</a>`).join("")}</div>` : ""}
  <section class="sek g-b">
    <div class="lbl-bab">Penutup</div><h2>Ingat ini</h2>
    <div class="papan3">${D.ingat.map((x) => `<div>${x}</div>`).join("")}</div>
    <p class="h-slogan">Asah sedikit, tajam tiap hari.</p>
  </section>
  <p class="foot">Materi dan soal ditulis orisinal oleh Whetio.${D.sumber ? ` Sumber: ${D.sumber}.` : ""}</p>
</main>` + kaki();
  aktifkan(document.getElementById("app"), SOAL);
  pasangTamu();
}
