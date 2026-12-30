<script setup>
const pillars = [120, 250, 380, 510, 640, 760]
const arches = [
  { x1: 136, x2: 250 },
  { x1: 266, x2: 380 },
  { x1: 396, x2: 510 },
  { x1: 526, x2: 640 },
  { x1: 656, x2: 760 },
].map((a) => ({ ...a, r: (a.x2 - a.x1) / 2 }))
const deckLights = [160, 245, 330, 415, 500, 585, 670, 740]

const bubbles = [
  { x: 140, y: 520, r: 5, dur: 12, d: 0, dx: 14 },
  { x: 260, y: 580, r: 3.5, dur: 15, d: 4, dx: -10 },
  { x: 380, y: 540, r: 7, dur: 13, d: 8, dx: 12 },
  { x: 500, y: 600, r: 4, dur: 17, d: 2, dx: -14 },
  { x: 600, y: 560, r: 6, dur: 14, d: 11, dx: 10 },
  { x: 690, y: 610, r: 3, dur: 18, d: 6, dx: -8 },
  { x: 800, y: 550, r: 5.5, dur: 12, d: 14, dx: 16 },
  { x: 900, y: 590, r: 4, dur: 16, d: 3, dx: -12 },
  { x: 1010, y: 560, r: 6.5, dur: 13, d: 9, dx: 10 },
  { x: 1120, y: 600, r: 3.5, dur: 15, d: 1, dx: -14 },
  { x: 1230, y: 540, r: 5, dur: 14, d: 12, dx: 12 },
  { x: 1330, y: 590, r: 4, dur: 16, d: 7, dx: -10 },
  { x: 470, y: 600, r: 2.6, dur: 19, d: 15, dx: 8 },
  { x: 960, y: 620, r: 3, dur: 18, d: 5, dx: -8 },
]

function bubbleStyle(b) {
  return {
    animationDuration: b.dur + 's',
    animationDelay: '-' + b.d + 's',
    '--dx': b.dx + 'px',
  }
}
</script>

