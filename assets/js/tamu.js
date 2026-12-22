// Bilah "Mode tamu": muncul di halaman program bila pengguna belum masuk, bisa ditutup selama 7 hari.
// Bila sudah masuk, bilah tidak tampil dan progres CPNS disinkronkan ke akun.
import { akun, sinkronCpns } from "./sinkron.js";

const K_TUTUP = "whetio:tamu:tutup", TUJUH_HARI = 7 * 864e5;
const ikon = {
  awan: '<path d="M7 18h10a4 4 0 0 0 .5-7.97A6 6 0 0 0 6.1 9.5 4.25 4.25 0 0 0 7 18Z"/><path d="m9.5 13.5 2 2 3.5-3.5"/>',
  kunci: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/><path d="M12 15v2"/>',
  grafik: '<path d="M4 19h16"/><path d="M6 16l4-5 3 3 5-7"/><circle cx="18" cy="7" r="1.4"/>',
  pena: '<path d="M14.5 5.5l4 4L9 19H5v-4z"/><path d="M12.5 7.5l4 4"/>',
};
const svg = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ikon[k]}</svg>`;
const KARTU = [
  ["awan", "Progres ikut akun", "Skor drill, capaian per topik, dan hasil simulasi tersimpan di akun. Lanjutkan dari HP atau laptop mana pun."],
  ["kunci", "Akses menempel di akun", "Paket berbayar yang pernah Anda buka, seperti Siap Psikotes, terbuka di semua perangkat."],
  ["grafik", "Riwayat terkumpul", "Riwayat simulasi dan capaian tiap topik dari semua perangkat terkumpul di satu tempat, jadi kemajuan Anda terlihat utuh."],
  ["pena", "Catatan pribadi", "Sorotan, catatan, dan penanda untuk soal atau materi yang ingin Anda ulang.", "Segera"],
];

const CSS = `
.tamu{background:#1F4E5F;color:#F3F1EC;font-size:14px;line-height:1.45}
.tamu-bar{display:flex;align-items:center;gap:8px 14px;flex-wrap:wrap;padding-block:9px}
.tamu-lbl{flex:none;font:700 11.5px/1 var(--mono,"JetBrains Mono",monospace);letter-spacing:.06em;text-transform:uppercase;background:rgba(243,241,236,.14);border:1px solid rgba(243,241,236,.28);border-radius:999px;padding:5px 9px}
.tamu-teks{margin:0;flex:1 1 220px}
.tamu-aksi{display:flex;align-items:center;gap:8px;margin-left:auto}
.tamu button,.tamu a{font:inherit;cursor:pointer}
.tamu-why{background:none;border:0;color:#fff;text-decoration:underline;text-underline-offset:3px;padding:2px 0;font-weight:700;white-space:nowrap}
.tamu-why[aria-expanded=true]{text-decoration-style:dotted}
.tamu-masuk{background:#E8891C;color:#17202B;text-decoration:none;font-weight:800;border-radius:10px;padding:7px 14px;white-space:nowrap}
.tamu-masuk:hover{background:#F5A04A}
.tamu-x{display:grid;place-items:center;width:32px;height:32px;border-radius:9px;background:none;border:1px solid rgba(243,241,236,.3);color:#F3F1EC;font-size:18px;line-height:1}
.tamu-x:hover,.tamu-why:hover{color:#fff;border-color:#F3F1EC}
.tamu :focus-visible{outline:2px solid #E8891C;outline-offset:2px}
.tamu-panel{border-top:1px solid rgba(243,241,236,.16);padding:14px 0 16px}
.tamu-panel[hidden]{display:none}
.tamu-kartu{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
.tamu-kartu article{background:rgba(243,241,236,.07);border:1px solid rgba(243,241,236,.16);border-radius:12px;padding:12px 13px}
.tamu-kartu svg{width:26px;height:26px;color:#E8891C;display:block;margin-bottom:6px}
.tamu-kartu h3{margin:0 0 3px;font-size:14.5px;font-weight:800;color:#fff;display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.tamu-kartu h3 span{font:700 10px/1 var(--mono,"JetBrains Mono",monospace);letter-spacing:.05em;text-transform:uppercase;background:#E8891C;color:#17202B;border-radius:999px;padding:3px 6px}
.tamu-kartu p{margin:0;font-size:13px;color:rgba(243,241,236,.86)}
.tamu-kaki{margin:12px 0 0;font-size:13px;color:rgba(243,241,236,.86)}
.tamu-kaki b{color:#fff}
@media (max-width:820px){.tamu-kartu{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:560px){.tamu-teks{flex-basis:100%;order:3;font-size:13.5px}.tamu-kartu{grid-template-columns:1fr}.tamu-kartu article{display:grid;grid-template-columns:30px 1fr;column-gap:10px}.tamu-kartu svg{grid-row:span 2;margin:2px 0 0}}
@media print{.tamu{display:none}}`;

function tutupBaru() { let t = 0; try { t = Number(localStorage.getItem(K_TUTUP)) || 0; } catch (e) {} return Date.now() - t < TUJUH_HARI; }

export function pasangTamu({ pesan = "Progres Anda baru tersimpan di perangkat ini." } = {}) {
  if (akun()) { sinkronCpns().catch(() => {}); return null; }
  if (tutupBaru() || document.querySelector(".tamu")) return null;
  if (!document.getElementById("tamu-css")) { const st = document.createElement("style"); st.id = "tamu-css"; st.textContent = CSS; document.head.appendChild(st); }
  const lanjut = encodeURIComponent(location.pathname + location.search);
  const el = document.createElement("aside");
  el.className = "tamu"; el.setAttribute("aria-label", "Mode tamu");
  el.innerHTML = `<div class="wrap tamu-bar"><span class="tamu-lbl">Mode tamu</span><p class="tamu-teks">${pesan} <button type="button" class="tamu-why" aria-expanded="false" aria-controls="tamu-panel">Apa untungnya?</button></p>
    <div class="tamu-aksi"><a class="tamu-masuk" href="/akun/?lanjut=${lanjut}">Masuk gratis</a>
    <button type="button" class="tamu-x" aria-label="Tutup, tampilkan lagi 7 hari lagi" title="Tutup selama 7 hari">×</button></div></div>
    <div class="tamu-panel" id="tamu-panel" hidden><div class="wrap"><div class="tamu-kartu">${KARTU.map(([i, j, t, tag]) => `<article>${svg(i)}<h3>${j}${tag ? `<span>${tag}</span>` : ""}</h3><p>${t}</p></article>`).join("")}</div>
    <p class="tamu-kaki"><b>Masuk itu gratis.</b> Progres yang Anda kerjakan sebagai tamu ikut terbawa ke akun.</p></div></div>`;
  el.addEventListener("click", (ev) => {
    const b = ev.target.closest("button"); if (!b) return;
    if (b.classList.contains("tamu-why")) {
      const p = el.querySelector(".tamu-panel"), buka = p.hidden;
      p.hidden = !buka; b.setAttribute("aria-expanded", String(buka));
    } else if (b.classList.contains("tamu-x")) {
      try { localStorage.setItem(K_TUTUP, String(Date.now())); } catch (e) {}
      el.remove();
    }
  });
  const app = document.getElementById("app");
  document.body.insertBefore(el, app && app.parentNode === document.body ? app : document.body.firstChild);
  return el;
}
