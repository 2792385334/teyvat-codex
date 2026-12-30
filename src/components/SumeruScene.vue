<script setup>
const motes = [
  { x: 120, y: 420, r: 2.6, dur: 18, d: 0, dx: 40, dy: -70 },
  { x: 240, y: 360, r: 2, dur: 22, d: 5, dx: -30, dy: -60 },
  { x: 360, y: 470, r: 3, dur: 16, d: 9, dx: 36, dy: -80 },
  { x: 480, y: 330, r: 2.2, dur: 24, d: 3, dx: 30, dy: -50 },
  { x: 560, y: 400, r: 1.8, dur: 20, d: 12, dx: -24, dy: -70 },
  { x: 690, y: 430, r: 2.8, dur: 17, d: 7, dx: 42, dy: -60 },
  { x: 760, y: 300, r: 2, dur: 25, d: 15, dx: -34, dy: -50 },
  { x: 840, y: 380, r: 2.4, dur: 19, d: 2, dx: 30, dy: -78 },
  { x: 900, y: 260, r: 1.8, dur: 23, d: 11, dx: 26, dy: -44 },
  { x: 990, y: 320, r: 2.6, dur: 18, d: 6, dx: -30, dy: -62 },
  { x: 1060, y: 250, r: 2, dur: 21, d: 13, dx: 34, dy: -46 },
  { x: 1140, y: 400, r: 2.8, dur: 16, d: 8, dx: 38, dy: -72 },
  { x: 1230, y: 330, r: 2, dur: 24, d: 1, dx: -28, dy: -56 },
  { x: 1310, y: 440, r: 2.4, dur: 19, d: 10, dx: 32, dy: -66 },
  { x: 1380, y: 370, r: 1.8, dur: 22, d: 4, dx: -26, dy: -52 },
  { x: 650, y: 200, r: 2.2, dur: 26, d: 14, dx: 26, dy: -40 },
]

function moteStyle(m) {
  return {
    animationDuration: m.dur + 's',
    animationDelay: '-' + m.d + 's',
    '--dx': m.dx + 'px',
    '--dy': m.dy + 'px',
  }
}
</script>

