<script setup>
const embers = [
  { x: 140, y: 500, r: 2.2, dur: 9, d: 0, dx: 24, dy: -110, c: '#ffb347' },
  { x: 250, y: 460, r: 1.8, dur: 11, d: 3, dx: -18, dy: -90, c: '#ff8c42' },
  { x: 360, y: 510, r: 2.6, dur: 8, d: 6, dx: 20, dy: -120, c: '#ffc35c' },
  { x: 470, y: 470, r: 2, dur: 10, d: 2, dx: -22, dy: -100, c: '#ff9a45' },
  { x: 560, y: 520, r: 2.8, dur: 9, d: 8, dx: 18, dy: -130, c: '#ffb347' },
  { x: 640, y: 400, r: 2.4, dur: 7, d: 1, dx: -16, dy: -90, c: '#ffd27a' },
  { x: 700, y: 420, r: 2, dur: 8, d: 5, dx: 22, dy: -110, c: '#ffb347' },
  { x: 780, y: 480, r: 2.6, dur: 10, d: 9, dx: -20, dy: -120, c: '#ff8c42' },
  { x: 880, y: 460, r: 1.8, dur: 12, d: 4, dx: 26, dy: -80, c: '#ffc35c' },
  { x: 980, y: 500, r: 2.4, dur: 9, d: 7, dx: -18, dy: -110, c: '#ff9a45' },
  { x: 1080, y: 450, r: 2, dur: 10, d: 11, dx: 20, dy: -100, c: '#ffb347' },
  { x: 1160, y: 440, r: 2.6, dur: 8, d: 2, dx: 16, dy: -120, c: '#ff8c42' },
  { x: 1240, y: 360, r: 2.2, dur: 9, d: 6, dx: -14, dy: -100, c: '#ffd27a' },
  { x: 1300, y: 380, r: 1.8, dur: 11, d: 10, dx: 18, dy: -90, c: '#ffb347' },
  { x: 1360, y: 440, r: 2.4, dur: 10, d: 5, dx: -20, dy: -110, c: '#ff9a45' },
  { x: 420, y: 430, r: 1.6, dur: 12, d: 12, dx: 18, dy: -80, c: '#ffc35c' },
  { x: 820, y: 390, r: 1.8, dur: 9, d: 13, dx: -16, dy: -100, c: '#ffb347' },
  { x: 200, y: 400, r: 2, dur: 10, d: 14, dx: 20, dy: -90, c: '#ff8c42' },
]

function emberStyle(e) {
  return {
    animationDuration: e.dur + 's',
    animationDelay: '-' + e.d + 's',
    '--dx': e.dx + 'px',
    '--dy': e.dy + 'px',
  }
}
</script>

