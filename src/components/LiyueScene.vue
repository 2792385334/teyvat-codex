<script setup>
const lanterns = [
  { x: 120, y: 470, s: 1.1, dur: 15, d: 0, sx: 30 },
  { x: 230, y: 430, s: 0.8, dur: 18, d: 5, sx: -18 },
  { x: 360, y: 480, s: 1, dur: 16, d: 9, sx: 22 },
  { x: 480, y: 400, s: 0.9, dur: 20, d: 3, sx: 26 },
  { x: 610, y: 330, s: 0.75, dur: 19, d: 12, sx: 20 },
  { x: 700, y: 360, s: 0.9, dur: 17, d: 7, sx: -22 },
  { x: 860, y: 320, s: 0.8, dur: 21, d: 15, sx: 18 },
  { x: 1010, y: 340, s: 1, dur: 16, d: 2, sx: 24 },
  { x: 1150, y: 380, s: 0.85, dur: 18, d: 11, sx: -16 },
  { x: 1290, y: 330, s: 0.95, dur: 20, d: 6, sx: 22 },
  { x: 1380, y: 420, s: 0.8, dur: 17, d: 13, sx: 16 },
  { x: 540, y: 470, s: 1.05, dur: 14, d: 8, sx: 18 },
]

function lanternStyle(l) {
  return {
    animationDuration: l.dur + 's',
    animationDelay: '-' + l.d + 's',
    '--sx': l.sx + 'px',
  }
}
</script>

