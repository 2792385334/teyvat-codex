<script setup>
import RegionRoute from './RegionRoute.vue'
import { inazumaRoute } from '../../data/routes/inazuma.js'

// 稻妻「鸣神巡礼」：只负责本国的 SVG 场景（群岛、鸣神大社樱树与鸟居、稻妻城、离岛港、无想刃狭间、海祇岛、清籁岛雷云）
defineProps({
  spots: { type: Array, required: true },
  active: { type: Number, default: -1 },
  hover: { type: Number, default: -1 },
})
const emit = defineEmits(['hover', 'select'])
</script>

<template>
  <RegionRoute
    v-bind="inazumaRoute"
    :spots="spots"
    :active="active"
    :hover="hover"
    @hover="emit('hover', $event)"
    @select="(i, trigger) => emit('select', i, trigger)"
  >
    <svg
      class="trail-svg"
      viewBox="0 0 960 520"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="iz-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" class="iz-sky-a" />
          <stop offset="56%" class="iz-sky-b" />
          <stop offset="100%" class="iz-sky-c" />
        </linearGradient>
        <radialGradient id="iz-moon" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ffe1ef" stop-opacity=".45" />
          <stop offset="55%" stop-color="#b78cf0" stop-opacity=".16" />
          <stop offset="100%" stop-color="#b78cf0" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="iz-isle" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#2c2440" />
          <stop offset="100%" stop-color="#12131f" />
        </linearGradient>
        <radialGradient id="iz-storm" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#e6d6ff" stop-opacity=".75" />
          <stop offset="45%" stop-color="#8a63d6" stop-opacity=".45" />
          <stop offset="100%" stop-color="#3a2b5a" stop-opacity="0" />
        </radialGradient>
        <radialGradient id="iz-gorge" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stop-color="#d9b8ff" stop-opacity=".8" />
          <stop offset="45%" stop-color="#6b3fa8" stop-opacity=".5" />
          <stop offset="100%" stop-color="#1c1730" stop-opacity="0" />
        </radialGradient>
      </defs>

      <rect width="960" height="520" fill="url(#iz-sky)" />

      <!-- 淡紫月轮与远云 -->
      <circle cx="864" cy="146" r="94" fill="url(#iz-moon)" />
      <circle cx="864" cy="146" r="26" class="iz-moon" />
      <g class="iz-clouds" fill="none">
        <path d="M40 136 C 110 120 170 134 236 120 C 290 108 340 118 396 106" />
        <path d="M560 96 C 626 82 690 96 754 82 C 804 72 848 80 898 68" />
        <path d="M620 146 C 680 136 736 146 792 134" />
      </g>

      <!-- 海面 -->
      <path class="iz-sea" d="M0 318 C 200 300 420 304 620 316 C 780 326 880 320 960 310 L960 520 L0 520 Z" />
      <g class="iz-waves" fill="none">
        <path class="iz-wave" d="M44 350 q 14 -7 28 0 t 28 0 t 28 0" />
        <path class="iz-wave iz-d2" d="M160 386 q 14 -7 28 0 t 28 0 t 28 0" />
        <path class="iz-wave iz-d3" d="M742 372 q 14 -7 28 0 t 28 0" />
        <path class="iz-wave iz-d2" d="M544 442 q 14 -7 28 0 t 28 0 t 28 0" />
        <path class="iz-wave" d="M700 462 q 12 -6 24 0 t 24 0" />
        <path class="iz-wave iz-d3" d="M232 470 q 12 -6 24 0 t 24 0" />
        <path class="iz-wave" d="M880 406 q 12 -6 24 0 t 24 0" />
      </g>

      <!-- 离岛（右上）：港口与栈桥 -->
      <g class="iz-ritou">
        <path class="iz-isle" d="M620 232 C 646 206 704 200 744 214 C 770 222 784 236 788 254 C 748 268 686 268 636 256 Z" />
        <path class="iz-isle-sm" d="M730 288 C 754 274 792 274 812 288 C 792 302 752 302 730 288 Z" />
        <!-- 栈桥与屋舍 -->
        <g class="iz-port">
          <path class="iz-dock" d="M652 252 H754" />
          <path class="iz-pier" d="M668 252 v12 M692 252 v14 M718 252 v12 M742 252 v10" />
          <path class="iz-house" d="M700 236 V212 H730 V236 Z" />
          <path class="iz-roof" d="M692 212 L715 194 L738 212 Z" />
          <path class="iz-roof" d="M700 224 L715 212 L730 224 Z" />
          <!-- 小舟与灯 -->
          <g class="iz-boat" transform="translate(636 276)">
            <path class="iz-boat-hull" d="M-16 0 H16 L9 8 H-9 Z" />
            <path class="iz-boat-mast" d="M0 -2 V-20" />
            <path class="iz-sail" d="M1 -18 L12 -5 L1 -4 Z" />
          </g>
          <circle class="iz-lantern" cx="676" cy="244" r="2" />
          <circle class="iz-lantern iz-l2" cx="760" cy="242" r="1.8" />
        </g>
      </g>

      <!-- 稻妻城（左中）：天守阁 -->
      <g class="iz-city">
        <path class="iz-isle" d="M200 286 C 224 256 286 244 336 256 C 368 264 384 282 384 302 C 340 318 258 316 208 304 Z" />
        <g class="iz-castle">
          <path class="iz-castle-base" d="M268 250 V216 H314 V250 Z" />
          <path class="iz-castle-mid" d="M278 216 V190 H304 V216 Z" />
          <path class="iz-roof" d="M258 216 L291 190 L324 216 Z" />
          <path class="iz-roof" d="M270 190 L291 166 L312 190 Z" />
          <path class="iz-roof" d="M280 166 L291 148 L302 166 Z" />
          <path class="iz-spire" d="M291 148 V136" />
          <path class="iz-win" d="M284 230 h4 v7 h-4z M296 230 h4 v7 h-4z M280 202 h4 v6 h-4z M298 202 h4 v6 h-4z" />
        </g>
        <!-- 樱花丛 -->
        <g class="iz-bloom">
          <circle cx="230" cy="272" r="3" />
          <circle cx="342" cy="268" r="2.6" />
          <circle cx="354" cy="280" r="2" />
        </g>
      </g>

      <!-- 鸣神大社（中上）：神山、樱树、鸟居 -->
      <g class="iz-narukami">
        <path class="iz-mount" d="M394 246 C 418 196 444 156 470 122 C 498 160 528 204 552 246 Z" />
        <!-- 樱树 -->
        <g class="iz-sakura">
          <path class="iz-trunk" d="M450 198 C 452 180 448 166 458 150 C 468 164 466 182 468 198 Z" />
          <g class="iz-canopy">
            <circle cx="432" cy="136" r="22" />
            <circle cx="462" cy="118" r="26" />
            <circle cx="492" cy="138" r="20" />
            <circle cx="446" cy="152" r="16" />
            <circle cx="480" cy="156" r="15" />
          </g>
          <g class="iz-petals-static">
            <circle cx="424" cy="126" r="1.6" />
            <circle cx="472" cy="108" r="1.6" />
            <circle cx="500" cy="130" r="1.4" />
            <circle cx="450" cy="142" r="1.4" />
          </g>
        </g>
        <!-- 鸟居 -->
        <g class="iz-torii" transform="translate(506 196)">
          <path d="M-16 0 H16" class="iz-torii-top" />
          <path d="M-13 7 H13" class="iz-torii-top" />
          <path d="M-10 0 V30 M10 0 V30" class="iz-torii-post" />
          <path d="M-13 10 H13" class="iz-torii-post" />
        </g>
        <!-- 山道石阶 -->
        <path class="iz-steps" d="M470 208 C 484 224 496 236 508 250" fill="none" />
      </g>

      <!-- 无想刃狭间（右侧）：断崖与雷光裂谷 -->
      <g class="iz-gorge">
        <ellipse cx="806" cy="340" rx="74" ry="50" fill="url(#iz-gorge)" />
        <path class="iz-cliff-l" d="M742 300 C 756 316 774 330 794 338 L 794 382 C 770 374 748 358 734 338 Z" />
        <path class="iz-cliff-r" d="M878 292 C 864 314 846 330 822 340 L 822 384 C 846 374 868 356 882 334 Z" />
        <g class="iz-rift" fill="none">
          <path class="iz-rift-line" d="M792 310 L808 330 L798 346 L816 364 L806 386" />
          <path class="iz-rift-spark" d="M808 330 L824 344 L814 356 L830 368" />
        </g>
      </g>

      <!-- 海祇岛（中下）：珊瑚宫 -->
      <g class="iz-watatsumi">
        <path class="iz-isle" d="M540 436 C 564 404 634 398 678 416 C 702 426 714 442 712 458 C 664 474 590 472 556 458 Z" />
        <g class="iz-palace">
          <path class="iz-dome" d="M576 436 C 578 408 602 390 628 390 C 654 390 678 408 680 436 Z" />
          <path class="iz-dome-rib" d="M628 390 V436 M602 398 C 612 412 614 424 614 436 M654 398 C 644 412 642 424 642 436" fill="none" />
          <path class="iz-roof" d="M596 436 H660 L668 448 H588 Z" />
          <circle class="iz-pearl" cx="628" cy="382" r="3.4" />
          <!-- 珊瑚枝 -->
          <g class="iz-coral" fill="none">
            <path d="M562 454 q -2 -14 6 -20 M566 444 q -8 -4 -10 -12 M570 436 q 6 -6 4 -14" />
            <path d="M690 450 q 4 -12 -2 -20 M686 442 q 8 -4 10 -12" />
          </g>
        </g>
        <g class="iz-bubbles">
          <circle cx="556" cy="410" r="2" />
          <circle cx="700" cy="404" r="1.6" />
          <circle cx="720" cy="424" r="1.2" />
        </g>
      </g>

      <!-- 清籁岛（左下）：雷云漩涡 -->
      <g class="iz-seirai">
        <path class="iz-isle" d="M320 382 C 344 360 396 354 432 366 C 452 374 462 388 458 402 C 420 414 354 412 330 398 Z" />
        <circle cx="386" cy="322" r="62" fill="url(#iz-storm)" />
        <g class="iz-vortex" fill="none">
          <path d="M386 296 C 408 296 422 308 418 324 C 414 342 388 348 370 338 C 354 328 356 308 374 300 C 394 292 418 302 428 320" />
          <path class="iz-vortex-2" d="M350 334 C 360 352 390 358 412 348 C 432 338 438 316 424 300" />
        </g>
        <g class="iz-bolts">
          <path class="iz-bolt" d="M392 288 L382 312 L394 310 L384 336" />
          <path class="iz-bolt iz-b2" d="M418 300 L410 318 L420 318 L412 338" />
        </g>
        <g class="iz-dead-trees" fill="none">
          <path d="M420 392 q 0 -20 6 -28 M426 372 q 8 -4 12 -14 M424 378 q -8 -2 -12 -10" />
          <path d="M350 394 q 0 -16 -4 -24 M346 376 q -8 -4 -10 -12" />
        </g>
      </g>

      <!-- 飘落的樱花瓣 -->
      <g class="iz-fall">
        <path d="M300 190 q 3 -3 6 0 q 3 3 0 6 q -3 1 -6 -6z" />
        <path d="M470 222 q 3 -3 6 0 q 3 3 0 6 q -3 1 -6 -6z" />
        <path d="M610 150 q 2 -2 5 0 q 2 2 0 5 q -2 1 -5 -5z" />
        <path d="M700 316 q 2 -2 5 0 q 2 2 0 5 q -2 1 -5 -5z" />
        <path d="M240 340 q 2 -2 5 0 q 2 2 0 5 q -2 1 -5 -5z" />
        <path d="M540 86 q 2 -2 5 0 q 2 2 0 5 q -2 1 -5 -5z" />
        <path d="M820 206 q 2 -2 5 0 q 2 2 0 5 q -2 1 -5 -5z" />
      </g>
    </svg>
  </RegionRoute>