<template>
  <svg class="scene" viewBox="0 0 1440 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <linearGradient id="fo-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#071323" />
        <stop offset="0.36" stop-color="#123252" />
        <stop offset="0.66" stop-color="#2c607f" />
        <stop offset="0.88" stop-color="#88bccd" />
        <stop offset="1" stop-color="#d7ecf1" />
      </linearGradient>
      <radialGradient id="fo-moon-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="#eaf7ff" stop-opacity="0.85" />
        <stop offset="0.42" stop-color="#b9dcf5" stop-opacity="0.3" />
        <stop offset="1" stop-color="#a5d0f0" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="fo-water" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#5a93ad" />
        <stop offset="0.22" stop-color="#2c5d7c" />
        <stop offset="0.62" stop-color="#142f4c" />
        <stop offset="1" stop-color="#0a1a2e" />
      </linearGradient>
    </defs>

    <!-- 夜空与月 -->
    <rect width="1440" height="640" fill="url(#fo-sky)" />
    <circle cx="1060" cy="142" r="210" fill="url(#fo-moon-glow)" />
    <circle cx="1060" cy="142" r="42" fill="#eef8ff" opacity="0.92" />

    <!-- 云 -->
    <g class="fo-clouds" fill="#d4ebf5" opacity="0.16">
      <ellipse cx="320" cy="150" rx="160" ry="20" />
      <ellipse cx="420" cy="136" rx="96" ry="15" />
      <ellipse cx="760" cy="96" rx="130" ry="16" />
      <ellipse cx="1220" cy="130" rx="130" ry="18" />
    </g>

    <!-- 远城剪影 -->
    <g fill="#14304a" opacity="0.75">
      <rect x="0" y="430" width="140" height="76" />
      <path d="M0 430 L26 400 L52 430 Z" />
      <rect x="70" y="408" width="44" height="98" />
      <path d="M66 408 L92 380 L118 408 Z" />
      <rect x="1290" y="420" width="150" height="86" />
      <path d="M1284 420 L1320 380 L1356 420 Z" />
    </g>

    <!-- 输水道 -->
    <g>
      <rect x="100" y="388" width="680" height="12" fill="#1d3c5a" />
      <rect v-for="x in pillars" :key="x" :x="x" y="400" width="16" height="106" fill="#1a3752" />
      <path
        v-for="a in arches"
        :key="a.x1"
        :d="`M${a.x1} 452 A ${a.r} 58 0 0 1 ${a.x2} 452`"
        fill="none"
        stroke="#2f5d80"
        stroke-width="4"
        opacity="0.7"
      />
      <path
        v-for="a in arches"
        :key="`in-${a.x1}`"
        :d="`M${a.x1} 462 A ${a.r} 68 0 0 1 ${a.x2} 462`"
        fill="none"
        stroke="#16334d"
        stroke-width="6"
        opacity="0.55"
      />
      <g fill="#ffe2a0" opacity="0.85">
        <circle v-for="x in deckLights" :key="x" :cx="x" cy="382" r="2.6" />
      </g>
    </g>

    <!-- 枫丹廷 · 歌剧院与钟楼 -->
    <g>
      <!-- 歌剧院主体 -->
      <rect x="840" y="490" width="234" height="12" fill="#16324d" />
      <rect x="852" y="396" width="210" height="94" fill="#1a3a58" />
      <path d="M880 396 Q 957 298 1034 396 Z" fill="#3a6f96" />
      <path
        d="M880 396 Q 957 298 1034 396"
        fill="none"
        stroke="#74aecb"
        stroke-width="2"
        opacity="0.6"
      />
      <path
        d="M900 396 Q 957 330 1014 396 M920 396 Q 957 360 994 396"
        fill="none"
        stroke="#8cc3dc"
        stroke-width="1.8"
        opacity="0.45"
      />
      <ellipse cx="957" cy="330" rx="44" ry="22" fill="#5b96ba" opacity="0.25" />
      <rect x="950" y="290" width="14" height="16" fill="#2b5d84" />
      <ellipse cx="957" cy="290" rx="9" ry="7" fill="#3a6f97" />
      <path d="M957 283 V268" stroke="#bfe4f5" stroke-width="1.6" stroke-linecap="round" />
      <!-- 柱廊 -->
      <g stroke="#2c567c" stroke-width="4" opacity="0.85">
        <line x1="878" y1="412" x2="878" y2="490" />
        <line x1="908" y1="412" x2="908" y2="490" />
        <line x1="938" y1="412" x2="938" y2="490" />
        <line x1="976" y1="412" x2="976" y2="490" />
        <line x1="1006" y1="412" x2="1006" y2="490" />
        <line x1="1036" y1="412" x2="1036" y2="490" />
      </g>
      <g fill="#ffe2a0" opacity="0.88">
        <rect x="886" y="426" width="8" height="20" rx="4" />
        <rect x="916" y="426" width="8" height="20" rx="4" />
        <rect x="948" y="426" width="18" height="26" rx="9" />
        <rect x="982" y="426" width="8" height="20" rx="4" />
        <rect x="1012" y="426" width="8" height="20" rx="4" />
      </g>

      <!-- 钟楼 -->
      <rect x="800" y="330" width="34" height="170" fill="#183754" />
      <path d="M794 330 L817 298 L840 330 Z" fill="#2a587e" />
      <circle cx="817" cy="352" r="10" fill="#ffe6ae" />
      <path d="M817 352 V345 M817 352 L823 355" stroke="#1a3a58" stroke-width="1.6" stroke-linecap="round" />
      <rect x="811" y="392" width="12" height="20" rx="5" fill="#ffe2a0" opacity="0.8" />

      <!-- 右侧楼群 -->
      <rect x="1094" y="400" width="62" height="100" fill="#183754" />
      <path d="M1086 402 L1125 358 L1164 402 Z" fill="#29567c" />
      <rect x="1168" y="424" width="54" height="76" fill="#153250" />
      <path d="M1160 426 L1195 390 L1230 426 Z" fill="#254f75" />
      <rect x="1244" y="356" width="28" height="144" fill="#17354f" />
      <path d="M1238 356 L1258 318 L1278 356 Z" fill="#2b587f" />
      <g fill="#ffe2a0" opacity="0.85">
        <rect x="1104" y="420" width="7" height="16" rx="3" />
        <rect x="1128" y="420" width="7" height="16" rx="3" />
        <rect x="1112" y="452" width="7" height="16" rx="3" />
        <rect x="1180" y="442" width="6" height="14" rx="3" />
        <rect x="1204" y="442" width="6" height="14" rx="3" />
        <rect x="1252" y="380" width="8" height="18" rx="4" />
        <rect x="1252" y="416" width="8" height="18" rx="4" />
      </g>
    </g>

    <!-- 水面 -->
    <rect x="0" y="500" width="1440" height="140" fill="url(#fo-water)" />
    <ellipse cx="1060" cy="540" rx="96" ry="8" fill="#e8f6ff" opacity="0.26" />

    <!-- 城市倒影 -->
    <g class="fo-reflect" stroke="#ffd98f" stroke-linecap="round" opacity="0.2">
      <line x1="892" y1="526" x2="892" y2="572" stroke-width="3" />
      <line x1="924" y1="522" x2="924" y2="584" stroke-width="3" />
      <line x1="956" y1="526" x2="956" y2="592" stroke-width="3" />
      <line x1="1018" y1="526" x2="1018" y2="576" stroke-width="3" />
      <line x1="1124" y1="526" x2="1124" y2="560" stroke-width="2.6" />
      <line x1="1256" y1="524" x2="1256" y2="566" stroke-width="2.6" />
    </g>

    <!-- 露景泉喷水 -->
    <g transform="translate(96 44)">
      <ellipse cx="700" cy="516" rx="52" ry="9" fill="#1e4364" />
      <ellipse cx="700" cy="514" rx="36" ry="5" fill="#2f6588" opacity="0.7" />
      <g
        class="fo-jets"
        fill="none"
        stroke="#d6f1ff"
        stroke-width="2"
        stroke-linecap="round"
        opacity="0.78"
      >
        <path d="M700 514 C 664 474 646 454 650 436" />
        <path d="M700 514 C 682 462 692 436 700 426" />
        <path d="M700 514 C 718 462 708 436 700 426" />
        <path d="M700 514 C 736 474 754 454 750 436" />
      </g>
      <ellipse class="fo-mist" cx="700" cy="500" rx="64" ry="18" fill="#d6f1ff" opacity="0.12" />
    </g>

    <!-- 波纹 -->
    <g class="fo-ripples">
      <line x1="60" y1="546" x2="380" y2="546" />
      <line x1="460" y1="590" x2="880" y2="590" />
      <line x1="960" y1="560" x2="1360" y2="560" />
      <line x1="180" y1="612" x2="640" y2="612" />
      <line x1="780" y1="626" x2="1220" y2="626" />
    </g>

    <!-- 前景岸线 -->
    <path d="M0 640 V584 C 54 570 110 578 150 598 C 112 606 62 620 0 640 Z" fill="#071627" />
    <path d="M1440 640 V590 C 1384 574 1330 582 1288 602 C 1326 610 1382 622 1440 640 Z" fill="#071627" />

    <!-- 气泡 -->
    <g class="fo-bubbles">
      <circle
        v-for="(b, i) in bubbles"
        :key="i"
        class="fo-bubble"
        :cx="b.x"
        :cy="b.y"
        :r="b.r"
        :style="bubbleStyle(b)"
      />
    </g>
  </svg>
