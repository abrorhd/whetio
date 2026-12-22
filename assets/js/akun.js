// Halaman /akun/: daftar, masuk, verifikasi kode email, lupa password, ubah password, sinkron, keluar, hapus akun.
import { kepalaSitus } from "./kuis.js";
import { pelatuk } from "./merek.js";
import { kaki } from "./beranda.js";
import * as A from "./sinkron.js";
import { paywall, penuh, bacaAkses, muatAkses, rupiah, tglPendek } from "./akses.js";
import { BATAS } from "./gerbang.js";

const app = document.getElementById("app");
const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const lanjut = (() => { const x = new URLSearchParams(location.search).get("lanjut") || ""; return /^\/(?!\/)[\w\-./?=&%]*$/.test(x) && !x.startsWith("/akun") ? x : ""; })();
let v = { layar: "muat", email: "", pesan: "", galat: "", sibuk: false, user: null };
// Panel ubah password punya status sendiri agar tidak bercampur dengan pesan sinkron.
const pw = { buka: false, sibuk: false, galat: "", pesan: "" };

const PESAN_GALAT = [
  [/invalid email or password|invalid_email_or_password|INVALID_EMAIL_OR_PASSWORD/i, "Email atau password salah."],
  [/INVALID_PASSWORD|^\s*invalid password/i, "Password saat ini salah."],
  [/PASSWORD_TOO_LONG|password.*too long/i, "Password terlalu panjang."],
  [/already exists|USER_ALREADY_EXISTS/i, "Email ini sudah terdaftar. Silakan masuk, atau pakai Lupa password."],
  [/not verified|EMAIL_NOT_VERIFIED/i, "Email belum diverifikasi. Kami kirimkan kode verifikasi."],
  [/password.*(short|least)|PASSWORD_TOO_SHORT/i, "Password minimal 8 karakter."],
  [/invalid otp|INVALID_OTP|otp.*(expired|invalid)/i, "Kode salah atau sudah kedaluwarsa. Minta kode baru."],
  [/too many|rate/i, "Terlalu banyak percobaan. Tunggu sebentar lalu coba lagi."],
];
const terjemah = (e) => { const m = String((e && (e.kode || "")) + " " + ((e && e.message) || "")); for (const [r, t] of PESAN_GALAT) if (r.test(m)) return t; return (e && e.message) || "Terjadi kesalahan. Coba lagi."; };

function form(isi, tombol, aksi) {
  return `<form data-aksi="${aksi}" class="panel" style="max-width:440px;margin:14px auto">${pelatuk(v.galat ? "marah" : "fokus", "akun-pl")}${isi}
    ${v.galat ? `<p class="no-t" role="alert">${esc(v.galat)}</p>` : ""}${v.pesan ? `<p class="ok-t">${esc(v.pesan)}</p>` : ""}
    <button class="btn pri" type="submit" style="width:100%;margin-top:6px"${v.sibuk ? " disabled" : ""}>${v.sibuk ? "Memproses…" : tombol}</button></form>`;
}
const fld = (nama, label, tipe = "text", extra = "") => `<label style="display:block;margin:10px 0 4px;font-weight:700;font-size:13.5px" for="f-${nama}">${label}</label><input id="f-${nama}" name="${nama}" type="${tipe}" ${extra} style="width:100%;padding:10px 12px;border:1px solid var(--line);border-radius:10px;background:var(--surface);color:var(--ink);font:inherit">`;
const tab = () => `<div class="tabs" style="max-width:440px;margin:14px auto 0">${[["masuk", "Masuk"], ["daftar", "Daftar"]].map(([k, t]) => `<button data-layar="${k}" aria-selected="${v.layar === k}">${t}</button>`).join("")}</div>`;