<template>
  <svg class="scene" viewBox="0 0 1440 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <linearGradient id="na-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#22101c" />
        <stop offset="0.32" stop-color="#55191f" />
        <stop offset="0.58" stop-color="#a63a20" />
        <stop offset="0.78" stop-color="#e87536" />
        <stop offset="1" stop-color="#ffc06a" />
      </linearGradient>
      <radialGradient id="na-sun" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="#ffe9b0" stop-opacity="0.95" />
        <stop offset="0.4" stop-color="#ffb65c" stop-opacity="0.42" />
        <stop offset="1" stop-color="#ff9d4a" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="na-flame-grad" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="#fff0b0" stop-opacity="0.8" />
        <stop offset="0.45" stop-color="#ffb347" stop-opacity="0.35" />
        <stop offset="1" stop-color="#ff8c3a" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="na-ground" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#3a1822" />
        <stop offset="0.4" stop-color="#241019" />
        <stop offset="1" stop-color="#12080f" />
      </linearGradient>
    </defs>

    <!-- 天空与落日 -->
    <rect width="1440" height="640" fill="url(#na-sky)" />
    <circle cx="980" cy="412" r="250" fill="url(#na-sun)" />
    <circle cx="980" cy="412" r="46" fill="#ffdc8c" opacity="0.92" />

    <!-- 赤云 -->
    <g class="na-clouds" fill="#ffb07a" opacity="0.2">
      <ellipse cx="260" cy="130" rx="170" ry="22" />
      <ellipse cx="380" cy="114" rx="100" ry="15" />
      <ellipse cx="760" cy="80" rx="130" ry="16" />
      <ellipse cx="1300" cy="120" rx="120" ry="18" />
    </g>

    <!-- 火山 -->
    <g>
      <path
        class="na-plume"
        d="M1236 268 C 1196 230 1258 190 1218 148 C 1290 158 1322 198 1282 240 Z"
        fill="#6b2a26"
        opacity="0.32"
      />
      <path
        d="M1080 484 L 1206 268 L 1238 292 L 1260 262 L 1290 300 L 1440 424 L 1440 492 Z"
        fill="#34131e"
      />
      <ellipse class="na-crater" cx="1236" cy="286" rx="20" ry="9" fill="#ffb347" />
      <circle cx="1236" cy="282" r="70" fill="url(#na-flame-grad)" opacity="0.8" />
      <g class="na-lava" fill="none" stroke="#ff7f3c" stroke-width="3" stroke-linecap="round" opacity="0.8">
        <path d="M1230 292 C 1218 322 1206 342 1200 374" />
        <path d="M1250 296 C 1262 330 1274 352 1280 382" />
        <path d="M1238 298 C 1234 322 1238 340 1234 360" />
      </g>
    </g>

    <!-- 左侧台地 -->
    <path
      d="M0 474 V410 H110 L128 388 H228 L246 410 H330 L352 430 H430 V474 Z"
      fill="#6b2730"
      opacity="0.6"
    />
    <path
      d="M0 490 V398 H64 L82 370 H164 L182 398 H246 L264 420 H330 V490 Z"
      fill="#401a26"
    />

    <!-- 地面 -->
    <path
      d="M0 490 C 170 474 300 486 450 480 C 610 474 760 486 920 480 C 1090 474 1250 486 1440 470 L 1440 640 L 0 640 Z"
      fill="url(#na-ground)"
    />

    <!-- 圣火竞技场 -->
    <g>
      <ellipse cx="650" cy="470" rx="162" ry="36" fill="#27111c" />
      <path d="M500 406 H800 V470 A150 34 0 0 1 500 470 Z" fill="#321724" />
      <ellipse cx="650" cy="406" rx="150" ry="34" fill="#3d1b29" />
      <ellipse cx="650" cy="408" rx="112" ry="23" fill="#1a0a12" />
      <g fill="none" stroke="#5f2b3a" stroke-width="2" opacity="0.7">
        <path d="M512 432 A 138 30 0 0 0 788 432" />
        <path d="M526 448 A 124 27 0 0 0 774 448" />
      </g>
      <g stroke="#48202e" stroke-width="3" opacity="0.8">
        <line x1="540" y1="420" x2="540" y2="462" />
        <line x1="594" y1="437" x2="594" y2="482" />
        <line x1="650" y1="441" x2="650" y2="488" />
        <line x1="706" y1="437" x2="706" y2="482" />
        <line x1="760" y1="420" x2="760" y2="462" />
      </g>
      <!-- 旗帜 -->
      <g fill="#ff8c4a" opacity="0.55">
        <path d="M566 444 L 576 444 L 571 470 Z" />
        <path d="M724 444 L 734 444 L 729 470 Z" />
        <path d="M632 450 L 644 450 L 638 488 Z" />
        <path d="M656 450 L 668 450 L 662 488 Z" />
      </g>
      <!-- 圣火 -->
      <circle cx="650" cy="386" r="58" fill="url(#na-flame-grad)" />
      <g class="na-flame">
        <path
          d="M650 402 C 630 390 636 368 650 348 C 654 366 670 372 666 388 C 672 382 674 370 672 362 C 686 378 682 398 666 402 Z"
          fill="#ffb03a"
        />
        <path d="M650 398 C 642 390 646 376 652 364 C 656 378 662 384 660 392 Z" fill="#fff0b0" />
      </g>
      <!-- 看台火盆 -->
      <g class="na-brazier">
        <path d="M508 404 C 502 398 504 392 508 386 C 510 392 514 396 512 402 Z" fill="#ffb347" />
      </g>
      <g class="na-brazier b2">
        <path d="M792 404 C 786 398 788 392 792 386 C 794 392 798 396 796 402 Z" fill="#ffb347" />
      </g>
    </g>

    <!-- 余烬 -->
    <g class="na-embers">
      <circle
        v-for="(e, i) in embers"
        :key="i"
        class="na-ember"
        :cx="e.x"
        :cy="e.y"
        :r="e.r"
        :fill="e.c"
        :style="emberStyle(e)"
      />
    </g>

    <!-- 前景岩地 -->
    <path d="M0 640 V592 C 70 580 128 590 176 610 C 116 618 58 628 0 640 Z" fill="#120810" />
    <path d="M1440 640 V598 C 1382 584 1330 592 1292 612 C 1338 620 1388 630 1440 640 Z" fill="#120810" />
  </svg>
</template>

<style scoped>
.na-clouds {
  animation: na-cloud 62s ease-in-out infinite alternate;
}
@keyframes na-cloud {
  to { transform: translateX(28px); }
}

.na-flame {
  transform-box: fill-box;
  transform-origin: center bottom;
  animation: na-flicker 1.5s ease-in-out infinite alternate;
}
.na-brazier {
  transform-box: fill-box;
  transform-origin: center bottom;
  animation: na-flicker 1.1s ease-in-out infinite alternate;
}
.na-brazier.b2 {
  animation-delay: -0.5s;
}
@keyframes na-flicker {
  from { transform: scale(0.93, 0.96); }
  to { transform: scale(1.06, 1.05); }
}

.na-crater {
  animation: na-glow 2.6s ease-in-out infinite alternate;
}
@keyframes na-glow {
  from { opacity: 0.7; }
  to { opacity: 1; }
}
.na-lava {
  animation: na-glow 3.4s ease-in-out infinite alternate;
}

.na-plume {
  animation: na-plume 26s ease-in-out infinite alternate;
  transform-box: fill-box;
  transform-origin: center bottom;
}
@keyframes na-plume {
  to { transform: translateX(16px) scaleY(1.08); }
}

.na-ember {
  opacity: 0;
  animation-name: na-rise;
  animation-timing-function: ease-out;
  animation-iteration-count: infinite;
  will-change: transform, opacity;
}
@keyframes na-rise {
  0% {
    transform: translate(0, 0);
    opacity: 0;
  }
  12% { opacity: 0.95; }
  70% { opacity: 0.75; }
  100% {
    transform: translate(var(--dx, 18px), var(--dy, -110px));
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .na-clouds,
  .na-flame,
  .na-brazier,
  .na-crater,
  .na-lava,
  .na-plume,
  .na-ember {
    animation: none;
  }
  .na-ember {
    opacity: 0.6;
  }
}
</style>