</template>

<style scoped>
.fo-clouds {
  animation: fo-cloud 68s ease-in-out infinite alternate;
}
@keyframes fo-cloud {
  to { transform: translateX(28px); }
}

.fo-jets {
  animation: fo-jet 3.2s ease-in-out infinite alternate;
  transform-box: fill-box;
  transform-origin: center bottom;
}
@keyframes fo-jet {
  from { transform: scaleY(0.92); opacity: 0.66; }
  to { transform: scaleY(1.04); opacity: 0.86; }
}
.fo-mist {
  animation: fo-mist 4s ease-in-out infinite alternate;
}
@keyframes fo-mist {
  from { opacity: 0.08; }
  to { opacity: 0.16; }
}

.fo-ripples line {
  stroke: #cfe9f6;
  stroke-width: 1.2;
  stroke-linecap: round;
  stroke-dasharray: 40 24 8 24;
  opacity: 0.24;
  animation: fo-ripple 20s linear infinite;
}
.fo-ripples line:nth-child(2) { animation-delay: -6s; }
.fo-ripples line:nth-child(3) { animation-delay: -13s; }
.fo-ripples line:nth-child(4) { animation-delay: -3s; }
.fo-ripples line:nth-child(5) { animation-delay: -10s; }
@keyframes fo-ripple {
  to { stroke-dashoffset: -96; }
}

.fo-bubble {
  fill: #cfefff;
  fill-opacity: 0.07;
  stroke: #cfefff;
  stroke-width: 1.1;
  stroke-opacity: 0.5;
  opacity: 0;
  animation-name: fo-rise;
  animation-timing-function: ease-in-out;
  animation-iteration-count: infinite;
  will-change: transform, opacity;
}
@keyframes fo-rise {
  0% {
    transform: translate(0, 0);
    opacity: 0;
  }
  15% { opacity: 0.75; }
  78% { opacity: 0.6; }
  100% {
    transform: translate(var(--dx, 10px), -150px);
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .fo-clouds,
  .fo-jets,
  .fo-mist,
  .fo-ripples line,
  .fo-bubble {
    animation: none;
  }
  .fo-bubble {
    opacity: 0.4;
  }
}
</style>
