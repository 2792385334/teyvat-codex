<script setup>
import RegionRoute from './RegionRoute.vue'
import { fontaineRoute } from '../../data/routes/fontaine.js'

// 枫丹「水都长歌」：只负责本国的 SVG 场景（枫丹廷、歌剧院、露景泉、梅洛彼得堡、科学院、海露港与水道桥）
defineProps({
  spots: { type: Array, required: true },
  active: { type: Number, default: -1 },
  hover: { type: Number, default: -1 },
})
const emit = defineEmits(['hover', 'select'])
</script>

<template>
  <RegionRoute
    v-bind="fontaineRoute"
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
        <linearGradient id="ft-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" class="ft-sky-a" />
          <stop offset="56%" class="ft-sky-b" />
          <stop offset="100%" class="ft-sky-c" />
        </linearGradient>
        <linearGradient id="ft-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1c4f6b" />
          <stop offset="100%" stop-color="#0b1e2b" />
        </linearGradient>
        <linearGradient id="ft-stone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#3f5666" />
          <stop offset="100%" stop-color="#1a2732" />
        </linearGradient>
        <radialGradient id="ft-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#9fe8ff" stop-opacity=".5" />
          <stop offset="100%" stop-color="#4fbbf0" stop-opacity="0" />
        </radialGradient>
        <radialGradient id="ft-gold" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ffe6a8" stop-opacity=".5" />
          <stop offset="100%" stop-color="#e5c77c" stop-opacity="0" />
        </radialGradient>
      </defs>

      <rect width="960" height="520" fill="url(#ft-sky)" />

      <!-- 高空云层与远光 -->
      <circle cx="820" cy="120" r="110" fill="url(#ft-gold)" />
      <g class="ft-clouds" fill="none">
        <path d="M36 110 C 110 92 180 108 250 92 C 306 80 350 90 400 78" />
        <path d="M560 72 C 630 56 704 72 770 56 C 820 46 862 54 906 42" />
        <path d="M640 118 C 700 106 760 116 818 102" />
      </g>

      <!-- 水道桥（横贯中景） -->
      <g class="ft-aqueduct">
        <path class="ft-aq-deck" d="M0 282 H960" />
        <path class="ft-aq-deck2" d="M0 292 H960" />
        <g class="ft-arches" fill="none">
          <path d="M20 292 V330 C 20 314 44 314 44 330 V292" />
          <path d="M80 292 V330 C 80 314 104 314 104 330 V292" />
          <path d="M140 292 V330 C 140 314 164 314 164 330 V292" />
          <path d="M540 292 V330 C 540 314 564 314 564 330 V292" />
          <path d="M600 292 V330 C 600 314 624 314 624 330 V292" />
          <path d="M660 292 V330 C 660 314 684 314 684 330 V292" />
          <path d="M720 292 V330 C 720 314 744 314 744 330 V292" />
          <path d="M860 292 V330 C 860 314 884 314 884 330 V292" />
          <path d="M920 292 V330 C 920 314 944 314 944 330 V292" />
        </g>
      </g>

      <!-- 水面 -->
      <path class="ft-water-plane" d="M0 340 C 180 326 380 330 560 340 C 740 350 870 342 960 334 L960 520 L0 520 Z" />
      <g class="ft-waves" fill="none">
        <path class="ft-wave" d="M36 374 q 14 -7 28 0 t 28 0 t 28 0" />
        <path class="ft-wave ft-d2" d="M148 412 q 14 -7 28 0 t 28 0 t 28 0" />
        <path class="ft-wave ft-d3" d="M476 402 q 14 -7 28 0 t 28 0" />
        <path class="ft-wave ft-d2" d="M690 448 q 14 -7 28 0 t 28 0 t 28 0" />
        <path class="ft-wave" d="M820 390 q 14 -7 28 0 t 28 0" />
        <path class="ft-wave ft-d3" d="M226 470 q 12 -6 24 0 t 24 0" />
        <path class="ft-wave" d="M866 476 q 12 -6 24 0 t 24 0" />
      </g>

      <!-- 枫丹廷（左上）：主殿与钟楼 -->
      <g class="ft-court">
        <circle cx="280" cy="196" r="112" fill="url(#ft-glow)" />
        <path class="ft-court-base" d="M208 258 C 230 244 330 244 356 258 L 352 286 C 330 300 232 300 212 286 Z" />
        <g class="ft-court-body">
          <path d="M232 250 V206 H326 V250 Z" />
          <path class="ft-roof" d="M222 206 L279 166 L336 206 Z" />
          <path class="ft-roof" d="M244 226 L279 196 L314 226 Z" />
          <path d="M266 250 V222 H294 V250 Z" class="ft-facade" />
          <path class="ft-pillar" d="M238 210 V250 M252 208 V250 M312 208 V250 M322 210 V250" />
          <!-- 钟楼 -->
          <path d="M330 214 V150 H354 V214 Z" />
          <path class="ft-roof" d="M324 150 L342 122 L360 150 Z" />
          <path class="ft-spire" d="M342 122 V108" />
          <circle class="ft-clock" cx="342" cy="170" r="7" />
          <path class="ft-clock-hand" d="M342 170 V165 M342 170 L346 172" />
        </g>
        <!-- 台阶 -->
        <path class="ft-steps" d="M224 286 H340 M232 294 H332 M242 302 H322" fill="none" />
        <g class="ft-court-wins">
          <rect x="244" y="220" width="5" height="9" rx=".6" />
          <rect x="258" y="220" width="5" height="9" rx=".6" />
          <rect x="300" y="220" width="5" height="9" rx=".6" />
          <rect x="276" y="232" width="8" height="12" rx="1" />
          <rect x="274" y="164" width="5" height="8" rx=".6" />
          <rect x="282" y="164" width="5" height="8" rx=".6" />
        </g>
      </g>

      <!-- 欧庇克莱歌剧院（中上）：拱形立面与穹顶 -->
      <g class="ft-opera">
        <circle cx="444" cy="150" r="78" fill="url(#ft-glow)" />
        <path class="ft-opera-base" d="M378 214 C 404 200 484 200 510 214 L 506 244 C 480 256 408 256 382 244 Z" />
        <g class="ft-opera-body">
          <path d="M394 214 V170 C 394 146 416 130 444 130 C 472 130 494 146 494 170 V214 Z" />
          <path class="ft-opera-arch" d="M418 214 V178 C 418 160 430 150 444 150 C 458 150 470 160 470 178 V214 Z" fill="none" />
          <path class="ft-pillar" d="M400 174 V214 M488 174 V214 M424 150 C 430 140 438 134 444 132 M464 150 C 458 140 450 134 444 132" />
          <path class="ft-opera-dome" d="M414 146 C 418 122 432 112 444 112 C 456 112 470 122 474 146 Z" />
          <path class="ft-spire" d="M444 112 V96" />
          <circle class="ft-orb" cx="444" cy="92" r="2.6" />
          <path class="ft-opera-arch2" d="M432 214 V184 C 432 174 438 168 444 168 C 450 168 456 174 456 184 V214 Z" fill="none" />
        </g>
        <path class="ft-steps" d="M386 244 H502 M394 252 H494" fill="none" />
        <g class="ft-candles">
          <circle cx="408" cy="190" r="1.8" />
          <circle cx="480" cy="190" r="1.8" />
        </g>
      </g>

      <!-- 露景泉（中央）：喷泉与池环 -->
      <g class="ft-fountain">
        <ellipse cx="486" cy="274" rx="62" ry="20" class="ft-basin" />
        <ellipse cx="486" cy="270" rx="52" ry="15" class="ft-basin-ring" fill="none" />
        <g class="ft-jet" fill="none">
          <path d="M480 270 C 476 246 480 232 486 220" />
          <path d="M492 270 C 496 248 492 234 486 220" />
          <path d="M486 270 V216" />
          <path d="M472 268 C 462 260 458 248 462 238" />
          <path d="M500 268 C 510 260 514 248 510 238" />
        </g>
        <g class="ft-droplets">
          <circle cx="486" cy="208" r="1.6" />
          <circle cx="474" cy="226" r="1.2" />
          <circle cx="498" cy="224" r="1.4" />
          <circle cx="462" cy="234" r="1.1" />
          <circle cx="510" cy="232" r="1.1" />
        </g>
      </g>

      <!-- 梅洛彼得堡（左下）：水下穹顶 -->
      <g class="ft-meropide">
        <ellipse cx="360" cy="404" rx="78" ry="42" class="ft-under-glow" />
        <g class="ft-fort">
          <path class="ft-fort-dome" d="M312 414 C 312 382 336 364 360 364 C 384 364 408 382 408 414 Z" />
          <path class="ft-fort-rib" d="M360 364 V414 M330 376 C 338 392 340 404 340 414 M390 376 C 382 392 380 404 380 414" fill="none" />
          <path class="ft-fort-tier" d="M300 414 H420 L 410 430 H310 Z" />
          <path class="ft-fort-base" d="M298 430 H422 L 414 460 C 386 470 334 470 306 460 Z" />
          <path class="ft-fort-windows" d="M326 438 h6 v8 h-6z M344 438 h6 v8 h-6z M368 438 h6 v8 h-6z M386 438 h6 v8 h-6z" />
        </g>
        <g class="ft-pipes" fill="none">
          <path d="M420 442 C 440 446 450 456 452 470" />
          <path d="M300 444 C 284 450 276 460 274 472" />
        </g>
        <g class="ft-bubbles">
          <circle cx="330" cy="356" r="2.4" />
          <circle cx="386" cy="346" r="1.8" />
          <circle cx="404" cy="358" r="1.4" />
          <circle cx="312" cy="342" r="1.4" />
          <circle cx="356" cy="336" r="1.2" />
        </g>
      </g>

      <!-- 枫丹科学院（右下）：齿轮与尖塔 -->
      <g class="ft-institute">
        <circle cx="620" cy="390" r="70" fill="url(#ft-glow)" />
        <g class="ft-inst-base">
          <path d="M570 420 C 584 404 656 404 670 420 L 666 446 C 640 456 598 456 574 446 Z" />
          <path d="M590 420 V392 H646 V420 Z" />
          <path class="ft-inst-roof" d="M584 392 L618 368 L652 392 Z" />
          <path class="ft-inst-tower" d="M606 392 V352 H630 V392 Z" />
          <path class="ft-inst-roof" d="M600 352 L618 330 L636 352 Z" />
          <path class="ft-spire" d="M618 330 V316" />
          <rect class="ft-inst-win" x="599" y="402" width="5" height="7" rx=".6" />
          <rect class="ft-inst-win" x="632" y="402" width="5" height="7" rx=".6" />
          <rect class="ft-inst-win" x="612" y="360" width="5" height="8" rx="0.6" />
        </g>
        <!-- 齿轮 -->
        <g class="ft-gear" transform="translate(672 410)">
          <circle r="15" />
          <circle r="6" class="ft-gear-hole" />
          <path d="M0 -20 V-15 M0 20 V15 M-20 0 H-15 M20 0 H15 M-14 -14 L-10.5 -10.5 M14 14 L10.5 10.5 M14 -14 L10.5 -10.5 M-14 14 L-10.5 10.5" />
        </g>
        <g class="ft-gear ft-g2" transform="translate(566 424)">
          <circle r="10" />
          <circle r="4" class="ft-gear-hole" />
          <path d="M0 -14 V-10 M0 14 V10 M-14 0 H-10 M14 0 H10" />
        </g>
      </g>

      <!-- 海露港（右上）：灯塔、升降机与帆船 -->
      <g class="ft-romaritime">
        <path class="ft-pier" d="M744 262 C 774 246 842 244 878 258 C 896 266 902 282 894 298 C 858 312 796 310 760 296 C 744 288 738 276 744 262 Z" />
        <g class="ft-light">
          <path class="ft-lighthouse" d="M806 254 L812 194 H832 L838 254 Z" />
          <path class="ft-lh-stripe" d="M810 224 H834" />
          <path class="ft-lh-cap" d="M808 194 L822 174 L836 194 Z" />
          <circle class="ft-lh-lamp" cx="822" cy="186" r="4" />
          <path class="ft-lh-beam" d="M822 186 L760 160 M822 186 L886 164" />
        </g>
        <!-- 港口升降机架 -->
        <g class="ft-lift" fill="none">
          <path d="M752 254 V218 H776 V254" />
          <path d="M758 254 V226 M770 254 V226" />
          <path d="M752 226 H776" />
        </g>
        <g class="ft-ship" transform="translate(868 282)">
          <path class="ft-ship-hull" d="M-22 0 H22 L12 10 H-12 Z" />
          <path class="ft-ship-mast" d="M0 -2 V-28" />
          <path class="ft-ship-sail" d="M2 -26 L16 -8 L2 -6 Z" />
        </g>
        <g class="ft-port-lamps">
          <circle cx="776" cy="244" r="2" />
          <circle cx="878" cy="252" r="1.8" />
        </g>
      </g>

      <!-- 气泡与星点 -->
      <g class="ft-bubbles-float">
        <circle cx="112" cy="312" r="2" />
        <circle cx="520" cy="336" r="1.6" />
        <circle cx="660" cy="318" r="1.8" />
        <circle cx="912" cy="330" r="1.4" />
      </g>
    </svg>
  </RegionRoute>
