// Identitas Whetio: logo W geometris berujung runcing + percikan, dan maskot burung pelatuk (orisinal).
export function logo(uk = 40, kelas = "logo") {
  return `<svg class="${kelas}" viewBox="0 -6 66 56" width="${uk}" height="${Math.round(uk * 0.85)}" role="img" aria-label="Whetio">
  <polyline points="5,9 16,40 27,19 38,40 47,16" fill="none" stroke="currentColor" stroke-width="7" stroke-linejoin="miter" stroke-miterlimit="10"/>
  <polygon points="43.6,14.9 50.4,17.1 55,3" fill="currentColor"/>
  <g stroke="var(--spark,#F29F3D)" stroke-width="2.6" stroke-linecap="round"><line x1="57" y1="7" x2="62" y2="9"/><line x1="58" y1="1.5" x2="62.5" y2="-0.5"/><line x1="53" y1="0" x2="52.5" y2="-4"/></g>
</svg>`;
}

// Si Pelatuk. Semua ekspresi ada di satu SVG; CSS memilih yang tampil lewat atribut data-mood.
// mood: "fokus" | "senyum" | "ramah" | "marah" | "patuk" | "ngopi"   (alias lama: "senang" → "senyum")
export function pelatuk(mood = "fokus", kelas = "") {
  if (mood === "senang") mood = "senyum";
  const kd = (-Math.random() * 5).toFixed(2);
  return `<svg class="pelatuk ${kelas}" data-mood="${mood}" viewBox="0 0 200 200" style="--kd:${kd}s" role="img" aria-label="Si Pelatuk, maskot Whetio">
  <g class="pl-batang"><rect x="160" y="0" width="34" height="200" rx="6" fill="#B9A58A"/><path d="M168 20 v40 M184 70 v50 M170 130 v50" stroke="#9C8669" stroke-width="3" stroke-linecap="round"/></g>
  <g class="pl-tubuh">
    <path d="M104 150 l40 48 l16 -2 l-30 -50 z" fill="#1E252E"/>
    <g class="pl-kaki" fill="none" stroke="#E8891C" stroke-linecap="round" stroke-linejoin="round">
      <path d="M120 132 L151 141" stroke-width="7"/><path d="M151 141 l11 -7 M151 141 l12 1" stroke-width="4.5"/>
      <path d="M114 152 L149 164" stroke-width="7"/><path d="M149 164 l12 -6 M149 164 l12 2 M149 164 l7 9" stroke-width="4.5"/>
    </g>
    <ellipse cx="112" cy="116" rx="40" ry="50" fill="#2B3440"/>
    <path d="M96 92 q16 -6 30 4 q8 30 -6 62 q-24 4 -30 -14 q-8 -28 6 -52 z" fill="#F4F1EA"/>
    <g class="pl-sayap"><path d="M84 104 q-6 26 8 50 q-20 -6 -22 -28 q0 -14 14 -22 z" fill="#1E252E"/><g fill="#FFFFFF" opacity=".9"><circle cx="80" cy="122" r="3"/><circle cx="86" cy="134" r="3"/><circle cx="78" cy="140" r="2.5"/></g></g>
  </g>
  <g class="pl-kepala">
    <circle cx="122" cy="66" r="30" fill="#2B3440"/>
    <path class="pl-jambul" d="M98 50 q8 -24 34 -20 q12 3 14 14 q-22 -6 -48 6 z" fill="#D64534"/>
    <path class="pl-jambul-marah" d="M98 50 l2 -24 l9 13 l5 -21 l7 17 l9 -15 l2 18 l14 4 q-22 -6 -48 8 z" fill="#E8382B"/>
    <path d="M104 74 q20 4 40 -4" stroke="#F4F1EA" stroke-width="7" stroke-linecap="round" fill="none"/>
    <ellipse class="pl-pipi" cx="139" cy="80" rx="7" ry="3.6"/>
    <g class="m-buka"><circle cx="123" cy="62" r="6.5" fill="#141A22"/><circle cx="125.5" cy="59.5" r="2.2" fill="#fff"/><circle class="m-kilau" cx="120.5" cy="65" r="1.2" fill="#fff"/></g>
    <path class="m-senyum" d="M116 64 q7 -9 14 0" fill="none" stroke="#141A22" stroke-width="4" stroke-linecap="round"/>
    <g class="m-marah"><circle cx="124" cy="64" r="5.5" fill="#141A22"/><circle cx="126" cy="62.5" r="1.6" fill="#fff"/><path d="M113 53 L135 59 L135 63 L113 58 Z" fill="#2B3440"/></g>
    <path class="pl-alis" d="M112 51 L135 58" stroke="#141A22" stroke-width="4.5" stroke-linecap="round"/>
    <ellipse class="m-kelopak" cx="123" cy="62" rx="8.5" ry="8.5" fill="#2B3440"/>
    <path d="M148 62 l34 6 l-34 8 z" fill="#C9CFD6" stroke="#141A22" stroke-width="2.5" stroke-linejoin="round"/>
    <g class="pl-uap" fill="#C3CBD3"><g class="u1"><circle cx="98" cy="30" r="5"/><circle cx="104" cy="26" r="6"/><circle cx="110" cy="30" r="4.5"/></g><g class="u2"><circle cx="140" cy="22" r="4"/><circle cx="145" cy="18" r="5"/><circle cx="150" cy="22" r="3.6"/></g></g>
  </g>
  <g class="pl-percik" stroke="var(--spark,#F29F3D)" stroke-width="4" stroke-linecap="round"><line x1="178" y1="58" x2="190" y2="52"/><line x1="180" y1="70" x2="193" y2="70"/><line x1="178" y1="82" x2="190" y2="88"/></g>
  <g class="pl-kopi" transform="translate(14 150)"><path d="M0 0 h34 l-4 34 h-26 z" fill="#F4F1EA" stroke="#141A22" stroke-width="3.5" stroke-linejoin="round"/><path d="M33 8 q12 2 9 12 q-3 8 -11 7" fill="none" stroke="#141A22" stroke-width="3.5"/><path d="M4 9 h26" stroke="#6B4A2E" stroke-width="5"/>
    <g class="uap" fill="none" stroke="#9AA7B2" stroke-width="3" stroke-linecap="round"><path d="M10 -8 q-5 -7 0 -14"/><path d="M20 -6 q-5 -8 0 -16"/></g></g>
</svg>`;
}

