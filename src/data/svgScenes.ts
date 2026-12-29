import type { InteractiveHotspot, MoodLighting, SceneAnimation, ScenePreset } from '../types/game';

interface SceneTemplateParams {
  preset: ScenePreset;
  judul: string;
  lokasi: string;
  mood: MoodLighting;
  hotspots: InteractiveHotspot[];
}

export function buildInteractiveSvg(preset: ScenePreset, mood: MoodLighting): string {
  switch (preset) {
    case 'UPACARA_ISTANA':
      return `<svg viewBox="0 0 800 320" width="100%" xmlns="http://www.w3.org/2000/svg">
  <style>
    @keyframes flagWave { 0%,100% { transform: skewY(0deg) scaleX(1); } 50% { transform: skewY(-2.5deg) scaleX(0.97); } }
    @keyframes starGlow { 0%,100% { opacity: 0.72; } 50% { opacity: 1; } }
    @keyframes sunRay { 0%,100% { opacity: 0.14; } 50% { opacity: 0.28; } }
    #bendera_pusaka { transform-origin: 400px 44px; animation: flagWave 3.6s ease-in-out infinite; }
    #bintang_pangkat { animation: starGlow 2.4s ease-in-out infinite; }
    #sorot_cahaya { animation: sunRay 4.5s ease-in-out infinite; }
  </style>
  <defs>
    <linearGradient id="skyUpacara" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#192836" />
      <stop offset="55%" stop-color="#2c3e4c" />
      <stop offset="100%" stop-color="#60533c" />
    </linearGradient>
    <linearGradient id="palaceStone" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#e5e1d5" />
      <stop offset="100%" stop-color="#b5afa0" />
    </linearGradient>
  </defs>
  <rect width="800" height="320" fill="url(#skyUpacara)" />
  <polygon id="sorot_cahaya" points="400,10 180,260 620,260" fill="#f3d478" opacity="0.2" />
  <rect x="130" y="105" width="540" height="145" fill="#232b28" opacity="0.85" />
  <rect x="170" y="115" width="460" height="125" fill="url(#palaceStone)" opacity="0.26" />
  <g fill="#d9d3c3" opacity="0.45">
    <rect x="200" y="122" width="16" height="118" />
    <rect x="255" y="122" width="16" height="118" />
    <rect x="310" y="122" width="16" height="118" />
    <rect x="474" y="122" width="16" height="118" />
    <rect x="529" y="122" width="16" height="118" />
    <rect x="584" y="122" width="16" height="118" />
  </g>
  <rect x="0" y="245" width="800" height="75" fill="#181f1c" />
  <line x1="0" y1="245" x2="800" y2="245" stroke="#c8a24b" stroke-width="1.5" opacity="0.65" />
  <rect x="397" y="34" width="5" height="211" fill="#d4b05c" />
  <g id="bendera_pusaka">
    <rect x="402" y="38" width="92" height="26" fill="#c92a2a" />
    <rect x="402" y="64" width="92" height="26" fill="#f1f3f5" />
  </g>
  <g id="barisan_perwira" fill="#0d1210" stroke="#c8a24b" stroke-width="0.6" stroke-opacity="0.45">
    <rect x="120" y="212" width="18" height="46" rx="3" />
    <circle cx="129" cy="202" r="7" />
    <rect x="155" y="212" width="18" height="46" rx="3" />
    <circle cx="164" cy="202" r="7" />
    <rect x="190" y="212" width="18" height="46" rx="3" />
    <circle cx="199" cy="202" r="7" />
    <rect x="592" y="212" width="18" height="46" rx="3" />
    <circle cx="601" cy="202" r="7" />
    <rect x="627" y="212" width="18" height="46" rx="3" />
    <circle cx="636" cy="202" r="7" />
    <rect x="662" y="212" width="18" height="46" rx="3" />
    <circle cx="671" cy="202" r="7" />
  </g>
  <g id="bintang_pangkat" transform="translate(352, 165)">
    <rect x="0" y="0" width="96" height="48" rx="6" fill="#17201c" stroke="#c8a24b" stroke-width="1.5" />
    <polygon points="24,14 27,21 35,21 29,26 31,34 24,29 17,34 19,26 13,21 21,21" fill="#e6c367" />
    <polygon points="48,14 51,21 59,21 53,26 55,34 48,29 41,34 43,26 37,21 45,21" fill="#e6c367" />
    <polygon points="72,14 75,21 83,21 77,26 79,34 72,29 65,34 67,26 61,21 69,21" fill="#e6c367" />
  </g>
</svg>`;

    case 'LAPANGAN_HUTAN':
      return `<svg viewBox="0 0 800 320" width="100%" xmlns="http://www.w3.org/2000/svg">
  <style>
    @keyframes mistDrift { 0%,100% { transform: translateX(-18px); opacity: 0.22; } 50% { transform: translateX(18px); opacity: 0.42; } }
    @keyframes radarSweep { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
    @keyframes treeSway { 0%,100% { transform: skewX(0deg); } 50% { transform: skewX(1.8deg); } }
    #kabut_hutan { animation: mistDrift 6s ease-in-out infinite; }
    #radar_sapuan { transform-origin: 675px 100px; animation: radarSweep 4.2s linear infinite; }
    #kanopi_hutan { transform-origin: 400px 300px; animation: treeSway 4.8s ease-in-out infinite; }
  </style>
  <rect width="800" height="320" fill="${mood === 'hujan_badai' ? '#0c1518' : '#0a1410'}" />
  <path d="M0 190 Q180 120 380 175 T800 160 L800 320 L0 320 Z" fill="#13211a" />
  <g id="kanopi_hutan" fill="#0d1913">
    <polygon points="40,290 95,120 150,290" />
    <polygon points="120,295 190,105 260,295" />
    <polygon points="240,300 310,145 380,300" />
    <polygon points="520,295 595,115 670,295" />
    <polygon points="620,300 705,130 790,300" />
  </g>
  <rect id="kabut_hutan" x="-40" y="185" width="880" height="55" fill="#7fa394" opacity="0.24" />
  <g id="patroli_lapangan" fill="#1d2c24" stroke="#7da38a" stroke-width="0.9">
    <path d="M310 250 L328 212 L344 212 L354 250 Z" />
    <circle cx="336" cy="202" r="7" />
    <path d="M372 254 L388 218 L404 218 L414 254 Z" />
    <circle cx="396" cy="208" r="7" />
    <line x1="340" y1="224" x2="368" y2="206" stroke="#c8a24b" stroke-width="1.4" />
  </g>
  <g id="peta_radar">
    <circle cx="675" cy="100" r="52" fill="#0d1b15" stroke="#c8a24b" stroke-width="1.3" opacity="0.88" />
    <circle cx="675" cy="100" r="32" fill="none" stroke="#4f7c63" stroke-width="0.9" />
    <circle cx="675" cy="100" r="14" fill="none" stroke="#4f7c63" stroke-width="0.9" />
    <line x1="623" y1="100" x2="727" y2="100" stroke="#4f7c63" stroke-width="0.7" />
    <line x1="675" y1="48" x2="675" y2="152" stroke="#4f7c63" stroke-width="0.7" />
    <line id="radar_sapuan" x1="675" y1="100" x2="675" y2="48" stroke="#6ee7b7" stroke-width="2" />
    <circle cx="696" cy="84" r="3.5" fill="#f59e0b" />
  </g>
</svg>`;

    case 'RUANG_ATASAN':
      return `<svg viewBox="0 0 800 320" width="100%" xmlns="http://www.w3.org/2000/svg">
  <style>
    @keyframes lampPulse { 0%,100% { opacity: 0.55; } 50% { opacity: 0.95; } }
    @keyframes screenScan { 0%,100% { transform: translateY(0px); } 50% { transform: translateY(14px); } }
    #lampu_komando { animation: lampPulse 3s ease-in-out infinite; }
    #garis_peta { animation: screenScan 3.2s ease-in-out infinite; }
  </style>
  <rect width="800" height="320" fill="#131816" />
  <rect x="60" y="34" width="680" height="205" fill="#1b221f" stroke="#35403b" stroke-width="1.5" />
  <g id="peta_situasi">
    <rect x="230" y="54" width="340" height="126" rx="4" fill="#0d1412" stroke="#c8a24b" stroke-width="1.3" />
    <path d="M258 128 Q315 88 370 112 T485 95 T548 135" fill="none" stroke="#5aa984" stroke-width="2" />
    <line id="garis_peta" x1="242" y1="74" x2="558" y2="74" stroke="#c8a24b" stroke-width="1" opacity="0.55" />
    <circle cx="335" cy="108" r="4.5" fill="#e6c367" />
    <circle cx="468" cy="104" r="4.5" fill="#d9534f" />
  </g>
  <g id="berkas_intel">
    <rect x="165" y="218" width="470" height="58" rx="4" fill="#2a2219" stroke="#6f5838" stroke-width="1.2" />
    <rect x="330" y="228" width="90" height="36" rx="2" fill="#e3decb" />
    <line x1="342" y1="238" x2="408" y2="238" stroke="#474237" stroke-width="2" />
    <line x1="342" y1="248" x2="395" y2="248" stroke="#474237" stroke-width="1.5" />
    <rect x="445" y="232" width="46" height="28" rx="2" fill="#8f2929" />
  </g>
  <g id="lampu_komando">
    <circle cx="118" cy="78" r="10" fill="#c8a24b" />
    <circle cx="682" cy="78" r="10" fill="#c8a24b" />
  </g>
</svg>`;

    case 'ISTANA_PRESIDEN':
      return `<svg viewBox="0 0 800 320" width="100%" xmlns="http://www.w3.org/2000/svg">
  <style>
    @keyframes podiumGlow { 0%,100% { opacity: 0.35; } 50% { opacity: 0.72; } }
    @keyframes nodeBlink { 0%,100% { opacity: 0.4; } 50% { opacity: 1; } }
    #cahaya_sidang { animation: podiumGlow 3.5s ease-in-out infinite; }
    #titik_nusantara { animation: nodeBlink 2s ease-in-out infinite; }
  </style>
  <rect width="800" height="320" fill="#171b22" />
  <rect x="85" y="32" width="630" height="225" fill="#1f252e" stroke="#c8a24b" stroke-width="1" stroke-opacity="0.4" />
  <ellipse id="cahaya_sidang" cx="400" cy="70" rx="230" ry="38" fill="#e6c367" opacity="0.22" />
  <g id="draf_kebijakan" transform="translate(215, 76)">
    <rect x="0" y="0" width="370" height="122" rx="4" fill="#10151d" stroke="#c8a24b" stroke-width="1.4" />
    <path d="M38 66 Q95 44 148 64 T245 56 T334 72" fill="none" stroke="#c8a24b" stroke-width="2.2" />
    <g id="titik_nusantara" fill="#6ee7b7">
      <circle cx="62" cy="58" r="4" />
      <circle cx="152" cy="64" r="4" />
      <circle cx="242" cy="56" r="4" />
      <circle cx="322" cy="68" r="4" />
    </g>
  </g>
  <g id="meja_kabinet">
    <path d="M120 255 L680 255 L740 315 L60 315 Z" fill="#2c221b" stroke="#c8a24b" stroke-width="1.2" />
    <rect x="355" y="266" width="90" height="26" rx="2" fill="#e6dec8" />
  </g>
</svg>`;

    case 'DAERAH_KONFLIK':
      return `<svg viewBox="0 0 800 320" width="100%" xmlns="http://www.w3.org/2000/svg">
  <style>
    @keyframes sirenPulse { 0%,100% { opacity: 0.25; } 50% { opacity: 0.92; } }
    @keyframes smokeRise { 0% { transform: translateY(0px); opacity: 0.45; } 100% { transform: translateY(-28px); opacity: 0.1; } }
    #suar_siaga { animation: sirenPulse 1.4s ease-in-out infinite; }
    #asap_sektor { animation: smokeRise 3.5s ease-out infinite; }
  </style>
  <rect width="800" height="320" fill="#1d1112" />
  <circle id="suar_siaga" cx="655" cy="76" r="44" fill="#e03131" opacity="0.5" />
  <polygon points="0,235 160,150 320,210 510,140 700,205 800,170 800,320 0,320" fill="#291a1b" />
  <g id="asap_sektor" fill="#6e6565" opacity="0.45">
    <circle cx="220" cy="185" r="24" />
    <circle cx="245" cy="164" r="20" />
    <circle cx="268" cy="148" r="16" />
  </g>
  <g id="barikade_tempur" stroke="#c8a24b" stroke-width="1.3">
    <rect x="130" y="236" width="540" height="24" fill="#181212" />
    <line x1="160" y1="224" x2="210" y2="270" />
    <line x1="210" y1="224" x2="160" y2="270" />
    <line x1="590" y1="224" x2="640" y2="270" />
    <line x1="640" y1="224" x2="590" y2="270" />
  </g>
  <g id="titik_taktis" fill="none" stroke="#f59f00" stroke-width="1.6">
    <circle cx="400" cy="155" r="26" />
    <line x1="400" y1="120" x2="400" y2="190" />
    <line x1="365" y1="155" x2="435" y2="155" />
  </g>
</svg>`;

    case 'BENCANA_ALAM':
      return `<svg viewBox="0 0 800 320" width="100%" xmlns="http://www.w3.org/2000/svg">
  <style>
    @keyframes rainFall { 0% { transform: translateY(-16px); } 100% { transform: translateY(16px); } }
    @keyframes waveShift { 0%,100% { transform: translateX(0px); } 50% { transform: translateX(14px); } }
    @keyframes heliHover { 0%,100% { transform: translateY(0px); } 50% { transform: translateY(-6px); } }
    #hujan_deras { animation: rainFall 0.75s linear infinite; }
    #gelombang_air { animation: waveShift 2.8s ease-in-out infinite; }
    #tim_evakuasi { animation: heliHover 2.6s ease-in-out infinite; }
  </style>
  <rect width="800" height="320" fill="#111b21" />
  <g id="hujan_deras" stroke="#7fb3d5" stroke-width="1.2" opacity="0.45">
    <line x1="90" y1="20" x2="76" y2="70" />
    <line x1="180" y1="45" x2="166" y2="95" />
    <line x1="290" y1="15" x2="276" y2="65" />
    <line x1="420" y1="38" x2="406" y2="88" />
    <line x1="560" y1="22" x2="546" y2="72" />
    <line x1="690" y1="40" x2="676" y2="90" />
  </g>
  <g id="tim_evakuasi">
    <ellipse cx="400" cy="108" rx="44" ry="15" fill="#2c3a40" stroke="#c8a24b" stroke-width="1.4" />
    <line x1="330" y1="88" x2="470" y2="88" stroke="#e6c367" stroke-width="2.5" />
    <line x1="400" y1="88" x2="400" y2="96" stroke="#c8a24b" stroke-width="2" />
    <circle cx="400" cy="126" r="4" fill="#f59f00" />
  </g>
  <g id="gelombang_air">
    <path d="M-20 238 Q60 220 140 238 T300 238 T460 238 T620 238 T780 238 L820 320 L-20 320 Z" fill="#1d3d4f" />
    <path d="M-20 264 Q70 248 160 264 T340 264 T520 264 T700 264 L820 320 L-20 320 Z" fill="#152c3a" />
  </g>
  <g id="posko_evakuasi" transform="translate(540, 178)">
    <polygon points="0,48 52,10 104,48" fill="#2f3f36" stroke="#c8a24b" stroke-width="1.2" />
    <rect x="12" y="48" width="80" height="22" fill="#202b25" />
    <rect x="44" y="25" width="16" height="16" fill="#d9534f" />
  </g>
</svg>`;
  }
}

export function createSceneAnimation(params: SceneTemplateParams): SceneAnimation {
  return {
    scene_preset: params.preset,
    judul_adegan: params.judul,
    lokasi_visual: params.lokasi,
    mood_lighting: params.mood,
    interactive_hotspots: params.hotspots,
    svg_html_snippet: buildInteractiveSvg(params.preset, params.mood),
  };
}
