// Tanggal ujian dan rencana belajar per fase menuju UPKP. UPKP 2027: 15 November 2027 (dari pengguna, 22 Des 2026).
// Bila nanti ada beberapa pilihan tanggal, tambahkan ke PILIHAN_TGL; tombol pilihan tanggal hanya tampil bila pilihannya lebih dari satu.
import { kirimTgl } from "./sinkron.js";
export const TGL_UPKP = "2027-11-15";
export const PILIHAN_TGL = [[TGL_UPKP, "Sen, 15 Nov 2027"]];
export const KUNCI_TGL = "whetio:psikotes:tgl";
// Tanggal tersimpan yang bukan pilihan saat ini (mis. tanggal psikotes 2026) diganti tanggal UPKP 2027.
export function tglUjian() { let t = null; try { t = localStorage.getItem(KUNCI_TGL); } catch (e) {} return PILIHAN_TGL.some(([v]) => v === t) ? t : PILIHAN_TGL[0][0]; }
export function setTglUjian(t) { try { localStorage.setItem(KUNCI_TGL, t); } catch (e) {} kirimTgl(t); }
export function sisaHari(t, dari = new Date()) {
  if (!t) return null;
  const [y, m, d] = t.split("-").map(Number);
  const a = new Date(dari.getFullYear(), dari.getMonth(), dari.getDate());
  return Math.round((new Date(y, m - 1, d) - a) / 864e5);
}
export const BULAN = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
// Label singkat untuk kartu program: "H-328 · 15 Nov 2027".
export function statusUpkp() { const h = sisaHari(TGL_UPKP); return h > 0 ? `H-${h} · 15 Nov 2027` : h === 0 ? "Hari ini UPKP" : "UPKP 2027 sudah lewat"; }
export function teksTgl(t) { const [y, m, d] = t.split("-").map(Number); return `${d} ${BULAN[m - 1]} ${y}`; }

export function fase(h) {
  if (h == null) return null;
  if (h < 0) return { id: "lewat", judul: "Psikotes sudah lewat", tugas: ["Semoga hasilnya baik! Situs tetap bisa dipakai untuk latihan."] };
  if (h === 0) return { id: "h", judul: "Hari H", tugas: ["Sarapan, datang lebih awal, cek perangkat.", "Subtes kognitif: amankan soal mudah, selalu pilih jawaban sebelum waktu habis.", "Subtes kepribadian: tenang, konsisten, jangan ubah jawaban."] };
  if (h === 1) return { id: "istirahat", judul: "Fase 4 · Istirahat (H-1)", tugas: ["Tidak ada simulasi penuh. Cukup satu drill Visual Matching ringan (tempo 100%).", "Baca ulang strategi hari H dan panduan kepribadian.", "Tidur cukup — psikotes butuh otak yang segar."] };
  if (h === 2) return { id: "gladi", judul: "Fase 3 · Gladi (H-2)", tugas: ["Simulasi penuh paket hari ini, berurutan dan berwaktu tanpa jeda panjang.", "Buka pembahasan semua soal yang salah/kosong.", "Catat 3 jebakan yang masih sering mengecoh."] };
  if (h <= 7) return { id: "tempo", judul: "Fase 2 · Kejar tempo", tugas: ["Pagi: simulasi penuh paket hari ini (mode berwaktu).", "Sore: drill tempo 100% → 80% untuk dua subtes terlemah (lihat “Fokus hari ini”).", "Visual Matching & Block Pattern: drill tempo 2× sehari, 5 menit saja."] };
  return { id: "teknik", judul: "Fase 1 · Kenali & benahi teknik", tugas: ["Kerjakan paket hari ini sebagai diagnostik (subtes baru boleh mode latihan dulu).", "Baca pembahasan sampai paham pola jebakannya.", "Drill mode latihan untuk dua subtes terlemah, lalu satu drill tempo 150%."] };
}