// Ikon garis untuk kartu program dan menu (laman depan dan laman program).
const ik = (d) => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
export const IKON = {
  target: ik('<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor"/>'),
  bahasa: ik('<path d="M4 5.5h10.5a1.5 1.5 0 0 1 1.5 1.5v6a1.5 1.5 0 0 1-1.5 1.5H9l-3.5 3v-3H4A1.5 1.5 0 0 1 2.5 13V7A1.5 1.5 0 0 1 4 5.5z"/><path d="M6.5 12l2-4.5 2 4.5M7.2 10.5h2.6"/><path d="M18 9.5h2A1.5 1.5 0 0 1 21.5 11v5a1.5 1.5 0 0 1-1.5 1.5h-.5v2.5l-3-2.5H13a1.5 1.5 0 0 1-1.5-1.5"/>'),
  buku: ik('<path d="M12 6.5C10 5 7 4.6 3.5 5v13c3.5-.4 6.5 0 8.5 1.5 2-1.5 5-1.9 8.5-1.5V5c-3.5-.4-6.5 0-8.5 1.5z"/><path d="M12 6.5v13"/>'),
  jam: ik('<circle cx="12" cy="13.5" r="7"/><path d="M12 13.5V10M9.5 3h5M12 3v3.5M18.2 7.3l1.3-1.3"/>'),
  rute: ik('<circle cx="6" cy="18" r="2.2"/><circle cx="18" cy="6" r="2.2"/><path d="M8.2 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.8"/>'),
  orang: ik('<circle cx="12" cy="8" r="3.6"/><path d="M4.8 20c1.2-3.6 3.9-5.5 7.2-5.5s6 1.9 7.2 5.5"/>'),
  bintang: ik('<path d="M12 3.5l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/>'),
  kopi: ik('<path d="M4.5 9.5h11v4.5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z"/><path d="M15.5 10.5h1.3a2.6 2.6 0 0 1 0 5.2h-1.6M8 3.5c-.7.9.7 1.8 0 2.8M11.5 3.5c-.7.9.7 1.8 0 2.8"/>'),
};