<template>
  <svg class="scene" viewBox="0 0 1440 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <linearGradient id="ly-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#111c34" />
        <stop offset="0.36" stop-color="#3a3a63" />
        <stop offset="0.64" stop-color="#9a554f" />
        <stop offset="0.84" stop-color="#e39a5c" />
        <stop offset="1" stop-color="#f7cd92" />
      </linearGradient>
      <radialGradient id="ly-sun" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="#ffe9b8" stop-opacity="0.95" />
        <stop offset="0.4" stop-color="#ffc777" stop-opacity="0.42" />
        <stop offset="1" stop-color="#ffb763" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="ly-sea" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#e09a5c" />
        <stop offset="0.18" stop-color="#9a5a55" />
        <stop offset="0.55" stop-color="#3a3050" />
        <stop offset="1" stop-color="#161a2b" />
      </linearGradient>
    </defs>

    <!-- 天空与落日 -->
    <rect width="1440" height="640" fill="url(#ly-sky)" />
    <circle cx="1020" cy="392" r="270" fill="url(#ly-sun)" />
    <circle cx="1020" cy="392" r="44" fill="#ffe7b0" opacity="0.9" />

    <!-- 暮云 -->
    <g class="ly-clouds" fill="#ffd9a8" opacity="0.2">
      <ellipse cx="290" cy="150" rx="160" ry="22" />
      <ellipse cx="390" cy="136" rx="96" ry="16" />
      <ellipse cx="1150" cy="128" rx="150" ry="20" />
      <ellipse cx="1250" cy="112" rx="84" ry="14" />
      <ellipse cx="700" cy="92" rx="128" ry="16" />
    </g>

    <!-- 远山（石林） -->
    <path
      d="M0 470 V420 H34 L46 300 H74 L88 360 H150 L168 250 H196 L210 380 H268 L284 320 H310 L326 410 H400 L420 300 H446 L462 380 H520 L540 330 H566 L584 470 Z"
      fill="#5d4463"
      opacity="0.55"
    />
    <path
      d="M0 486 V440 H28 L42 350 H68 L84 420 H140 L158 330 H184 L200 460 H260 L276 390 H300 L318 486 Z"
      fill="#2f2749"
    />

    <!-- 海面 -->
    <rect x="0" y="470" width="1440" height="170" fill="url(#ly-sea)" />
    <ellipse cx="1020" cy="506" rx="130" ry="10" fill="#ffe0a4" opacity="0.35" />

    <!-- 群玉阁（浮空楼阁） -->
    <g class="ly-chamber">
      <ellipse cx="772" cy="222" rx="76" ry="16" fill="#ffd79a" opacity="0.18" />
      <path d="M724 190 L820 190 L802 214 L744 214 Z" fill="#2a2549" />
      <path d="M744 214 L760 236 L768 214 Z" fill="#231f40" />
      <path d="M782 214 L794 232 L802 214 Z" fill="#231f40" />
      <rect x="750" y="150" width="44" height="40" fill="#2c264d" />
      <path d="M730 152 Q 772 144 772 124 Q 772 144 814 152 L 802 162 H 742 Z" fill="#4a3f76" />
      <path d="M746 124 Q 760 118 772 100 Q 784 118 798 124 Z" fill="#574a86" />
      <path d="M772 100 V86" stroke="#f0c07a" stroke-width="1.6" stroke-linecap="round" />
      <g fill="#ffdf9c" opacity="0.9">
        <rect x="760" y="162" width="6" height="14" rx="2" />
        <rect x="778" y="162" width="6" height="14" rx="2" />
        <rect x="768" y="182" width="8" height="6" rx="2" />
      </g>
      <path d="M740 192 V206 M804 192 V206" stroke="#e8a765" stroke-width="1" opacity="0.5" />
    </g>

    <!-- 璃月港建筑群 -->
    <g>
      <!-- 左侧小楼 -->
      <rect x="572" y="436" width="56" height="64" fill="#1d1936" />
      <path d="M560 438 Q 588 432 600 414 H 604 Q 616 432 644 438 L 632 446 H 566 Z" fill="#372f5a" />

      <!-- 二层茶楼 -->
      <rect x="652" y="420" width="84" height="80" fill="#1f1b39" />
      <path d="M636 422 Q 670 416 686 392 H 702 Q 718 416 752 422 L 738 431 H 650 Z" fill="#3d3463" />
      <path d="M662 392 Q 682 388 694 374 Q 706 388 726 392 Z" fill="#4a3f73" />
      <g fill="#ffd489" opacity="0.82">
        <rect x="668" y="440" width="12" height="20" rx="5" />
        <rect x="700" y="440" width="12" height="20" rx="5" />
        <rect x="684" y="470" width="16" height="24" rx="6" />
      </g>

      <!-- 主楼 -->
      <rect x="790" y="396" width="150" height="104" fill="#241f40" />
      <path d="M774 398 Q 818 392 850 356 H 880 Q 912 392 956 398 L 940 409 H 790 Z" fill="#403769" />
      <path d="M820 356 Q 850 350 864 330 H 868 Q 882 350 912 356 Z" fill="#4e4279" />
      <path d="M862 330 H 870 M 856 330 L 866 318 L 876 330" fill="none" stroke="#f0c07a" stroke-width="1.6" stroke-linecap="round" />
      <g fill="#ffd489" opacity="0.9">
        <rect x="810" y="428" width="14" height="28" rx="6" />
        <rect x="846" y="428" width="14" height="28" rx="6" />
        <rect x="882" y="428" width="14" height="28" rx="6" />
        <rect x="816" y="466" width="12" height="26" rx="5" />
        <rect x="858" y="466" width="12" height="26" rx="5" />
        <rect x="898" y="466" width="12" height="26" rx="5" />
      </g>
      <!-- 檐下灯笼 -->
      <g fill="#ff9d63">
        <circle cx="792" cy="412" r="4.5" />
        <circle cx="938" cy="412" r="4.5" />
        <circle cx="864" cy="410" r="4" />
      </g>

      <!-- 右侧楼 -->
      <rect x="990" y="408" width="86" height="92" fill="#231e3f" />
      <path d="M974 410 Q 1008 404 1024 380 H 1040 Q 1056 404 1090 410 L 1076 419 H 988 Z" fill="#3d3463" />
      <path d="M1004 380 Q 1022 376 1032 364 Q 1042 376 1060 380 Z" fill="#4a3f73" />
      <g fill="#ffd489" opacity="0.85">
        <rect x="1004" y="436" width="12" height="22" rx="5" />
        <rect x="1040" y="436" width="12" height="22" rx="5" />
        <rect x="1020" y="470" width="14" height="26" rx="5" />
      </g>
      <circle cx="990" cy="420" r="4" fill="#ff9d63" />
      <circle cx="1072" cy="420" r="4" fill="#ff9d63" />

      <!-- 远一点的小屋 -->
      <rect x="1124" y="434" width="58" height="66" fill="#1e1a38" />
      <path d="M1110 436 Q 1140 430 1152 412 H 1156 Q 1168 430 1196 436 L 1184 444 H 1118 Z" fill="#362e59" />
      <g fill="#ffd489" opacity="0.8">
        <rect x="1136" y="450" width="10" height="18" rx="4" />
        <rect x="1160" y="450" width="10" height="18" rx="4" />
      </g>

      <!-- 码头栈桥 -->
      <path d="M520 478 H 1000 V 484 H 520 Z" fill="#1a1630" />
      <g stroke="#2a2346" stroke-width="4">
        <line x1="560" y1="484" x2="560" y2="506" />
        <line x1="620" y1="484" x2="620" y2="506" />
        <line x1="720" y1="484" x2="720" y2="506" />
        <line x1="840" y1="484" x2="840" y2="506" />
        <line x1="940" y1="484" x2="940" y2="506" />
      </g>
    </g>

    <!-- 灯火倒影 -->
    <g class="ly-reflect" stroke="#ffcf87" stroke-linecap="round" opacity="0.24">
      <line x1="818" y1="512" x2="818" y2="560" stroke-width="3" />
      <line x1="854" y1="508" x2="854" y2="548" stroke-width="3" />
      <line x1="892" y1="512" x2="892" y2="564" stroke-width="3" />
      <line x1="1024" y1="512" x2="1024" y2="552" stroke-width="2.6" />
      <line x1="672" y1="510" x2="672" y2="544" stroke-width="2.6" />
      <line x1="712" y1="512" x2="712" y2="536" stroke-width="2.6" />
      <line x1="1152" y1="510" x2="1152" y2="540" stroke-width="2.4" />
    </g>

    <!-- 海面波纹 -->
    <g class="ly-ripples">
      <line x1="60" y1="536" x2="420" y2="536" />
      <line x1="480" y1="566" x2="900" y2="566" />
      <line x1="960" y1="548" x2="1360" y2="548" />
      <line x1="140" y1="598" x2="640" y2="598" />
      <line x1="760" y1="616" x2="1260" y2="616" />
    </g>

    <!-- 前景礁石 -->
    <path d="M0 640 V576 C 48 562 108 570 150 588 C 118 596 70 612 0 640 Z" fill="#0d1020" />
    <path d="M1440 640 V584 C 1392 568 1330 574 1284 594 C 1326 602 1384 616 1440 640 Z" fill="#0d1020" />

    <!-- 霄灯 -->
    <g class="ly-lanterns">
      <g v-for="(l, i) in lanterns" :key="i" :transform="`translate(${l.x} ${l.y}) scale(${l.s})`">
        <g class="ly-lantern" :style="lanternStyle(l)">
          <circle r="22" fill="#ff9a5a" opacity="0.12" />
          <rect x="-6.5" y="-9" width="13" height="18" rx="4" fill="#ff9d5f" />
          <rect x="-3.2" y="-6" width="6.4" height="12" rx="2.6" fill="#fff0c0" opacity="0.9" />
          <path d="M0 9 V13" stroke="#ffcf8a" stroke-width="1.2" stroke-linecap="round" />
        </g>
      </g>
    </g>
  </svg>
