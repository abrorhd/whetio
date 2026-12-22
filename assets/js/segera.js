// Halaman program "segera hadir" (TPA, TBI, IELTS/TOEFL): hero navy dengan ubin maskot miring, label, judul,
// tombol kirim saran, dan tautan kembali (pola 6 di kanvas "Rekomendasi Visual Whetio").
import { kepalaSitus } from "./kuis.js";
import { kaki } from "./beranda.js";
import { pelatukDepan } from "../../cpns/materi/pelatuk-depan.js";

export function halamanSegera({ aktif, label, judul, isi, kembali, sambil }) {
  document.getElementById("app").innerHTML = kepalaSitus(aktif) + `<main class="wrap">
<section class="hero-segera">
  <span class="ubin-maskot">${pelatukDepan("lambai")}</span>
  <div>
    <p class="label-kecil">${label}</p>
    <h1>${judul}</h1>
    <p>${isi}</p>
    <div class="cta"><button type="button" class="btn spark" data-saran>Kirim saran</button><a class="tautan-garis" href="${kembali.href}">${kembali.teks}</a></div>
  </div>
</section>
${sambil ? `<section class="panel" style="margin-top:20px"><h2>Sambil menunggu</h2><p style="margin:0">${sambil}</p></section>` : ""}
</main>` + kaki();
}
