<script setup>
const stars = [
  [120, 60, 1.4], [260, 110, 1], [390, 44, 1.2], [520, 92, 1], [640, 50, 1.6],
  [760, 120, 1], [890, 60, 1.2], [1020, 100, 1], [1150, 46, 1.5], [1280, 96, 1],
  [1360, 50, 1.2], [180, 170, 0.9], [600, 160, 0.9], [1120, 170, 1],
]

const snow = [
  { x: 80, y: 40, r: 2.2, dur: 14, d: 0, dx: -24 },
  { x: 180, y: 120, r: 1.5, dur: 18, d: 4, dx: -18 },
  { x: 270, y: 30, r: 2.6, dur: 15, d: 8, dx: -28 },
  { x: 360, y: 90, r: 1.8, dur: 20, d: 2, dx: -20 },
  { x: 450, y: 150, r: 2.2, dur: 16, d: 11, dx: -26 },
  { x: 540, y: 40, r: 1.6, dur: 22, d: 6, dx: -16 },
  { x: 630, y: 110, r: 2.8, dur: 14, d: 13, dx: -30 },
  { x: 720, y: 60, r: 1.8, dur: 19, d: 3, dx: -22 },
  { x: 810, y: 130, r: 2.4, dur: 17, d: 9, dx: -24 },
  { x: 900, y: 30, r: 1.4, dur: 21, d: 1, dx: -18 },
  { x: 990, y: 100, r: 2.6, dur: 15, d: 7, dx: -28 },
  { x: 1080, y: 50, r: 1.8, dur: 18, d: 12, dx: -20 },
  { x: 1170, y: 140, r: 2.2, dur: 16, d: 5, dx: -26 },
  { x: 1260, y: 40, r: 1.6, dur: 20, d: 10, dx: -18 },
  { x: 1350, y: 110, r: 2.8, dur: 14, d: 15, dx: -30 },
  { x: 1400, y: 30, r: 1.8, dur: 19, d: 2, dx: -22 },
  { x: 310, y: 170, r: 1.6, dur: 17, d: 14, dx: -20 },
  { x: 680, y: 170, r: 2, dur: 18, d: 8, dx: -24 },
  { x: 1030, y: 180, r: 1.6, dur: 21, d: 16, dx: -16 },
  { x: 1300, y: 170, r: 2, dur: 16, d: 4, dx: -26 },
]

function snowStyle(s) {
  return {
    animationDuration: s.dur + 's',
    animationDelay: '-' + s.d + 's',
    '--dx': s.dx + 'px',
  }
}
</script>