function layar() {
  const L = v.layar;
  if (L === "muat") return '<p class="muat">Memeriksa sesi…</p>';
  if (L === "masuk") return tab() + form(fld("email", "Email", "email", `autocomplete="email" required value="${esc(v.email)}"`) + fld("password", "Password", "password", 'autocomplete="current-password" required minlength="8"') +
    `<p style="margin:8px 0 0"><a href="#" data-layar="lupa">Lupa password?</a></p>`, "Masuk", "masuk");
  if (L === "daftar") return tab() + form(fld("nama", "Nama panggilan (opsional)", "text", 'autocomplete="nickname" maxlength="40"') + fld("email", "Email", "email", `autocomplete="email" required value="${esc(v.email)}"`) +
    fld("password", "Password (minimal 8 karakter)", "password", 'autocomplete="new-password" required minlength="8"') +
    `<label style="display:flex;gap:8px;align-items:flex-start;margin-top:12px;font-size:13.5px"><input type="checkbox" name="setuju" required style="margin-top:3px"> <span>Saya setuju dengan <a href="/privasi/" target="_blank">kebijakan privasi</a> Whetio.</span></label>`, "Buat akun", "daftar");
  if (L === "verifikasi") return form(`<h2 style="margin-top:0">Verifikasi email</h2><p class="hint" style="font-size:14px">Kode 6 digit dikirim ke <b>${esc(v.email)}</b> dari <b>auth@mail.myneon.app</b>. Cek juga folder Spam/Promosi.</p>` +
    fld("otp", "Kode verifikasi", "text", 'inputmode="numeric" autocomplete="one-time-code" required pattern="[0-9]{6}" maxlength="6"') +
    `<p style="margin:8px 0 0"><a href="#" data-aksi-link="kirim-ulang">Kirim ulang kode</a></p>`, "Verifikasi", "verifikasi");
  if (L === "lupa") return form(`<h2 style="margin-top:0">Lupa password</h2><p class="hint" style="font-size:14px">Kami kirimkan kode 6 digit untuk membuat password baru.</p>` + fld("email", "Email", "email", `autocomplete="email" required value="${esc(v.email)}"`) +
    `<p style="margin:8px 0 0"><a href="#" data-layar="masuk">Kembali ke Masuk</a></p>`, "Kirim kode", "lupa");
  if (L === "reset") return form(`<h2 style="margin-top:0">Buat password baru</h2><p class="hint" style="font-size:14px">Masukkan kode yang dikirim ke <b>${esc(v.email)}</b>.</p>` + fld("otp", "Kode", "text", 'inputmode="numeric" autocomplete="one-time-code" required pattern="[0-9]{6}" maxlength="6"') +
    fld("password", "Password baru (minimal 8 karakter)", "password", 'autocomplete="new-password" required minlength="8"') +
    (v.user ? `<p style="margin:8px 0 0"><a href="#" data-layar="profil">Batal, kembali ke akun</a></p>` : ""), "Simpan password baru", "reset");
  // profil
  const a = A.akun() || {};
  return `<section class="panel" style="max-width:520px;margin:14px auto;text-align:center">${pelatuk("ramah", "akun-pl anim-masuk")}
    <h2 style="margin:4px 0">${esc(v.user && v.user.name ? v.user.name : "Akun Whetio")}</h2><p class="hint" style="font-size:14px;margin:0">${esc(a.email || (v.user && v.user.email) || "")}</p>
    <p style="margin:12px 0 4px">${a.sinkron ? `Sinkron terakhir: <b>${new Date(a.sinkron).toLocaleString("id-ID")}</b>` : "Belum pernah sinkron."}</p>
    ${v.pesan ? `<p class="ok-t">${esc(v.pesan)}</p>` : ""}${v.galat ? `<p class="no-t">${esc(v.galat)}</p>` : ""}
    <div class="cta" style="justify-content:center;margin-top:12px"><button class="btn pri" data-aksi-link="sinkron"${v.sibuk ? " disabled" : ""}>Sinkronkan sekarang</button><a class="btn" href="${esc(lanjut || "/psikotes/")}">Ke Persiapan Psikotes</a><button class="btn" data-aksi-link="keluar">Keluar</button></div>
    <p class="hint" style="margin-top:14px">Progres otomatis tersimpan ke akun setiap kali satu subtes selesai, dan diambil lagi saat Anda membuka situs di perangkat lain.</p></section>
    ${paywall() ? `<section class="panel akses-ringkas" style="max-width:520px;margin:14px auto"><h2>Akses Penuh</h2>${penuh() ? `<p style="margin:0"><span class="tag ok">aktif</span> sampai <b>${tglPendek((bacaAkses() || {}).sampai)}</b>. Semua arsip paket dan latihan tanpa batas terbuka.</p>`
      : `<p style="margin:0 0 10px">Akun gratis: paket hari ini dan ${BATAS.gratis.sesi} sesi latihan bebas per hari.</p><a class="btn spark kecil" href="/akses/">Buka Akses Penuh · ${rupiah((bacaAkses() || {}).harga || 10000)}</a>`}</section>` : ""}
    ${panelPassword(a.email || (v.user && v.user.email) || "")}
    <section class="panel" style="max-width:520px;margin:14px auto"><h2>Hapus akun</h2><p class="hint" style="font-size:13.5px">Menghapus semua progres yang tersimpan di server beserta akun Anda. Progres di browser ini tidak ikut terhapus.${paywall() && penuh() ? " <b>Akses Penuh yang sudah dibayar ikut hilang.</b>" : ""}</p><button class="btn kecil" data-aksi-link="hapus">Hapus akun &amp; data</button></section>`;
}
function panelPassword(email) {
  const info = pw.pesan ? `<p class="ok-t" role="status">${esc(pw.pesan)}</p>` : "";
  if (!pw.buka) return `<section class="panel" id="ubah-password" style="max-width:520px;margin:14px auto"><h2>Ubah password</h2>${info}
    <p class="hint" style="font-size:13.5px">Ganti password akun ini. Anda perlu memasukkan password yang sekarang.</p><button class="btn kecil" data-aksi-link="pw-buka">Ubah password</button></section>`;
  return `<section class="panel" id="ubah-password" style="max-width:520px;margin:14px auto"><h2>Ubah password</h2>
    <form data-aksi="ubah-password" novalidate><input type="email" name="username" autocomplete="username" value="${esc(email)}" hidden>
    ${fld("pw-lama", "Password saat ini", "password", 'autocomplete="current-password" required')}
    ${fld("pw-baru", "Password baru (minimal 8 karakter)", "password", 'autocomplete="new-password" required minlength="8" maxlength="128"')}
    ${fld("pw-ulang", "Ulangi password baru", "password", 'autocomplete="new-password" required minlength="8" maxlength="128"')}
    <label style="display:flex;gap:8px;align-items:flex-start;margin:12px 0 4px;font-size:13.5px"><input type="checkbox" name="pw-cabut" checked style="margin-top:3px"> <span>Keluarkan akun ini dari perangkat lain <span class="hint">(perangkat ini tetap masuk)</span></span></label>
    ${pw.galat ? `<p class="no-t" role="alert">${esc(pw.galat)}</p>` : ""}
    <div class="cta" style="margin-top:10px"><button class="btn pri kecil" type="submit"${pw.sibuk ? " disabled" : ""}>${pw.sibuk ? "Menyimpan…" : "Simpan password baru"}</button><button class="btn kecil" type="button" data-aksi-link="pw-tutup"${pw.sibuk ? " disabled" : ""}>Batal</button></div>
    <p style="margin:10px 0 0;font-size:13.5px"><a href="#" data-aksi-link="pw-lupa">Lupa password saat ini?</a> Kami kirimkan kode ke ${esc(email)}.</p></form></section>`;
}
async function ubahPassword(fd) {
  const lama = fd["pw-lama"] || "", baru = fd["pw-baru"] || "", ulang = fd["pw-ulang"] || "", cabut = !!fd["pw-cabut"];
  const galat = !lama ? "Isi password saat ini." : baru.length < 8 ? "Password baru minimal 8 karakter." : baru.length > 128 ? "Password terlalu panjang."
    : baru !== ulang ? "Ulangi password baru belum sama." : baru === lama ? "Password baru harus berbeda dari password saat ini." : "";
  // Render ulang mengosongkan isian; kembalikan isinya agar pengguna tidak mengetik ulang semuanya.
  const kembalikan = (tanpaLama) => {
    const set = (id, x) => { const el = document.getElementById(id); if (el) el.value = x; };
    if (!tanpaLama) set("f-pw-lama", lama); set("f-pw-baru", baru); set("f-pw-ulang", ulang);
    const c = document.querySelector('#ubah-password input[name="pw-cabut"]'); if (c) c.checked = cabut;
    const f = document.getElementById(tanpaLama ? "f-pw-lama" : baru !== ulang ? "f-pw-ulang" : "f-pw-baru"); if (f) f.focus();
  };
  if (galat) { Object.assign(pw, { galat, pesan: "" }); render(); kembalikan(!lama); return; }
  Object.assign(pw, { sibuk: true, galat: "", pesan: "" }); render();
  try {
    await A.ubahPassword(lama, baru, cabut);
    v.user = (await A.sesi()) || v.user;
    Object.assign(pw, { buka: false, sibuk: false, pesan: "Password berhasil diubah." + (cabut ? " Perangkat lain perlu masuk lagi dengan password baru." : "") });
  } catch (e) {
    Object.assign(pw, { sibuk: false, galat: e && e.status === 401 && !/INVALID_PASSWORD/i.test(e.kode || "") ? "Sesi berakhir. Keluar lalu masuk lagi, kemudian ulangi." : terjemah(e) });
    render(); kembalikan(true);
    return;
  }
  render();
  const el = document.getElementById("ubah-password"); if (el) el.scrollIntoView({ block: "nearest" });
}
function render() {
  const ajak = lanjut && v.layar !== "profil" ? `<p class="panel" style="max-width:440px;margin:10px auto 0;text-align:center"><b>Silakan masuk untuk menyimpan progres belajar ${lanjut.startsWith("/cpns") ? "CPNS" : "psikotes"}.</b><br><span class="hint">Belum punya akun? Pilih tab Daftar — gratis.</span></p>` : "";
  app.innerHTML = kepalaSitus("akun") + `<main class="wrap"><div class="pk-head" style="text-align:center"><h1>Akun</h1><div class="sub">${paywall() ? "Akun gratis untuk menyimpan progres di semua perangkat. Arsip paket dan latihan tanpa batas tersedia lewat Akses Penuh." : "Akun gratis untuk menyimpan progres, membuka arsip paket, dan latihan tanpa batas di semua perangkat."}</div></div>${ajak}${layar()}</main>` + kaki();
  const f = app.querySelector("form input"); if (f && v.layar !== "profil") f.focus();
}
function set(o) { Object.assign(v, o); render(); }