</template>

<style scoped>
.ft-sky-a {
  stop-color: color-mix(in srgb, var(--accent) 30%, #0e1c27);
}
.ft-sky-b {
  stop-color: #132a3a;
}
.ft-sky-c {
  stop-color: #0b1924;
}
.ft-clouds path {
  stroke: color-mix(in srgb, var(--accent) 34%, transparent);
  stroke-width: 1.1;
  stroke-linecap: round;
  stroke-dasharray: 28 12 5 12;
  opacity: 0.5;
  animation: ft-drift 32s linear infinite;
}
.ft-clouds path:nth-child(2) {
  animation-delay: -12s;
  animation-duration: 38s;
}
@keyframes ft-drift {
  to {
    stroke-dashoffset: -114;
  }
}
.ft-aq-deck,
.ft-aq-deck2 {
  stroke: color-mix(in srgb, var(--accent) 42%, transparent);
  stroke-width: 1.6;
}
.ft-aq-deck2 {
  stroke-width: 1;
  opacity: 0.6;
}
.ft-arches path {
  stroke: color-mix(in srgb, var(--accent) 32%, transparent);
  stroke-width: 1.4;
  opacity: 0.7;
}
.ft-water-plane {
  fill: url(#ft-water);
  stroke: color-mix(in srgb, var(--accent) 30%, transparent);
  stroke-width: 1;
}
.ft-wave {
  stroke: color-mix(in srgb, var(--accent) 48%, transparent);
  stroke-width: 1.2;
  stroke-linecap: round;
  stroke-dasharray: 14 10 4 10;
  opacity: 0.5;
  animation: ft-wave 8.6s linear infinite;
}
.ft-wave.ft-d2 {
  animation-delay: -2.8s;
  animation-duration: 10s;
  opacity: 0.35;
}
.ft-wave.ft-d3 {
  animation-delay: -5.4s;
  animation-duration: 7.4s;
  opacity: 0.42;
}
@keyframes ft-wave {
  to {
    stroke-dashoffset: -38;
  }
}
.ft-court-base,
.ft-opera-base,
.ft-inst-base path:first-child {
  fill: #1b2f3d;
  stroke: color-mix(in srgb, var(--accent) 46%, transparent);
  stroke-width: 1.1;
}
.ft-court-body path:not(.ft-roof):not(.ft-facade):not(.ft-pillar):not(.ft-spire),
.ft-opera-body path:not(.ft-opera-arch):not(.ft-opera-arch2):not(.ft-pillar):not(.ft-opera-dome):not(.ft-spire),
.ft-inst-base path:not(:first-child):not(.ft-inst-roof):not(.ft-inst-win) {
  fill: url(#ft-stone);
  stroke: color-mix(in srgb, var(--accent) 54%, transparent);
  stroke-width: 0.9;
}
.ft-roof,
.ft-opera-dome,
.ft-inst-roof {
  fill: color-mix(in srgb, var(--accent) 26%, #2a3f4f);
  stroke: color-mix(in srgb, var(--accent-2) 60%, transparent);
  stroke-width: 1;
  stroke-linejoin: round;
}
.ft-opera-dome {
  fill: color-mix(in srgb, var(--accent-2) 28%, #2a3f4f);
}
.ft-facade {
  fill: #223a4a;
  stroke: color-mix(in srgb, var(--accent-2) 52%, transparent);
  stroke-width: 0.9;
}
.ft-pillar,
.ft-spire {
  stroke: color-mix(in srgb, var(--accent-2) 62%, transparent);
  stroke-width: 1;
  fill: none;
  stroke-linecap: round;
}
.ft-clock {
  fill: #f5ead0;
  stroke: color-mix(in srgb, var(--accent-2) 84%, transparent);
  stroke-width: 1.2;
}
.ft-clock-hand {
  stroke: #33281a;
  stroke-width: 1.1;
  stroke-linecap: round;
  fill: none;
}
.ft-steps {
  stroke: color-mix(in srgb, var(--accent) 40%, transparent);
  stroke-width: 1;
  stroke-linecap: round;
}
.ft-court-wins rect,
.ft-inst-win {
  fill: #ffe6a8;
  opacity: 0.85;
  animation: ft-flicker 5s ease-in-out infinite;
}
.ft-court-wins rect:nth-child(2n) {
  animation-delay: -1.6s;
}
@keyframes ft-flicker {
  0%,
  100% {
    opacity: 0.5;
  }
  50% {
    opacity: 1;
  }
}
.ft-opera-arch,
.ft-opera-arch2 {
  stroke: color-mix(in srgb, var(--accent-2) 66%, transparent);
  stroke-width: 1.3;
}
.ft-orb {
  fill: #ffe6a8;
  filter: drop-shadow(0 0 6px #ffd166);
  animation: ft-flicker 3.4s ease-in-out infinite;
}
.ft-candles circle {
  fill: #ffe6a8;
  filter: drop-shadow(0 0 5px #ffd166);
  animation: ft-flicker 3.8s ease-in-out infinite;
}
.ft-basin {
  fill: color-mix(in srgb, var(--accent) 20%, #1d3140);
  stroke: color-mix(in srgb, var(--accent) 56%, transparent);
  stroke-width: 1.1;
}
.ft-basin-ring {
  stroke: color-mix(in srgb, var(--accent-2) 44%, transparent);
  stroke-width: 1;
  stroke-dasharray: 3 6;
}
.ft-jet path {
  stroke: color-mix(in srgb, #bfefff 70%, transparent);
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-dasharray: 20 9;
  animation: ft-jet 2.6s linear infinite;
}
@keyframes ft-jet {
  to {
    stroke-dashoffset: -29;
  }
}
.ft-droplets circle {
  fill: #cdefff;
  opacity: 0.7;
  animation: ft-flicker 2.6s ease-in-out infinite;
}
.ft-droplets circle:nth-child(2n) {
  animation-delay: -1s;
}
.ft-under-glow {
  fill: color-mix(in srgb, var(--accent) 20%, transparent);
  filter: blur(12px);
}
.ft-fort-dome {
  fill: #1e3747;
  stroke: color-mix(in srgb, var(--accent) 52%, transparent);
  stroke-width: 1.1;
}
.ft-fort-rib {
  stroke: color-mix(in srgb, var(--accent) 36%, transparent);
  stroke-width: 0.9;
}
.ft-fort-tier {
  fill: #223f50;
  stroke: color-mix(in srgb, var(--accent-2) 50%, transparent);
  stroke-width: 1;
}
.ft-fort-base {
  fill: #152a38;
  stroke: color-mix(in srgb, var(--accent) 40%, transparent);
  stroke-width: 1;
}
.ft-fort-windows {
  fill: #ffe6a8;
  opacity: 0.75;
}
.ft-pipes path {
  stroke: color-mix(in srgb, var(--accent-2) 46%, transparent);
  stroke-width: 1.4;
  stroke-linecap: round;
}
.ft-bubbles circle,
.ft-bubbles-float circle {
  fill: none;
  stroke: color-mix(in srgb, #bfefff 62%, transparent);
  stroke-width: 1;
  opacity: 0.6;
  animation: ft-rise 6.4s ease-in-out infinite;
}
.ft-bubbles circle:nth-child(2) {
  animation-delay: -1.8s;
}
.ft-bubbles circle:nth-child(3) {
  animation-delay: -3.4s;
}
.ft-bubbles circle:nth-child(4) {
  animation-delay: -4.8s;
}
@keyframes ft-rise {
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
.ft-inst-tower {
  fill: #223a4a;
  stroke: color-mix(in srgb, var(--accent) 52%, transparent);
  stroke-width: 0.9;
}
.ft-gear circle:first-child {
  fill: none;
  stroke: color-mix(in srgb, var(--accent-2) 66%, transparent);
  stroke-width: 2;
  stroke-dasharray: 5 3;
}
.ft-gear-circle,
.ft-gear-hole {
  fill: none;
  stroke: color-mix(in srgb, var(--accent-2) 56%, transparent);
  stroke-width: 1.3;
}
.ft-gear path {
  stroke: color-mix(in srgb, var(--accent-2) 62%, transparent);
  stroke-width: 1.4;
  stroke-linecap: round;
}
.ft-gear {
  animation: ft-rotate 18s linear infinite;
  transform-box: fill-box;
  transform-origin: center;
}
.ft-gear.ft-g2 {
  animation-direction: reverse;
  animation-duration: 12s;
}
@keyframes ft-rotate {
  to {
    rotate: 360deg;
  }
}
.ft-pier {
  fill: #1d3342;
  stroke: color-mix(in srgb, var(--accent) 44%, transparent);
  stroke-width: 1.1;
}
.ft-lighthouse {
  fill: #dce9ef;
  stroke: color-mix(in srgb, var(--accent) 66%, transparent);
  stroke-width: 1.1;
}
.ft-lh-stripe {
  stroke: color-mix(in srgb, var(--accent) 72%, #ff7a7a);
  stroke-width: 4;
}
.ft-lh-cap {
  fill: #2b4254;
  stroke: color-mix(in srgb, var(--accent-2) 66%, transparent);
  stroke-width: 1;
}
.ft-lh-lamp {
  fill: #fff3c4;
  filter: drop-shadow(0 0 8px #ffe6a8);
  animation: ft-flicker 3s ease-in-out infinite;
}
.ft-lh-beam {
  stroke: color-mix(in srgb, #ffe6a8 40%, transparent);
  stroke-width: 1.4;
  stroke-linecap: round;
  stroke-dasharray: 6 8;
  opacity: 0.7;
}
.ft-lift path {
  stroke: color-mix(in srgb, var(--accent-2) 56%, transparent);
  stroke-width: 1.3;
  stroke-linecap: round;
}
.ft-ship {
  animation: ft-bob 6.8s ease-in-out infinite;
}
.ft-ship-hull {
  fill: #172936;
  stroke: color-mix(in srgb, var(--accent-2) 68%, transparent);
  stroke-width: 1;
}
.ft-ship-mast {
  stroke: color-mix(in srgb, var(--accent-2) 60%, transparent);
  stroke-width: 1.1;
}
.ft-ship-sail {
  fill: color-mix(in srgb, var(--accent) 34%, transparent);
  stroke: color-mix(in srgb, var(--accent) 74%, transparent);
  stroke-width: 0.9;
}
@keyframes ft-bob {
  0%,
  100% {
    translate: 0 0;
  }
  50% {
    translate: 0 -2.5px;
  }
}
.ft-port-lamps circle {
  fill: #ffe6a8;
  filter: drop-shadow(0 0 5px #ffd166);
  animation: ft-flicker 3.6s ease-in-out infinite;
}
.ft-bubbles-float circle {
  animation-delay: -2.6s;
  animation-duration: 8s;
}
@media (prefers-reduced-motion: reduce) {
  .ft-clouds path,
  .ft-wave,
  .ft-court-wins rect,
  .ft-inst-win,
  .ft-orb,
  .ft-candles circle,
  .ft-jet path,
  .ft-droplets circle,
  .ft-bubbles circle,
  .ft-bubbles-float circle,
  .ft-gear,
  .ft-lh-lamp,
  .ft-lh-beam,
  .ft-ship,
  .ft-port-lamps circle {
    animation: none !important;
  }
}
</style>
