// Si Pelatuk menghadap depan (pose baru, warna sama dengan maskot samping di merek.js).
// mood: "fokus" | "senyum" | "lambai" (sayap kanan terangkat) | "heran" (alis miring + tanda tanya ditangani pemanggil)
export function pelatukDepan(mood = "fokus") {
  const mata = mood === "senyum"
    ? `<path d="M76 66 q8 -9 16 0 M108 66 q8 -9 16 0" stroke="#141A22" stroke-width="4.5" fill="none" stroke-linecap="round"/>`
    : `<circle cx="84" cy="64" r="7.5" fill="#141A22"/><circle cx="116" cy="64" r="7.5" fill="#141A22"/><circle cx="86.5" cy="61.5" r="2.6" fill="#fff"/><circle cx="118.5" cy="61.5" r="2.6" fill="#fff"/>`;
  const alis = mood === "heran" ? `<path d="M74 50 L92 54 M110 52 L127 46" stroke="#141A22" stroke-width="4" stroke-linecap="round"/>` : "";
  const sayapKanan = mood === "lambai"
    ? `<path d="M146 118 q30 -34 22 -66 q-20 10 -30 44 z" fill="#1E252E"/><g fill="#fff" opacity=".9"><circle cx="156" cy="82" r="3"/><circle cx="150" cy="96" r="2.6"/></g>`
    : `<path d="M152 108 q14 40 -6 74 q-20 -14 -18 -48 q2 -18 24 -26 z" fill="#1E252E"/><path d="M148 116 q-10 4 -14 14" stroke="#F4F1EA" stroke-width="5" stroke-linecap="round" fill="none"/><g fill="#fff" opacity=".9"><circle cx="145" cy="142" r="3.2"/><circle cx="138" cy="156" r="3"/><circle cx="144" cy="168" r="2.6"/></g>`;
  return `<svg class="pelatuk-depan" viewBox="0 0 200 230" role="img" aria-label="Si Pelatuk, maskot Whetio, menghadap depan">
  <path d="M84 196 l-14 30 l16 -6 l14 10 l14 -10 l16 6 l-14 -30 z" fill="#1E252E"/>
  <ellipse cx="100" cy="146" rx="54" ry="62" fill="#2B3440"/>
  <ellipse cx="100" cy="152" rx="31" ry="42" fill="#F4F1EA"/>
  <path d="M84 186 q16 14 32 0 q-4 14 -16 16 q-12 -2 -16 -16 z" fill="#D64534"/>
  <path d="M48 108 q-14 40 6 74 q20 -14 18 -48 q-2 -18 -24 -26 z" fill="#1E252E"/><path d="M52 116 q10 4 14 14" stroke="#F4F1EA" stroke-width="5" stroke-linecap="round" fill="none"/><g fill="#fff" opacity=".9"><circle cx="55" cy="142" r="3.2"/><circle cx="62" cy="156" r="3"/><circle cx="56" cy="168" r="2.6"/></g>
  ${sayapKanan}
  <g fill="none" stroke="#E8891C" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><path d="M86 204 v14 M86 218 l-8 6 M86 218 l8 6"/><path d="M114 204 v14 M114 218 l-8 6 M114 218 l8 6"/></g>
  <circle cx="100" cy="70" r="44" fill="#2B3440"/>
  <path d="M70 44 q8 -24 32 -26 q20 1 28 18 l12 -10 l-4 18 q-34 -12 -68 0 z" fill="#D64534"/>
  <path d="M60 84 q40 16 80 0" stroke="#F4F1EA" stroke-width="8" stroke-linecap="round" fill="none"/>
  <ellipse cx="72" cy="80" rx="7" ry="4" fill="#F28B9A" opacity="${mood === "senyum" || mood === "lambai" ? ".6" : "0"}"/><ellipse cx="128" cy="80" rx="7" ry="4" fill="#F28B9A" opacity="${mood === "senyum" || mood === "lambai" ? ".6" : "0"}"/>
  ${mata}${alis}
  <path d="M91 75 L100 69 L109 75 L100 108 Z" fill="#C9CFD6" stroke="#141A22" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M100 70 L100 106" stroke="#141A22" stroke-width="1.6" opacity=".45"/>
</svg>`;
}