<template>
  <svg class="scene" viewBox="0 0 1440 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <linearGradient id="sz-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#03101c" />
        <stop offset="0.34" stop-color="#082538" />
        <stop offset="0.62" stop-color="#123f58" />
        <stop offset="0.84" stop-color="#3b7f95" />
        <stop offset="1" stop-color="#9fd3dc" />
      </linearGradient>
      <linearGradient id="sz-aurora" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#63efc0" stop-opacity="0" />
        <stop offset="0.3" stop-color="#63efc0" stop-opacity="0.9" />
        <stop offset="0.6" stop-color="#7aa8ff" stop-opacity="0.85" />
        <stop offset="0.85" stop-color="#9b7cff" stop-opacity="0.6" />
        <stop offset="1" stop-color="#9b7cff" stop-opacity="0" />
      </linearGradient>
      <radialGradient id="sz-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="#bff6ff" stop-opacity="0.85" />
        <stop offset="0.45" stop-color="#7fd8e0" stop-opacity="0.3" />
        <stop offset="1" stop-color="#7fd8e0" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="sz-ice" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#63a0b4" />
        <stop offset="0.32" stop-color="#1d5068" />
        <stop offset="0.72" stop-color="#0c2a3e" />
        <stop offset="1" stop-color="#061826" />
      </linearGradient>
    </defs>

    <!-- 夜空 -->
    <rect width="1440" height="640" fill="url(#sz-sky)" />
    <g fill="#eaf7ff">
      <circle v-for="(s, i) in stars" :key="i" :cx="s[0]" :cy="s[1]" :r="s[2]" :opacity="0.35 + (i % 3) * 0.15" />
    </g>

    <!-- 极光 -->
    <g class="sz-aurora">
      <path
        d="M-40 210 C 220 90 460 220 720 130 C 960 48 1200 170 1480 80"
        fill="none"
        stroke="url(#sz-aurora)"
        stroke-width="54"
        stroke-linecap="round"
        opacity="0.24"
      />
      <path
        d="M-40 210 C 220 90 460 220 720 130 C 960 48 1200 170 1480 80"
        fill="none"
        stroke="url(#sz-aurora)"
        stroke-width="8"
        stroke-linecap="round"
        opacity="0.55"
      />
    </g>
    <g class="sz-aurora a2">
      <path
        d="M-60 280 C 200 170 440 290 700 210 C 960 130 1220 240 1500 160"
        fill="none"
        stroke="url(#sz-aurora)"
        stroke-width="38"
        stroke-linecap="round"
        opacity="0.16"
      />
      <path
        d="M-60 280 C 200 170 440 290 700 210 C 960 130 1220 240 1500 160"
        fill="none"
        stroke="url(#sz-aurora)"
        stroke-width="5"
        stroke-linecap="round"
        opacity="0.34"
      />
    </g>

    <!-- 雪山 -->
    <path
      d="M0 474 L 140 352 L 250 432 L 380 302 L 520 432 L 660 342 L 800 454 L 940 362 L 1080 450 L 1220 350 L 1340 432 L 1440 382 L 1440 500 L 0 500 Z"
      fill="#1b465e"
      opacity="0.85"
    />
    <g fill="#cfeef5" opacity="0.5">
      <path d="M380 302 L 408 330 L 392 344 L 380 330 L 368 346 L 352 330 Z" />
      <path d="M940 362 L 964 388 L 950 398 L 940 384 L 930 400 L 916 386 Z" />
      <path d="M1220 350 L 1244 378 L 1230 390 L 1220 376 L 1208 392 L 1194 376 Z" />
      <path d="M140 352 L 162 378 L 150 388 L 140 376 L 130 390 L 118 376 Z" />
    </g>

    <!-- 至冬宫 -->
    <g>
      <circle cx="979" cy="168" r="90" fill="url(#sz-glow)" />
      <rect x="816" y="468" width="328" height="18" fill="#0e2c41" />
      <rect x="918" y="380" width="122" height="94" fill="#123850" />
      <rect x="962" y="250" width="34" height="130" fill="#143c56" />
      <path d="M958 250 L 979 158 L 1000 250 Z" fill="#1c4f6d" />
      <path d="M979 158 V132" stroke="#bff6ff" stroke-width="1.8" stroke-linecap="round" />
      <path d="M972 146 H 986 M 979 138 V 152" stroke="#bff6ff" stroke-width="1.4" stroke-linecap="round" opacity="0.8" />

      <!-- 侧塔 -->
      <rect x="880" y="346" width="32" height="130" fill="#123955" />
      <path d="M880 348 C 880 324 896 316 896 300 C 896 316 912 324 912 348 Z" fill="#1e5270" />
      <path d="M896 300 V276" stroke="#cfeef5" stroke-width="1.4" stroke-linecap="round" />
      <rect x="1050" y="346" width="32" height="130" fill="#123955" />
      <path d="M1050 348 C 1050 324 1066 316 1066 300 C 1066 316 1082 324 1082 348 Z" fill="#1e5270" />
      <path d="M1066 300 V276" stroke="#cfeef5" stroke-width="1.4" stroke-linecap="round" />

      <!-- 远侧尖塔 -->
      <path d="M848 472 V352 L 858 322 L 868 352 V472 Z" fill="#10324a" />
      <path d="M1092 472 V356 L 1102 326 L 1112 356 V472 Z" fill="#10324a" />

      <!-- 灯光 -->
      <g fill="#a9efff" opacity="0.9">
        <rect x="972" y="278" width="8" height="22" rx="4" />
        <rect x="972" y="314" width="8" height="16" rx="4" />
        <rect x="892" y="390" width="7" height="18" rx="3.5" />
        <rect x="1062" y="390" width="7" height="18" rx="3.5" />
        <rect x="930" y="404" width="8" height="20" rx="4" />
        <rect x="1020" y="404" width="8" height="20" rx="4" />
        <path d="M968 448 V428 A 11 11 0 0 1 990 428 V448 Z" />
      </g>
      <g fill="#ffd98a" opacity="0.8">
        <rect x="948" y="410" width="7" height="16" rx="3" />
        <rect x="1002" y="410" width="7" height="16" rx="3" />
        <rect x="892" y="426" width="7" height="14" rx="3" />
        <rect x="1062" y="426" width="7" height="14" rx="3" />
      </g>
    </g>

    <!-- 冰湖 -->
    <rect x="0" y="486" width="1440" height="154" fill="url(#sz-ice)" />

    <!-- 宫殿倒影 -->
    <g class="sz-reflect" stroke="#bfe9f4" stroke-linecap="round" opacity="0.22">
      <line x1="979" y1="520" x2="979" y2="626" stroke-width="4" />
      <line x1="936" y1="516" x2="936" y2="580" stroke-width="3" />
      <line x1="1022" y1="516" x2="1022" y2="580" stroke-width="3" />
      <line x1="896" y1="514" x2="896" y2="556" stroke-width="2.6" />
      <line x1="1066" y1="514" x2="1066" y2="556" stroke-width="2.6" />
      <line x1="854" y1="512" x2="854" y2="540" stroke-width="2.2" />
      <line x1="1104" y1="512" x2="1104" y2="540" stroke-width="2.2" />
    </g>

    <!-- 冰裂纹 -->
    <g class="sz-cracks" fill="none" stroke="#d5f1f7" stroke-linecap="round" stroke-width="1.3" opacity="0.28">
      <path d="M110 574 L 210 552 L 300 568 L 392 554" />
      <path d="M210 552 L 246 536" />
      <path d="M720 604 L 812 586 L 884 602 L 968 588" />
      <path d="M812 586 L 846 572" />
      <path d="M1090 566 L 1186 550 L 1272 568 L 1360 552" />
      <path d="M1186 550 L 1220 536" />
    </g>

    <!-- 浮冰 -->
    <g fill="#bfe3ea" opacity="0.22">
      <path d="M180 616 L 292 604 L 356 618 L 268 630 Z" />
      <path d="M980 622 L 1086 608 L 1152 624 L 1046 634 Z" />
      <path d="M540 630 L 606 622 L 650 632 L 580 638 Z" />
      <path d="M1310 610 L 1360 602 L 1400 614 L 1348 620 Z" />
    </g>

    <!-- 冰面波光 -->
    <g class="sz-ripples">
      <line x1="60" y1="536" x2="380" y2="536" />
      <line x1="430" y1="556" x2="760" y2="556" />
      <line x1="1130" y1="540" x2="1390" y2="540" />
      <line x1="180" y1="600" x2="560" y2="600" />
    </g>

    <!-- 前景雪岸 -->
    <path d="M0 640 V600 C 70 586 132 594 184 614 C 122 622 60 630 0 640 Z" fill="#05141f" />
    <path d="M1440 640 V604 C 1380 590 1322 598 1286 618 C 1334 624 1390 632 1440 640 Z" fill="#05141f" />

    <!-- 落雪 -->
    <g class="sz-snow">
      <circle v-for="(s, i) in snow" :key="i" class="sz-flake" :cx="s.x" :cy="s.y" :r="s.r" :style="snowStyle(s)" fill="#eaf7ff" />
    </g>
  </svg>
