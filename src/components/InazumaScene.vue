<script setup>
const petals = [
  { x: 120, y: 40, s: 1, dur: 14, d: 0, dx: -60 },
  { x: 260, y: 90, s: 0.8, dur: 17, d: 4, dx: -90 },
  { x: 420, y: 30, s: 0.9, dur: 15, d: 8, dx: -70 },
  { x: 600, y: 70, s: 0.7, dur: 19, d: 2, dx: -110 },
  { x: 760, y: 20, s: 1, dur: 16, d: 10, dx: -80 },
  { x: 930, y: 60, s: 0.75, dur: 18, d: 6, dx: -60 },
  { x: 1110, y: 30, s: 0.9, dur: 14, d: 12, dx: -100 },
  { x: 1290, y: 80, s: 0.8, dur: 20, d: 3, dx: -70 },
  { x: 1380, y: 30, s: 0.7, dur: 16, d: 9, dx: -90 },
  { x: 180, y: 150, s: 0.65, dur: 21, d: 13, dx: -50 },
  { x: 520, y: 130, s: 0.75, dur: 18, d: 5, dx: -100 },
  { x: 860, y: 140, s: 0.6, dur: 22, d: 15, dx: -80 },
]

function petalStyle(p) {
  return {
    animationDuration: p.dur + 's',
    animationDelay: '-' + p.d + 's',
    '--dx': p.dx + 'px',
  }
}
</script>

<template>
  <svg class="scene" viewBox="0 0 1440 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <linearGradient id="iz-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#0c0922" />
        <stop offset="0.38" stop-color="#241848" />
        <stop offset="0.68" stop-color="#4b2670" />
        <stop offset="0.88" stop-color="#8d3f88" />
        <stop offset="1" stop-color="#c0699f" />
      </linearGradient>
      <radialGradient id="iz-moon-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="#f1dcff" stop-opacity="0.85" />
        <stop offset="0.42" stop-color="#d7b4ff" stop-opacity="0.32" />
        <stop offset="1" stop-color="#c79cff" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="iz-sea" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#8a4a8f" />
        <stop offset="0.25" stop-color="#402a6e" />
        <stop offset="0.62" stop-color="#201848" />
        <stop offset="1" stop-color="#0d0a24" />
      </linearGradient>
    </defs>

    <!-- 夜空与月 -->
    <rect width="1440" height="640" fill="url(#iz-sky)" />
    <circle cx="1060" cy="148" r="220" fill="url(#iz-moon-glow)" />
    <circle cx="1060" cy="148" r="42" fill="#f6e9ff" opacity="0.92" />

    <!-- 雷云 -->
    <g class="iz-clouds" fill="#3d2a68" opacity="0.55">
      <ellipse cx="300" cy="160" rx="160" ry="26" />
      <ellipse cx="430" cy="140" rx="100" ry="18" />
      <ellipse cx="760" cy="120" rx="130" ry="20" />
      <ellipse cx="1180" cy="172" rx="140" ry="22" />
      <ellipse cx="900" cy="200" rx="96" ry="14" />
    </g>
    <path
      class="iz-bolt"
      d="M640 176 L624 214 L646 218 L628 256 L662 206 L641 204 Z"
      fill="#f3e6ff"
    />

    <!-- 远山 -->
    <path
      d="M0 474 L0 402 L120 360 L240 420 L360 376 L520 442 L700 384 L860 442 L980 394 L1120 432 L1260 384 L1440 432 L1440 474 Z"
      fill="#33285c"
      opacity="0.72"
    />

    <!-- 神社山丘与天守阁 -->
    <path
      d="M760 488 C 860 442 930 414 1000 406 C 1100 396 1260 422 1440 458 L 1440 500 L 760 500 Z"
      fill="#1b163c"
    />
    <!-- 天守阁 -->
    <g>
      <path d="M926 414 L1074 414 L1052 384 H948 Z" fill="#171233" />
      <rect x="966" y="346" width="68" height="40" fill="#1e173f" />
      <path d="M942 350 Q 980 344 996 320 H 1004 Q 1020 344 1058 350 L 1042 360 H 958 Z" fill="#30235c" />
      <rect x="978" y="312" width="44" height="12" fill="#1e173f" />
      <path d="M960 314 Q 990 308 1002 288 Q 1014 308 1044 314 Z" fill="#3a2b6c" />
      <path d="M1002 288 V270" stroke="#f0c07a" stroke-width="1.6" stroke-linecap="round" />
      <circle cx="1002" cy="268" r="2.6" fill="#f0c07a" />
      <!-- 侧橹 -->
      <rect x="928" y="368" width="18" height="46" fill="#1b153a" />
      <path d="M922 368 L937 352 L952 368 Z" fill="#2e2259" />
      <rect x="1054" y="368" width="18" height="46" fill="#1b153a" />
      <path d="M1048 368 L1063 352 L1078 368 Z" fill="#2e2259" />
      <!-- 窗灯 -->
      <g fill="#ffbfe4" opacity="0.85">
        <rect x="980" y="360" width="9" height="14" rx="3" />
        <rect x="1008" y="360" width="9" height="14" rx="3" />
        <rect x="996" y="392" width="10" height="16" rx="3" />
      </g>
      <g fill="#f0c07a" opacity="0.6">
        <rect x="934" y="384" width="6" height="10" rx="2" />
        <rect x="1060" y="384" width="6" height="10" rx="2" />
      </g>
    </g>

    <!-- 鸟居 -->
    <path d="M80 490 C 150 458 280 452 370 484 L 370 490 Z" fill="#1b163c" />
    <g>
      <rect x="206" y="340" width="12" height="148" fill="#c9486c" />
      <rect x="292" y="340" width="12" height="148" fill="#c9486c" />
      <path d="M154 338 Q 256 322 358 338 L 358 354 Q 256 338 154 354 Z" fill="#dd5b7c" />
      <rect x="184" y="372" width="140" height="10" fill="#cc4a6e" />
      <rect x="244" y="346" width="24" height="24" fill="#2a1738" stroke="#f0c07a" stroke-width="1.2" />
      <rect x="212" y="394" width="40" height="5" fill="#e8b36a" opacity="0.5" />
      <rect x="264" y="394" width="40" height="5" fill="#e8b36a" opacity="0.5" />
    </g>

    <!-- 海面 -->
    <rect x="0" y="478" width="1440" height="162" fill="url(#iz-sea)" />
    <ellipse cx="1060" cy="508" rx="110" ry="9" fill="#f0d6ff" opacity="0.32" />

    <!-- 樱枝 -->
    <g>
      <path
        d="M-20 36 C 60 70 130 56 190 106 C 232 140 250 188 304 200"
        fill="none"
        stroke="#2a1838"
        stroke-width="10"
        stroke-linecap="round"
      />
      <path
        d="M96 68 C 138 96 154 128 212 148"
        fill="none"
        stroke="#2a1838"
        stroke-width="6"
        stroke-linecap="round"
      />
      <path
        d="M168 92 C 196 58 244 48 286 62"
        fill="none"
        stroke="#2a1838"
        stroke-width="5"
        stroke-linecap="round"
      />
      <g fill="#f58fbb" opacity="0.85">
        <circle cx="34" cy="34" r="26" />
        <circle cx="86" cy="64" r="22" />
        <circle cx="140" cy="62" r="20" />
        <circle cx="212" cy="146" r="22" />
        <circle cx="286" cy="58" r="20" />
      </g>
      <g fill="#ffc0dc" opacity="0.9">
        <circle cx="46" cy="26" r="14" />
        <circle cx="100" cy="56" r="12" />
        <circle cx="148" cy="54" r="11" />
        <circle cx="206" cy="136" r="12" />
        <circle cx="280" cy="50" r="11" />
        <circle cx="118" cy="92" r="10" />
      </g>
      <g fill="#ffe1ee" opacity="0.8">
        <circle cx="30" cy="22" r="7" />
        <circle cx="90" cy="50" r="6" />
        <circle cx="136" cy="48" r="6" />
        <circle cx="196" cy="130" r="6" />
        <circle cx="272" cy="44" r="6" />
      </g>
    </g>

    <!-- 海面波纹 -->
    <g class="iz-ripples">
      <line x1="60" y1="530" x2="420" y2="530" />
      <line x1="480" y1="566" x2="920" y2="566" />
      <line x1="980" y1="546" x2="1360" y2="546" />
      <line x1="160" y1="600" x2="660" y2="600" />
      <line x1="780" y1="618" x2="1280" y2="618" />
    </g>

    <!-- 前景 -->
    <path d="M0 640 V580 C 56 566 108 574 152 594 C 112 602 64 618 0 640 Z" fill="#0c0920" />
    <path d="M1440 640 V586 C 1380 570 1322 578 1276 598 C 1322 606 1380 620 1440 640 Z" fill="#0c0920" />

    <!-- 落樱 -->
    <g class="iz-petals">
      <g v-for="(p, i) in petals" :key="i" :transform="`translate(${p.x} ${p.y}) scale(${p.s})`">
        <path class="iz-petal" :style="petalStyle(p)" d="M0 0 C 4 -5 11 -4 13 2 C 9 7 2 5 0 0 Z" fill="#ffb8d9" />
      </g>
    </g>
  </svg>