// Ilustrasi garis untuk kartu program (warna garis = currentColor, aksen = oranye --spark). Gambar orisinal Whetio.
const ilus = (d) => `<svg viewBox="0 0 120 100" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
export const ILUSTRASI = {
  tangga: ilus('<path d="M10 86h100"/><path d="M14 86V72h22V58h22V44h22V30h22v56"/><path d="M92 30V8"/><path d="M92 8l16 6-16 6z" style="fill:var(--spark)" stroke-width="2.2"/><path d="M22 72v-8M44 58v-8M66 44v-8" stroke-width="2" opacity=".45"/>'),
  dokumen: ilus('<path d="M34 10h40l12 12v68H34z"/><path d="M74 10v12h12"/><path d="M42 40l4 4 8-8M42 58l4 4 8-8" style="stroke:var(--spark)" stroke-width="2.6"/><path d="M60 42h18M60 60h18M42 76h36"/>'),
  buku: ilus('<path d="M60 30c-10-8-26-10-42-8v56c16-2 32 0 42 8 10-8 26-10 42-8V22c-16-2-32 0-42 8z"/><path d="M60 30v56"/><path d="M28 66l8-22 8 22M31 58h10"/><path d="M72 50h18M72 58h18M72 66h12" stroke-width="2.2" opacity=".55"/><path d="M26 74h20" style="stroke:var(--spark)" stroke-width="3"/>'),
  dunia: ilus('<circle cx="56" cy="54" r="32"/><ellipse cx="56" cy="54" rx="13" ry="32" stroke-width="2.2"/><path d="M26 44h60M26 64h60" stroke-width="2.2"/><path d="M90 14l20-6-7 19-5-8z" style="fill:var(--spark)" stroke-width="2"/><path d="M98 19l-6 6" stroke-width="2"/>'),
};

export function ubahMood(el, mood) { if (el && el.dataset.mood !== mood) el.dataset.mood = mood; }
function sementara(el, mood, ms) {
  if (!el._asal) el._asal = el.dataset.mood;
  el.dataset.mood = mood; clearTimeout(el._t);
  el._t = setTimeout(() => { el.dataset.mood = el._asal; el._asal = null; }, ms);
}
// Suara "tok" paruh mengetuk kayu, disintesis dengan Web Audio (tanpa berkas audio). Konteks audio baru dibuat
// saat klik pertama, sesuai aturan autoplay peramban.
let audio = null;
function tok(tunda = 0) {
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!audio) {
      const ctx = new AC(), keluar = ctx.createGain();
      keluar.gain.value = 0.75; keluar.connect(ctx.destination);
      const n = Math.floor(ctx.sampleRate * 0.03), derau = ctx.createBuffer(1, n, ctx.sampleRate), d = derau.getChannelData(0);
      for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
      audio = { ctx, keluar, derau };
    }
    const { ctx, keluar, derau } = audio;
    if (ctx.state === "suspended") ctx.resume();
    const t = ctx.currentTime + tunda, nada = 1 + (Math.random() - 0.5) * 0.12;   // sedikit beda tiap ketukan
    // Badan kayu: dua nada sinus yang turun cepat dan cepat redam.
    [[880, 0.5], [1740, 0.18]].forEach(([f, v]) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = "sine";
      o.frequency.setValueAtTime(f * nada, t); o.frequency.exponentialRampToValueAtTime(f * nada * 0.62, t + 0.05);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.002); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.08);
      o.connect(g).connect(keluar); o.start(t); o.stop(t + 0.09);
    });
    // Ujung paruh menyentuh kayu: derau pendek lewat filter bandpass.
    const src = ctx.createBufferSource(), bp = ctx.createBiquadFilter(), g = ctx.createGain();
    src.buffer = derau; bp.type = "bandpass"; bp.frequency.value = 2400 * nada; bp.Q.value = 3;
    g.gain.setValueAtTime(0.45, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.03);
    src.connect(bp).connect(g).connect(keluar); src.start(t);
  } catch (e) {}
}

function picu(el, kelas, ms) { el.classList.remove(kelas); void el.getBoundingClientRect(); el.classList.add(kelas); setTimeout(() => el.classList.remove(kelas), ms); }

// Kawanan pelatuk kecil di latar, dan dialog laporan/kritik-saran.
if (typeof document !== "undefined") { import("./kawanan.js"); import("./laporan.js"); }

// Tombol "Ke atas" melayang: muncul setelah menggulir hampir satu layar; tidak tampil saat mengerjakan soal (.run-top)
// atau saat dialog terbuka. Dipasang sekali per halaman.
if (typeof document !== "undefined" && !window.__keAtas) {
  window.__keAtas = true;
  const pasangKeAtas = () => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "ke-atas"; b.tabIndex = -1; b.setAttribute("aria-hidden", "true");
    b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>Ke atas';
    document.body.appendChild(b);
    let raf = 0;
    const cek = () => {
      raf = 0;
      const tampak = scrollY > innerHeight * 0.9 && !document.querySelector(".run-top, dialog[open]");
      b.classList.toggle("tampak", tampak); b.tabIndex = tampak ? 0 : -1;
      if (tampak) b.removeAttribute("aria-hidden"); else b.setAttribute("aria-hidden", "true");
    };
    addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(cek); }, { passive: true });
    b.addEventListener("click", () => {
      const tenang = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
      scrollTo({ top: 0, behavior: tenang ? "auto" : "smooth" });
    });
    cek();
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", pasangKeAtas); else pasangKeAtas();
}

// Reaksi: kursor mendekat → berkedip + menyapa/memiringkan kepala, disentuh/diklik → mematuk. Dipasang sekali per halaman.
if (typeof document !== "undefined" && !window.__pelatukHidup) {
  window.__pelatukHidup = true;
  const tenang = () => window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.addEventListener("pointerover", (e) => {
    const p = e.target.closest && e.target.closest("svg.pelatuk");
    if (!p || tenang() || p._lirik) return;
    p._lirik = true; setTimeout(() => (p._lirik = false), 700);
    picu(p, "anim-kedip", 450);                          // selalu berkedip saat didekati kursor
    if (p._sapa) return;
    p._sapa = true; setTimeout(() => (p._sapa = false), 4000);
    if (["fokus", "patuk"].includes(p.dataset.mood)) sementara(p, "ramah", 1800);   // menyapa sambil melambai
    else picu(p, "anim-sapa", 650);                                                   // memiringkan kepala
  });
  document.addEventListener("click", (e) => {
    const p = e.target.closest && e.target.closest("svg.pelatuk");
    if (p && !tenang()) {
      picu(p, "anim-patuk", 950);
      // anim-patuk: kepala maju 3 kali (0,3 dtk per patukan), paruh menyentuh batang di tengah tiap patukan.
      [0.15, 0.45, 0.75].forEach((w) => tok(w));
    }
  });
}