<template>
  <svg class="scene" viewBox="0 0 1440 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <linearGradient id="sm-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#0a2421" />
        <stop offset="0.36" stop-color="#154638" />
        <stop offset="0.62" stop-color="#357a56" />
        <stop offset="0.82" stop-color="#8fb878" />
        <stop offset="1" stop-color="#e6d79c" />
      </linearGradient>
      <radialGradient id="sm-sun" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="#f7f2b4" stop-opacity="0.85" />
        <stop offset="0.42" stop-color="#d9e89a" stop-opacity="0.3" />
        <stop offset="1" stop-color="#c2dd8e" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="sm-water" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#5a9a6c" />
        <stop offset="0.3" stop-color="#2c6a52" />
        <stop offset="0.7" stop-color="#143a30" />
        <stop offset="1" stop-color="#0a201c" />
      </linearGradient>
    </defs>

    <!-- 天空与晨光 -->
    <rect width="1440" height="640" fill="url(#sm-sky)" />
    <circle cx="1010" cy="220" r="250" fill="url(#sm-sun)" />

    <!-- 远处雾山 -->
    <path
      d="M0 476 C 140 430 260 438 380 456 C 500 474 600 432 720 446 C 840 460 930 436 1040 448 C 1180 462 1300 434 1440 452 L 1440 520 L 0 520 Z"
      fill="#1c4a40"
      opacity="0.62"
    />
    <ellipse class="sm-mist" cx="620" cy="452" rx="520" ry="34" fill="#e3f0c8" opacity="0.14" />

    <!-- 巨树树冠 -->
    <g>
      <ellipse cx="990" cy="252" rx="230" ry="118" fill="#1c4f3c" />
      <ellipse cx="862" cy="232" rx="128" ry="82" fill="#256347" />
      <ellipse cx="1122" cy="226" rx="138" ry="84" fill="#256347" />
      <ellipse cx="990" cy="174" rx="160" ry="76" fill="#327a55" />
      <ellipse cx="952" cy="142" rx="112" ry="46" fill="#4c9a64" opacity="0.85" />
      <ellipse cx="1082" cy="170" rx="82" ry="36" fill="#58a96d" opacity="0.72" />
      <ellipse cx="850" cy="210" rx="56" ry="26" fill="#3c8a5d" opacity="0.7" />
    </g>

    <!-- 树干 -->
    <path
      d="M900 566 C 930 548 954 552 984 560 C 1010 552 1036 548 1076 566 Z"
      fill="#0f2e27"
    />
    <path
      d="M928 566 C 950 500 958 430 950 356 C 972 374 1010 376 1036 358 C 1030 430 1034 500 1054 566 Z"
      fill="#13382f"
    />
    <path
      d="M986 544 C 978 474 984 420 976 380"
      fill="none"
      stroke="#245a46"
      stroke-width="5"
      stroke-linecap="round"
      opacity="0.55"
    />

    <!-- 须弥城（依树而建的塔楼） -->
    <g>
      <!-- 教令院主殿 -->
      <rect x="798" y="446" width="76" height="116" fill="#1c493c" />
      <path d="M790 446 Q 836 396 882 446 Z" fill="#2f7058" />
      <path d="M836 410 V394" stroke="#f0d28a" stroke-width="1.6" stroke-linecap="round" />
      <g fill="#ffe4a0" opacity="0.88">
        <rect x="810" y="466" width="7" height="22" rx="3.5" />
        <rect x="826" y="466" width="7" height="22" rx="3.5" />
        <rect x="842" y="466" width="7" height="22" rx="3.5" />
        <rect x="858" y="466" width="7" height="22" rx="3.5" />
      </g>

      <!-- 左塔一 -->
      <rect x="874" y="424" width="32" height="138" fill="#1a4338" />
      <ellipse cx="890" cy="424" rx="18" ry="12" fill="#2e6f58" />
      <g fill="#ffe4a0" opacity="0.85">
        <rect x="885" y="446" width="6" height="16" rx="3" />
        <rect x="885" y="478" width="6" height="16" rx="3" />
        <rect x="885" y="510" width="6" height="16" rx="3" />
      </g>

      <!-- 中塔 -->
      <rect x="908" y="400" width="28" height="162" fill="#1e4c3f" />
      <ellipse cx="922" cy="400" rx="16" ry="11" fill="#33785e" />
      <path d="M922 388 V376" stroke="#f0d28a" stroke-width="1.4" stroke-linecap="round" />
      <g fill="#ffe4a0" opacity="0.85">
        <rect x="918" y="420" width="6" height="14" rx="3" />
        <rect x="918" y="452" width="6" height="14" rx="3" />
        <rect x="918" y="484" width="6" height="14" rx="3" />
      </g>

      <!-- 树间平台 -->
      <ellipse cx="1000" cy="474" rx="152" ry="15" fill="#173f35" />
      <path
        d="M862 468 C 910 478 970 480 1016 474 C 1060 468 1100 466 1138 470"
        fill="none"
        stroke="#3c7f62"
        stroke-width="2"
        opacity="0.6"
      />

      <!-- 右塔一 -->
      <rect x="1036" y="424" width="30" height="90" fill="#1b4539" />
      <ellipse cx="1051" cy="424" rx="17" ry="11" fill="#2f7058" />
      <g fill="#ffe4a0" opacity="0.85">
        <rect x="1047" y="444" width="6" height="14" rx="3" />
        <rect x="1047" y="474" width="6" height="14" rx="3" />
      </g>

      <!-- 右塔二 -->
      <rect x="1072" y="450" width="28" height="64" fill="#1a4136" />
      <ellipse cx="1086" cy="450" rx="16" ry="10" fill="#2c6b55" />
      <g fill="#ffe4a0" opacity="0.85">
        <rect x="1082" y="468" width="6" height="12" rx="3" />
        <rect x="1082" y="490" width="6" height="12" rx="3" />
      </g>

      <!-- 屋顶点缀 -->
      <g fill="#ffe4a0" opacity="0.7">
        <circle cx="808" cy="452" r="2.2" />
        <circle cx="866" cy="452" r="2.2" />
        <circle cx="934" cy="406" r="2" />
        <circle cx="1044" cy="430" r="2" />
      </g>
    </g>

    <!-- 水面 -->
    <rect x="0" y="504" width="1440" height="136" fill="url(#sm-water)" />

    <!-- 左侧沙海与赤王陵 -->
    <g>
      <path
        d="M0 500 C 110 462 220 462 330 476 C 440 490 540 462 660 486 L 660 540 C 560 552 420 548 300 548 C 180 548 80 554 0 560 Z"
        fill="#a8824c"
      />
      <path
        d="M0 540 C 120 518 250 524 380 540 C 470 550 550 546 640 536 L 640 580 L 0 600 Z"
        fill="#7c5c3b"
      />
      <!-- 赤王陵 -->
      <rect x="190" y="442" width="140" height="22" fill="#4a3c33" />
      <rect x="214" y="420" width="92" height="22" fill="#56463a" />
      <rect x="236" y="398" width="48" height="22" fill="#63513f" />
      <rect x="248" y="382" width="24" height="16" fill="#6e5a45" />
      <rect x="248" y="378" width="24" height="4" fill="#e0b26c" />
      <path d="M330 442 L330 464 L280 464 Z" fill="#d8ab6c" opacity="0.28" />
      <path d="M306 420 L306 442 L276 442 Z" fill="#d8ab6c" opacity="0.28" />
      <rect x="256" y="449" width="8" height="15" rx="3" fill="#231a14" />
      <ellipse cx="300" cy="472" rx="120" ry="8" fill="#3a2c20" opacity="0.25" />
    </g>

    <!-- 水面倒影 -->
    <g class="sm-reflect" stroke="#ffe3a0" stroke-linecap="round" opacity="0.2">
      <line x1="890" y1="536" x2="890" y2="584" stroke-width="3" />
      <line x1="922" y1="530" x2="922" y2="590" stroke-width="3" />
      <line x1="1052" y1="536" x2="1052" y2="576" stroke-width="2.6" />
      <line x1="1088" y1="540" x2="1088" y2="568" stroke-width="2.6" />
      <line x1="836" y1="540" x2="836" y2="578" stroke-width="2.6" />
    </g>

    <!-- 波纹 -->
    <g class="sm-ripples">
      <line x1="80" y1="566" x2="420" y2="566" />
      <line x1="700" y1="584" x2="980" y2="584" />
      <line x1="1060" y1="556" x2="1380" y2="556" />
      <line x1="240" y1="606" x2="660" y2="606" />
      <line x1="820" y1="620" x2="1240" y2="620" />
    </g>

    <!-- 前景叶影 -->
    <path d="M0 640 V556 C 56 546 112 564 152 592 C 184 600 206 620 226 640 Z" fill="#071a16" />
    <path d="M1440 640 V566 C 1382 554 1326 570 1288 598 C 1258 606 1238 624 1218 640 Z" fill="#071a16" />
    <path d="M60 566 C 96 540 132 540 152 560 C 122 560 96 566 60 566 Z" fill="#0b241e" />
    <path d="M1380 574 C 1346 550 1312 548 1290 566 C 1320 568 1348 574 1380 574 Z" fill="#0b241e" />

    <!-- 林间光尘 -->
    <g class="sm-motes">
      <circle
        v-for="(m, i) in motes"
        :key="i"
        class="sm-mote"
        :cx="m.x"
        :cy="m.y"
        :r="m.r"
        :style="moteStyle(m)"
        fill="#eaffa6"
      />
    </g>
  </svg>