</template>

<style scoped>
.ly-lantern {
  animation-name: ly-rise;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
  opacity: 0;
  will-change: transform, opacity;
}
@keyframes ly-rise {
  0% {
    transform: translate(0, 0);
    opacity: 0;
  }
  12% { opacity: 1; }
  80% { opacity: 0.9; }
  100% {
    transform: translate(var(--sx, 20px), -230px);
    opacity: 0;
  }
}

.ly-clouds {
  animation: ly-cloud 64s ease-in-out infinite alternate;
}
@keyframes ly-cloud {
  to { transform: translateX(26px); }
}

.ly-chamber {
  animation: ly-float 9s ease-in-out infinite alternate;
}
@keyframes ly-float {
  to { transform: translateY(-8px); }
}

.ly-ripples line {
  stroke: #ffe0a4;
  stroke-width: 1.3;
  stroke-linecap: round;
  stroke-dasharray: 40 24 8 24;
  opacity: 0.28;
  animation: ly-ripple 20s linear infinite;
}
.ly-ripples line:nth-child(2) { animation-delay: -6s; }
.ly-ripples line:nth-child(3) { animation-delay: -12s; }
.ly-ripples line:nth-child(4) { animation-delay: -3s; }
.ly-ripples line:nth-child(5) { animation-delay: -9s; }
@keyframes ly-ripple {
  to { stroke-dashoffset: -96; }
}

@media (prefers-reduced-motion: reduce) {
  .ly-lantern,
  .ly-clouds,
  .ly-chamber,
  .ly-ripples line {
    animation: none;
  }
  .ly-lantern {
    opacity: 0.8;
  }
}
</style>