async function setelahMasuk() {
  v.user = await A.sesi();
  if (!v.user) { set({ layar: "masuk", sibuk: false, galat: "Sesi tidak terbentuk. Pastikan cookie tidak diblokir, lalu coba lagi." }); return; }
  set({ layar: "profil", sibuk: true, galat: "", pesan: "Menyinkronkan progres…" });
  try { const r = await A.sinkronPenuh(); set({ sibuk: false, pesan: `Sinkron selesai${r.berubah ? ` — ${r.berubah} hasil diambil dari akun` : ""}.` }); }
  catch (e) { set({ sibuk: false, pesan: "", galat: "Masuk berhasil, tetapi sinkron gagal: " + terjemah(e) }); }
  await muatAkses(); render();
  if (lanjut) location.replace(lanjut);
}

app.addEventListener("submit", async (ev) => {
  ev.preventDefault();
  const fd = Object.fromEntries(new FormData(ev.target)), aksi = ev.target.dataset.aksi;
  if (aksi === "ubah-password") return ubahPassword(fd);
  if (fd.email) v.email = fd.email.trim().toLowerCase();
  set({ sibuk: true, galat: "", pesan: "" });
  try {
    if (aksi === "masuk") {
      try { await A.masuk(v.email, fd.password); }
      catch (e) { if (/not verified|EMAIL_NOT_VERIFIED/i.test((e.kode || "") + e.message) || e.status === 403) { await A.kirimKodeVerifikasi(v.email).catch(() => {}); v._pw = fd.password; return set({ layar: "verifikasi", sibuk: false, pesan: "Email belum diverifikasi. Kode baru sudah dikirim." }); } throw e; }
      return setelahMasuk();
    }
    if (aksi === "daftar") {
      await A.daftar(v.email, fd.password, fd.nama);
      v._pw = fd.password;
      const s = await A.sesi();
      if (s && s.emailVerified !== false) return setelahMasuk();
      await A.kirimKodeVerifikasi(v.email).catch(() => {});
      return set({ layar: "verifikasi", sibuk: false });
    }
    if (aksi === "verifikasi") {
      await A.verifikasiEmail(v.email, fd.otp.trim());
      if (!(await A.sesi()) && v._pw) await A.masuk(v.email, v._pw);
      v._pw = null;
      if (await A.sesi()) return setelahMasuk();
      return set({ layar: "masuk", sibuk: false, pesan: "Email terverifikasi. Silakan masuk." });
    }
    if (aksi === "lupa") { await A.kirimKodeReset(v.email); return set({ layar: "reset", sibuk: false, pesan: "" }); }
    if (aksi === "reset") { await A.resetPassword(v.email, fd.otp.trim(), fd.password); await A.masuk(v.email, fd.password); return setelahMasuk(); }
  } catch (e) { set({ sibuk: false, galat: terjemah(e) }); }
});
app.addEventListener("click", async (ev) => {
  const t = ev.target.closest("[data-layar],[data-aksi-link]"); if (!t) return;
  ev.preventDefault();
  if (t.dataset.layar) return set({ layar: t.dataset.layar, galat: "", pesan: "" });
  const a = t.dataset.aksiLink;
  if (a === "pw-buka") { Object.assign(pw, { buka: true, galat: "", pesan: "" }); render(); const f = document.getElementById("f-pw-lama"); if (f) f.focus(); return; }
  if (a === "pw-tutup") { Object.assign(pw, { buka: false, galat: "" }); return render(); }
  if (a === "pw-lupa") {
    const email = ((A.akun() || {}).email || (v.user && v.user.email) || "").toLowerCase();
    if (!email) return;
    Object.assign(pw, { sibuk: true, galat: "" }); render();
    try { await A.kirimKodeReset(email); Object.assign(pw, { buka: false, sibuk: false }); v.email = email; return set({ layar: "reset", galat: "", pesan: "Kode sudah dikirim ke email Anda." }); }
    catch (e) { Object.assign(pw, { sibuk: false, galat: terjemah(e) }); return render(); }
  }
  if (a === "kirim-ulang") { try { await A.kirimKodeVerifikasi(v.email); set({ pesan: "Kode baru sudah dikirim.", galat: "" }); } catch (e) { set({ galat: terjemah(e) }); } }
  if (a === "sinkron") { set({ sibuk: true, galat: "", pesan: "Menyinkronkan…" }); try { const r = await A.sinkronPenuh(); set({ sibuk: false, pesan: `Sinkron selesai${r.berubah ? ` — ${r.berubah} hasil diambil` : ""}.` }); } catch (e) { set({ sibuk: false, pesan: "", galat: terjemah(e) }); } }
  if (a === "keluar") { await A.keluar(); set({ layar: "masuk", user: null, pesan: "Anda sudah keluar. Masuk lagi untuk melanjutkan latihan.", galat: "" }); }
  if (a === "hapus") {
    if (t.dataset.yakin !== "1") { t.dataset.yakin = "1"; t.textContent = "Yakin? Klik sekali lagi — tidak bisa dibatalkan"; return; }
    set({ sibuk: true });
    try { const r = await A.hapusAkun(); set({ layar: "masuk", user: null, sibuk: false, pesan: r.akunTerhapus ? "Akun dan semua data progres di server sudah dihapus." : "Data progres di server sudah dihapus. Akun login belum dapat dihapus otomatis — admin akan menghapusnya." }); }
    catch (e) { set({ sibuk: false, galat: terjemah(e) }); }
  }
});

(async () => {
  render();
  const adaSalinan = !!(A.akun() && A.akun().sinkron);
  v.user = await A.sesi();
  if (v.user && !adaSalinan) return setelahMasuk(); // perangkat baru dengan sesi aktif: tarik progres otomatis
  if (v.user && lanjut) return location.replace(lanjut);
  set({ layar: v.user ? "profil" : "masuk" });
  if (v.user) { await muatAkses(); render(); }
})();