</template>

<style scoped>
.sz-aurora {
  animation: sz-aurora 26s ease-in-out infinite alternate;
}
.sz-aurora.a2 {
  animation-duration: 34s;
  animation-direction: alternate-reverse;
}
@keyframes sz-aurora {
  from { transform: translateX(-24px) scaleY(1); opacity: 0.85; }
  to { transform: translateX(28px) scaleY(1.1); opacity: 1; }
}

.sz-ripples line {
  stroke: #d5f1f7;
  stroke-width: 1.2;
  stroke-linecap: round;
  stroke-dasharray: 40 24 8 24;
  opacity: 0.22;
  animation: sz-ripple 22s linear infinite;
}
.sz-ripples line:nth-child(2) { animation-delay: -6s; }
.sz-ripples line:nth-child(3) { animation-delay: -13s; }
.sz-ripples line:nth-child(4) { animation-delay: -3s; }
@keyframes sz-ripple {
  to { stroke-dashoffset: -96; }
}

.sz-flake {
  opacity: 0;
  animation-name: sz-fall;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
  will-change: transform, opacity;
}
@keyframes sz-fall {
  0% {
    transform: translate(0, 0);
    opacity: 0;
  }
  12% { opacity: 0.85; }
  80% { opacity: 0.7; }
  100% {
    transform: translate(var(--dx, -20px), 210px);
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .sz-aurora,
  .sz-ripples line,
  .sz-flake {
    animation: none;
  }
  .sz-flake {
    opacity: 0.6;
  }
}
</style>