</template>

<style scoped>
.iz-lightning {
  opacity: 0;
}
.iz-bolt {
  opacity: 0;
  animation: iz-flash 9s linear infinite;
}
@keyframes iz-flash {
  0%, 90%, 100% { opacity: 0; }
  91% { opacity: 0.95; }
  92% { opacity: 0.1; }
  93% { opacity: 0.85; }
  95% { opacity: 0; }
}

.iz-clouds {
  animation: iz-cloud 70s ease-in-out infinite alternate;
}
@keyframes iz-cloud {
  to { transform: translateX(30px); }
}

.iz-ripples line {
  stroke: #f0d6ff;
  stroke-width: 1.3;
  stroke-linecap: round;
  stroke-dasharray: 38 26 8 24;
  opacity: 0.24;
  animation: iz-ripple 21s linear infinite;
}
.iz-ripples line:nth-child(2) { animation-delay: -7s; }
.iz-ripples line:nth-child(3) { animation-delay: -13s; }
.iz-ripples line:nth-child(4) { animation-delay: -3s; }
.iz-ripples line:nth-child(5) { animation-delay: -10s; }
@keyframes iz-ripple {
  to { stroke-dashoffset: -96; }
}

.iz-petal {
  opacity: 0;
  animation-name: iz-fall;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
  will-change: transform, opacity;
}
@keyframes iz-fall {
  0% {
    transform: translate(0, 0) rotate(0deg);
    opacity: 0;
  }
  10% { opacity: 0.9; }
  80% { opacity: 0.85; }
  100% {
    transform: translate(var(--dx, -60px), 300px) rotate(320deg);
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .iz-bolt,
  .iz-clouds,
  .iz-ripples line,
  .iz-petal {
    animation: none;
  }
  .iz-petal {
    display: none;
  }
}
</style>