</template>

<style scoped>
.iz-sky-a {
  stop-color: color-mix(in srgb, var(--accent) 30%, #10131f);
}
.iz-sky-b {
  stop-color: #1a1830;
}
.iz-sky-c {
  stop-color: #0d101c;
}
.iz-moon {
  fill: #ffe1ef;
  opacity: 0.88;
  filter: drop-shadow(0 0 16px rgba(255, 190, 225, 0.55));
}
.iz-clouds path {
  stroke: color-mix(in srgb, var(--accent) 34%, transparent);
  stroke-width: 1.1;
  stroke-linecap: round;
  stroke-dasharray: 26 12 5 12;
  opacity: 0.5;
  animation: iz-drift 30s linear infinite;
}
.iz-clouds path:nth-child(2) {
  animation-delay: -12s;
  animation-duration: 36s;
}
@keyframes iz-drift {
  to {
    stroke-dashoffset: -110;
  }
}
.iz-sea {
  fill: color-mix(in srgb, #23506b 40%, #131428);
  stroke: color-mix(in srgb, var(--accent) 26%, transparent);
  stroke-width: 1;
}
.iz-wave {
  stroke: color-mix(in srgb, var(--accent) 46%, transparent);
  stroke-width: 1.2;
  stroke-linecap: round;
  stroke-dasharray: 14 10 4 10;
  opacity: 0.5;
  animation: iz-wave 9s linear infinite;
}
.iz-wave.iz-d2 {
  animation-delay: -3s;
  animation-duration: 10.5s;
  opacity: 0.35;
}
.iz-wave.iz-d3 {
  animation-delay: -6s;
  animation-duration: 8s;
  opacity: 0.42;
}
@keyframes iz-wave {
  to {
    stroke-dashoffset: -38;
  }
}
.iz-isle {
  fill: url(#iz-isle);
  stroke: color-mix(in srgb, var(--accent) 42%, transparent);
  stroke-width: 1.1;
}
.iz-isle-sm {
  fill: #1b1b2c;
  stroke: color-mix(in srgb, var(--accent) 32%, transparent);
  stroke-width: 1;
}
.iz-dock {
  stroke: color-mix(in srgb, var(--accent-2) 60%, transparent);
  stroke-width: 1.5;
  fill: none;
}
.iz-pier {
  stroke: color-mix(in srgb, var(--accent-2) 42%, transparent);
  stroke-width: 1;
}
.iz-house {
  fill: #211c30;
  stroke: color-mix(in srgb, var(--accent) 52%, transparent);
  stroke-width: 0.9;
}
.iz-roof {
  fill: color-mix(in srgb, var(--accent-2) 32%, #211c30);
  stroke: color-mix(in srgb, var(--accent-2) 70%, transparent);
  stroke-width: 0.9;
  stroke-linejoin: round;
}
.iz-boat {
  animation: iz-bob 6.8s ease-in-out infinite;
}
.iz-boat-hull {
  fill: #171526;
  stroke: color-mix(in srgb, var(--accent-2) 66%, transparent);
  stroke-width: 1;
}
.iz-boat-mast {
  stroke: color-mix(in srgb, var(--accent-2) 60%, transparent);
  stroke-width: 1;
}
.iz-sail {
  fill: color-mix(in srgb, var(--accent) 32%, transparent);
  stroke: color-mix(in srgb, var(--accent) 72%, transparent);
  stroke-width: 0.9;
}
.iz-lantern {
  fill: #ffd7e2;
  filter: drop-shadow(0 0 5px rgba(255, 170, 200, 0.9));
  animation: iz-twinkle 3.6s ease-in-out infinite;
}
.iz-lantern.iz-l2 {
  animation-delay: -1.6s;
}
@keyframes iz-bob {
  0%,
  100% {
    translate: 0 0;
  }
  50% {
    translate: 0 -2.5px;
  }
}
@keyframes iz-twinkle {
  0%,
  100% {
    opacity: 0.45;
  }
  50% {
    opacity: 1;
  }
}
.iz-castle-base,
.iz-castle-mid {
  fill: #262038;
  stroke: color-mix(in srgb, var(--accent) 56%, transparent);
  stroke-width: 1;
}
.iz-spire {
  stroke: color-mix(in srgb, var(--accent-2) 72%, transparent);
  stroke-width: 1.2;
}
.iz-win {
  fill: #ffd7a3;
  opacity: 0.85;
}
.iz-bloom circle {
  fill: #ffb7d2;
  opacity: 0.8;
}
.iz-mount {
  fill: #1e2136;
  stroke: color-mix(in srgb, var(--accent) 42%, transparent);
  stroke-width: 1.1;
}
.iz-trunk {
  fill: #241a2c;
  stroke: color-mix(in srgb, var(--accent-2) 48%, transparent);
  stroke-width: 0.9;
}
.iz-canopy circle {
  fill: color-mix(in srgb, var(--accent-2) 46%, #3a2440);
  stroke: color-mix(in srgb, var(--accent-2) 76%, transparent);
  stroke-width: 1;
  opacity: 0.92;
}
.iz-petals-static circle {
  fill: #ffe0ec;
  opacity: 0.8;
  animation: iz-twinkle 4.2s ease-in-out infinite;
}
.iz-torii-top {
  stroke: var(--accent-2);
  stroke-width: 2.6;
  stroke-linecap: round;
}
.iz-torii-post {
  stroke: color-mix(in srgb, var(--accent-2) 82%, transparent);
  stroke-width: 2;
  stroke-linecap: round;
  fill: none;
}
.iz-steps {
  stroke: color-mix(in srgb, var(--accent) 40%, transparent);
  stroke-width: 1.2;
  stroke-dasharray: 4 5;
}
.iz-cliff-l,
.iz-cliff-r {
  fill: #1d1a2c;
  stroke: color-mix(in srgb, var(--accent) 44%, transparent);
  stroke-width: 1.1;
}
.iz-rift-line {
  stroke: #f0dcff;
  stroke-width: 2;
  stroke-linejoin: round;
  filter: drop-shadow(0 0 6px #c79bff);
  animation: iz-flash 2.8s ease-in-out infinite;
}
.iz-rift-spark {
  stroke: color-mix(in srgb, var(--accent) 80%, #ffffff);
  stroke-width: 1.2;
  opacity: 0.7;
  animation: iz-twinkle 2.2s ease-in-out infinite;
}
@keyframes iz-flash {
  0%,
  100% {
    opacity: 0.55;
  }
  50% {
    opacity: 1;
  }
}
.iz-dome {
  fill: color-mix(in srgb, #3fa0b8 34%, #202642);
  stroke: color-mix(in srgb, var(--accent) 62%, transparent);
  stroke-width: 1.1;
}
.iz-dome-rib {
  stroke: color-mix(in srgb, var(--accent) 44%, transparent);
  stroke-width: 0.9;
}
.iz-pearl {
  fill: #ffe6f2;
  filter: drop-shadow(0 0 6px #ffc0dd);
  animation: iz-twinkle 3.4s ease-in-out infinite;
}
.iz-coral path {
  stroke: #ff9ec4;
  stroke-width: 1.4;
  stroke-linecap: round;
}
.iz-bubbles circle {
  fill: none;
  stroke: color-mix(in srgb, var(--accent) 56%, #ffffff);
  stroke-width: 1;
  opacity: 0.6;
  animation: iz-bubble 6s ease-in-out infinite;
}
.iz-bubbles circle:nth-child(2) {
  animation-delay: -2s;
}
.iz-bubbles circle:nth-child(3) {
  animation-delay: -4s;
}
@keyframes iz-bubble {
  0% {
    translate: 0 6px;
    opacity: 0;
  }
  30% {
    opacity: 0.65;
  }
  100% {
    translate: 0 -18px;
    opacity: 0;
  }
}
.iz-vortex path {
  stroke: color-mix(in srgb, var(--accent) 76%, #ffffff);
  stroke-width: 1.4;
  stroke-linecap: round;
  opacity: 0.7;
}
.iz-vortex-2 {
  stroke-dasharray: 18 10;
  animation: iz-spin 10s linear infinite;
  transform-origin: 386px 322px;
}
@keyframes iz-spin {
  to {
    stroke-dashoffset: -56;
  }
}
.iz-bolt {
  fill: none;
  stroke: #efe2ff;
  stroke-width: 1.6;
  stroke-linejoin: round;
  filter: drop-shadow(0 0 5px #b78cf0);
  animation: iz-flash 2.2s ease-in-out infinite;
}
.iz-bolt.iz-b2 {
  animation-delay: -1.1s;
  animation-duration: 3s;
}
.iz-dead-trees path {
  stroke: color-mix(in srgb, var(--accent) 40%, var(--ink));
  stroke-width: 1.2;
  stroke-linecap: round;
}
.iz-fall path {
  fill: color-mix(in srgb, var(--accent-2) 64%, #ffffff);
  opacity: 0.7;
  animation: iz-petal 12s linear infinite;
}
.iz-fall path:nth-child(2n) {
  animation-delay: -4s;
  animation-duration: 15s;
}
.iz-fall path:nth-child(3n) {
  animation-delay: -8s;
  animation-duration: 10s;
}
@keyframes iz-petal {
  0% {
    translate: 0 -16px;
    rotate: 0deg;
    opacity: 0;
  }
  12% {
    opacity: 0.8;
  }
  100% {
    translate: 26px 46px;
    rotate: 180deg;
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .iz-clouds path,
  .iz-wave,
  .iz-boat,
  .iz-lantern,
  .iz-petals-static circle,
  .iz-rift-line,
  .iz-rift-spark,
  .iz-pearl,
  .iz-bubbles circle,
  .iz-vortex-2,
  .iz-bolt,
  .iz-fall path {
    animation: none !important;
  }
  .iz-fall {
    display: none;
  }
}
</style>