</template>

<style scoped>
.sm-mote {
  opacity: 0;
  animation-name: sm-drift;
  animation-timing-function: ease-in-out;
  animation-iteration-count: infinite;
  will-change: transform, opacity;
}
@keyframes sm-drift {
  0% {
    transform: translate(0, 0);
    opacity: 0;
  }
  15% { opacity: 0.9; }
  50% { opacity: 0.5; }
  85% { opacity: 0.8; }
  100% {
    transform: translate(var(--dx, 30px), var(--dy, -60px));
    opacity: 0;
  }
}

.sm-mist {
  animation: sm-mist 70s ease-in-out infinite alternate;
}
@keyframes sm-mist {
  to { transform: translateX(40px); }
}

.sm-ripples line {
  stroke: #d9f0c0;
  stroke-width: 1.2;
  stroke-linecap: round;
  stroke-dasharray: 40 24 8 24;
  opacity: 0.24;
  animation: sm-ripple 22s linear infinite;
}
.sm-ripples line:nth-child(2) { animation-delay: -8s; }
.sm-ripples line:nth-child(3) { animation-delay: -14s; }
.sm-ripples line:nth-child(4) { animation-delay: -4s; }
.sm-ripples line:nth-child(5) { animation-delay: -11s; }
@keyframes sm-ripple {
  to { stroke-dashoffset: -96; }
}

@media (prefers-reduced-motion: reduce) {
  .sm-mote,
  .sm-mist,
  .sm-ripples line {
    animation: none;
  }
  .sm-mote {
    opacity: 0.75;
  }
}
</style>
