// Komponen bersama halaman subbab materi CPNS: kartu balik (flip), dek latihan satu-soal-sekali-jawab,
// dan tautan ke drill. Dipakai bersama /cpns/materi/materi.css.
const HURUF = "ABCDE";

// Bagian latihan bergaya C gelap. SOAL: [{ q, o:[5], k, e, nilai?:[5] }] (nilai diisi untuk soal TKP).
export function bagianLatihan(SOAL, judul = `${SOAL.length} soal, satu kartu sekali jawab`, drill = null) {
  return `<section class="sek g-c gelap" id="latihan">
    <div class="lbl-bab" style="color:#F5AE55">Latihan</div>
    <h2>${judul}</h2>
    <p style="margin:0">Pilih jawaban untuk melihat kunci dan pembahasan.</p>
    <div class="tumpukan"><div class="h-kartu" id="kartuSoal"></div></div>
    <div class="titik" id="titik"></div>
    <p class="skor-c" id="skor"></p>
    ${drill ? `<div class="h-latih" style="justify-content:center"><a class="btn spark" href="${drill.href}">${drill.teks}</a></div>` : ""}
  </section>`;
}

export function aktifkan(app, SOAL) {
  const jw = SOAL.map(() => null);
  let aktif = 0;
  const tkp = (s) => Array.isArray(s.nilai);
  function kartuSoal() {
    const i = aktif, s = SOAL[i], j = jw[i], selesai = j != null;
    let h = `<div class="atas"><span class="jenis">SOAL ${i + 1}</span><span class="pojok">kartu ${i + 1}/${SOAL.length}</span></div>
      <div class="stem">${s.q}</div><ol class="opts">${s.o.map((o, x) =>
      `<li><button class="opt${selesai ? (x === s.k ? " ok" : x === j ? " no" : "") : ""}" data-o="${x}"${selesai ? " disabled" : ""}><span class="L">${HURUF[x]}</span><span>${o}</span>${selesai && tkp(s) ? `<span class="sk">${s.nilai[x]}</span>` : ""}</button></li>`).join("")}</ol>`;
    if (selesai) {
      const v = tkp(s) ? `Nilai jawaban Anda ${s.nilai[j]} dari 5. Opsi bernilai 5: ${HURUF[s.k]}.` : `${j === s.k ? "Benar." : "Kurang tepat."} Kunci: ${HURUF[s.k]}.`;
      h += `<div class="fb"><div class="v ${j === s.k ? "ok" : "no"}">${v}</div><p>${s.e}</p></div>`;
    }
    h += `<div class="tombol">${selesai ? `<button class="h-tbl" data-aksi="ulang">↺ Ulangi kartu</button>` : ""}
      <button class="h-tbl ${selesai ? "hijau" : ""}" data-aksi="lanjut">${i === SOAL.length - 1 ? "Selesai" : selesai ? "✓ Sudah ingat, lanjut" : "Lewati →"}</button></div>`;
    return h;
  }
  const titik = () => SOAL.map((s, i) => `<button data-ke="${i}" aria-label="Soal ${i + 1}" class="${i === aktif ? "ini " : ""}${jw[i] == null ? "" : jw[i] === s.k ? "b" : "s"}">${i + 1}</button>`).join("");
  function skor() {
    const n = jw.filter((x) => x != null).length, b = jw.filter((x, i) => x === SOAL[i].k).length;
    return n ? `Terjawab ${n}/${SOAL.length} · tepat <b>${b}</b>${n === SOAL.length ? (b >= SOAL.length - 1 ? " · mantap, lanjut ke drill atau subbab berikutnya." : " · baca ulang bagian yang salah, lalu coba lagi.") : ""}` : "Pilih jawaban untuk melihat kunci dan pembahasan.";
  }
  function segarkan() {
    const k = document.getElementById("kartuSoal"); if (!k) return;
    k.innerHTML = kartuSoal();
    document.getElementById("titik").innerHTML = titik();
    document.getElementById("skor").innerHTML = skor();
  }
  segarkan();
  app.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.aksi === "balik") { const f = b.closest(".tumpukan").querySelector(".flip"); if (f) f.classList.toggle("dibalik"); return; }
    if (!b.closest("#latihan")) return;
    if (b.dataset.ke != null) { aktif = +b.dataset.ke; segarkan(); return; }
    if (b.dataset.aksi === "ulang") { jw[aktif] = null; segarkan(); return; }
    if (b.dataset.aksi === "lanjut") {
      const kosong = SOAL.findIndex((_, i) => jw[i] == null && i !== aktif);
      aktif = aktif < SOAL.length - 1 ? aktif + 1 : (kosong >= 0 ? kosong : aktif);
      segarkan(); return;
    }
    if (b.dataset.o != null && b.closest("#kartuSoal") && jw[aktif] == null) { jw[aktif] = +b.dataset.o; segarkan(); }
  });
}
