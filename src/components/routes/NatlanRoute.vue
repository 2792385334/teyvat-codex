<script setup>
import RegionRoute from './RegionRoute.vue'
import { natlanRoute } from '../../data/routes/natlan.js'

// 纳塔「燃火征途」：只负责本国的 SVG 场景（圣火竞技场、悬木人巨木、流泉温泉、回声峡谷晶石、烟谜主迷雾、花羽会热气球）
defineProps({
  spots: { type: Array, required: true },
  active: { type: Number, default: -1 },
  hover: { type: Number, default: -1 },
})
const emit = defineEmits(['hover', 'select'])
</script>

<template>
  <RegionRoute
    v-bind="natlanRoute"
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
        <linearGradient id="nt-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" class="nt-sky-a" />
          <stop offset="52%" class="nt-sky-b" />
          <stop offset="100%" class="nt-sky-c" />
        </linearGradient>
        <linearGradient id="nt-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#5a2a20" />
          <stop offset="100%" stop-color="#1c1311" />
        </linearGradient>
        <linearGradient id="nt-lava" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#ffb347" />
          <stop offset="55%" stop-color="#f26d4f" />
          <stop offset="100%" stop-color="#ffd166" />
        </linearGradient>
        <radialGradient id="nt-sun" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ffd166" stop-opacity=".55" />
          <stop offset="100%" stop-color="#f26d4f" stop-opacity="0" />
        </radialGradient>
        <radialGradient id="nt-hot" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#7ff0e0" stop-opacity=".55" />
          <stop offset="100%" stop-color="#2b8f9c" stop-opacity="0" />
        </radialGradient>
        <radialGradient id="nt-crystal" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ffd166" stop-opacity=".55" />
          <stop offset="100%" stop-color="#f26d4f" stop-opacity="0" />
        </radialGradient>
      </defs>

      <rect width="960" height="520" fill="url(#nt-sky)" />

      <!-- 落日与烟尘 -->
      <circle cx="820" cy="132" r="120" fill="url(#nt-sun)" />
      <circle cx="820" cy="132" r="34" class="nt-sun" />
      <g class="nt-smoke" fill="none">
        <path d="M80 120 C 150 100 210 114 280 96 C 340 80 390 92 448 78" />
        <path d="M520 120 C 590 102 662 116 730 98" />
        <path d="M610 170 C 660 160 706 168 750 154" />
      </g>

      <!-- 远山与火山口 -->
      <g class="nt-mounts">
        <path class="nt-mount-back" d="M0 300 L 90 220 L 170 268 L 270 186 L 360 260 L 450 206 L 560 276 L 690 196 L 790 262 L 890 212 L 960 266 L960 360 L0 360 Z" />
        <path class="nt-volcano" d="M646 292 L 760 150 L 874 292 Z" />
        <path class="nt-crater" d="M742 168 L 760 150 L 778 168 L 766 174 L 752 174 Z" />
        <path class="nt-crater-glow" d="M750 154 C 756 136 768 136 772 152" fill="none" />
      </g>

      <!-- 地面 -->
      <path class="nt-ground-plane" d="M0 306 C 180 288 380 294 560 306 C 740 318 870 310 960 298 L960 520 L0 520 Z" />
      <!-- 熔岩河 -->
      <g class="nt-lava">
        <path class="nt-lava-glow" d="M760 292 C 730 330 690 350 640 372 C 590 394 560 430 540 520" fill="none" />
        <path class="nt-lava-flow" d="M760 292 C 730 330 690 350 640 372 C 590 394 560 430 540 520" fill="none" />
        <path class="nt-lava-glow" d="M760 292 C 800 326 840 352 900 372 C 930 382 948 400 960 420" fill="none" />
        <path class="nt-lava-flow" d="M760 292 C 800 326 840 352 900 372 C 930 382 948 400 960 420" fill="none" />
      </g>

      <!-- 圣火竞技场（左上） -->
      <g class="nt-stadium">
        <ellipse cx="292" cy="186" rx="96" ry="34" class="nt-arena-glow" />
        <path class="nt-arena-wall" d="M206 186 C 210 148 246 128 292 128 C 338 128 374 148 378 186 Z" />
        <path class="nt-arena-ring" d="M198 184 C 204 210 242 226 292 226 C 342 226 380 210 386 184" fill="none" />
        <path class="nt-arena-rim" d="M214 182 C 224 160 252 148 292 148 C 332 148 360 160 370 182" fill="none" />
        <g class="nt-arena-pillars" fill="none">
          <path d="M220 182 V156 M248 168 V142 M292 160 V132 M336 168 V142 M364 182 V156" />
        </g>
        <!-- 圣火盆 -->
        <g class="nt-brazier" transform="translate(292 136)">
          <path class="nt-bowl" d="M-14 0 H14 L8 10 H-8 Z" />
          <g class="nt-flame">
            <path d="M0 0 C -10 -8 -6 -20 0 -30 C 3 -20 11 -16 8 -6 C 5 -1 3 0 0 0 Z" />
            <path class="nt-flame-inner" d="M0 -2 C -4 -8 -2 -14 0 -20 C 2 -14 5 -10 3 -5 C 2 -2 1 -2 0 -2 Z" />
          </g>
        </g>
        <g class="nt-torches">
          <circle cx="206" cy="176" r="2.2" />
          <circle cx="378" cy="176" r="2.2" />
          <circle cx="242" cy="160" r="1.8" />
          <circle cx="342" cy="160" r="1.8" />
        </g>
      </g>

      <!-- 悬木人（中部）：巨木与树冠聚落 -->
      <g class="nt-canopy">
        <circle cx="456" cy="264" r="100" fill="url(#nt-sun)" opacity=".45" />
        <path class="nt-tree-trunk" d="M436 330 C 442 296 434 266 450 240 C 460 224 454 208 456 196 C 460 208 470 224 474 242 C 486 272 472 300 476 330 Z" />
        <path class="nt-tree-root" d="M432 332 C 414 342 398 346 384 348 M480 332 C 498 342 512 346 526 346 M444 334 C 438 350 438 362 442 372 M468 334 C 474 350 476 360 472 370" fill="none" />
        <g class="nt-tree-crown">
          <path d="M394 236 C 378 214 388 184 414 178 C 418 156 448 146 468 160 C 492 150 518 166 516 190 C 540 200 540 230 518 242 C 494 256 418 256 394 236 Z" />
          <path class="nt-leaf-line" d="M408 214 C 432 200 464 198 494 212" fill="none" />
          <path class="nt-leaf-line" d="M422 186 C 446 176 472 176 494 186" fill="none" />
        </g>
        <!-- 树上吊屋 -->
        <g class="nt-hut">
          <path d="M414 246 V224 H442 V246 Z" />
          <path class="nt-hut-roof" d="M406 224 L428 208 L450 224 Z" />
          <path d="M466 250 V228 H492 V250 Z" />
          <path class="nt-hut-roof" d="M458 228 L479 212 L500 228 Z" />
          <path class="nt-rope" d="M428 246 V268 M479 250 V274 M410 246 L398 260 M496 250 L508 262" fill="none" />
          <rect class="nt-win" x="422" y="230" width="4" height="6" rx=".5" />
          <rect class="nt-win" x="474" y="234" width="4" height="6" rx=".5" />
        </g>
      </g>

      <!-- 流泉之众（右上）：温泉水池与蒸汽 -->
      <g class="nt-springs">
        <circle cx="632" cy="184" r="84" fill="url(#nt-hot)" />
        <g class="nt-terrace">
          <path class="nt-pool" d="M562 196 C 562 178 592 166 632 166 C 672 166 702 178 702 196 C 702 214 672 226 632 226 C 592 226 562 214 562 196 Z" />
          <path class="nt-pool-rim" d="M570 196 C 572 182 598 172 632 172 C 666 172 692 182 694 196" fill="none" />
          <path class="nt-pool" d="M592 244 C 592 232 610 224 632 224 C 654 224 672 232 672 244 C 672 256 654 264 632 264 C 610 264 592 256 592 244 Z" />
          <path class="nt-pool-rim" d="M598 244 C 600 236 614 230 632 230 C 650 230 664 236 666 244" fill="none" />
          <path class="nt-pool" d="M700 240 C 700 232 712 226 726 226 C 740 226 752 232 752 240 C 752 248 740 254 726 254 C 712 254 700 248 700 240 Z" />
        </g>
        <g class="nt-steam" fill="none">
          <path d="M604 160 C 596 144 608 132 600 116" />
          <path d="M632 152 C 624 134 638 122 630 104" />
          <path d="M660 162 C 652 146 664 134 656 118" />
        </g>
        <g class="nt-springs-rocks">
          <path d="M548 214 C 554 204 566 202 574 210 C 566 220 554 222 548 214 Z" />
          <path d="M690 208 C 698 198 712 200 718 210 C 710 220 696 218 690 208 Z" />
        </g>
      </g>

      <!-- 回声之子（右侧）：峡谷与晶石 -->
      <g class="nt-echoes">
        <circle cx="760" cy="340" r="86" fill="url(#nt-crystal)" />
        <g class="nt-canyon">
          <path class="nt-canyon-l" d="M686 386 C 706 352 726 328 750 308 L 764 342 C 748 356 732 374 720 394 Z" />
          <path class="nt-canyon-r" d="M848 372 C 834 344 816 320 794 304 L 782 340 C 800 354 814 370 824 390 Z" />
        </g>
        <g class="nt-crystals">
          <path class="nt-crystal-shard" d="M748 364 L756 328 L766 364 Z" />
          <path class="nt-crystal-shard nt-c2" d="M766 370 L780 336 L790 370 Z" />
          <path class="nt-crystal-shard nt-c3" d="M730 376 L740 350 L750 376 Z" />
          <path class="nt-crystal-shard nt-c4" d="M790 378 L800 356 L810 378 Z" />
        </g>
        <!-- 彩绘图腾 -->
        <g class="nt-totem">
          <path d="M706 384 V342 H720 V384 Z" />
          <path class="nt-totem-wing" d="M706 350 L688 338 L700 334 L714 346 Z M720 350 L738 338 L726 334 L712 346 Z" />
          <circle class="nt-totem-eye" cx="713" cy="358" r="2.4" />
        </g>
      </g>

      <!-- 烟谜主（中下）：迷雾与黑曜石柱 -->
      <g class="nt-nightwind">
        <g class="nt-mist" fill="none">
          <path d="M500 404 C 540 392 580 400 618 390 C 648 382 674 388 700 380" />
          <path d="M486 426 C 528 414 574 422 616 412 C 650 404 678 410 710 400" />
          <path d="M516 446 C 556 436 602 442 640 432" />
        </g>
        <g class="nt-obsidian">
          <path d="M540 460 L548 418 L558 460 Z" />
          <path d="M566 456 L578 408 L590 456 Z" />
          <path d="M594 462 L604 426 L614 462 Z" />
          <path d="M526 468 L534 440 L542 468 Z" />
        </g>
        <g class="nt-spirit">
          <circle cx="576" cy="396" r="2" />
          <circle cx="606" cy="388" r="1.6" />
          <circle cx="558" cy="408" r="1.4" />
        </g>
      </g>

      <!-- 花羽会（左下）：热气球与羽饰 -->
      <g class="nt-flowerfeather">
        <g class="nt-balloon">
          <path class="nt-b-env" d="M342 346 C 342 326 354 314 368 314 C 382 314 394 326 394 346 C 394 358 384 366 376 370 H 360 C 352 366 342 358 342 346 Z" />
          <path class="nt-b-stripe" d="M368 314 V370 M352 322 C 356 336 356 356 360 370 M384 322 C 380 336 380 356 376 370" fill="none" />
          <path class="nt-b-basket" d="M361 376 H375 L372 384 H364 Z" />
          <path class="nt-b-rope" d="M362 370 L361 376 M374 370 L375 376" fill="none" />
          <path class="nt-b-flame" d="M368 380 C 364 376 366 372 368 368 C 370 372 372 376 368 380 Z" />
        </g>
        <g class="nt-balloon nt-b2">
          <path class="nt-b-env" d="M404 322 C 404 308 413 300 423 300 C 433 300 442 308 442 322 C 442 330 435 336 430 339 H 416 C 411 336 404 330 404 322 Z" />
          <path class="nt-b-stripe" d="M423 300 V339" fill="none" />
          <path class="nt-b-basket" d="M418 343 H428 L426 349 H420 Z" />
        </g>
        <g class="nt-feathers">
          <path d="M312 320 C 330 308 344 312 352 326 C 338 328 324 328 312 320 Z" />
          <path d="M310 338 C 326 332 338 334 348 344 C 336 346 322 344 310 338 Z" />
          <path d="M326 300 C 338 294 350 298 358 306 C 348 308 336 306 326 300 Z" />
        </g>
        <path class="nt-grass" d="M300 398 C 328 388 362 388 392 398 C 362 406 328 406 300 398 Z" />
      </g>

      <!-- 飞散的火星 -->
      <g class="nt-embers">
        <circle cx="150" cy="240" r="1.8" />
        <circle cx="236" cy="120" r="1.4" />
        <circle cx="404" cy="96" r="1.6" />
        <circle cx="520" cy="170" r="1.4" />
        <circle cx="712" cy="126" r="1.8" />
        <circle cx="888" cy="222" r="1.5" />
        <circle cx="668" cy="300" r="1.6" />
        <circle cx="470" cy="360" r="1.4" />
        <circle cx="850" cy="420" r="1.6" />
        <circle cx="180" cy="420" r="1.4" />
      </g>
    </svg>
  </RegionRoute>
</template>

<style scoped>
.nt-sky-a {
  stop-color: color-mix(in srgb, var(--accent-2) 22%, #20141a);
}
.nt-sky-b {
  stop-color: #321a1a;
}
.nt-sky-c {
  stop-color: #160f10;
}
.nt-sun {
  fill: #ffd9a0;
  opacity: 0.9;
  filter: drop-shadow(0 0 18px rgba(255, 170, 90, 0.6));
}
.nt-smoke path {
  stroke: color-mix(in srgb, var(--accent-2) 30%, transparent);
  stroke-width: 1.1;
  stroke-linecap: round;
  stroke-dasharray: 26 14 5 14;
  opacity: 0.45;
  animation: nt-drift 30s linear infinite;
}
.nt-smoke path:nth-child(2) {
  animation-delay: -10s;
  animation-duration: 36s;
}
@keyframes nt-drift {
  to {
    stroke-dashoffset: -112;
  }
}
.nt-mount-back {
  fill: #3a1d18;
  stroke: color-mix(in srgb, var(--accent) 34%, transparent);
  stroke-width: 1;
}
.nt-volcano {
  fill: #2c1512;
  stroke: color-mix(in srgb, var(--accent) 52%, transparent);
  stroke-width: 1.1;
}
.nt-crater {
  fill: #ffb347;
  opacity: 0.85;
  filter: drop-shadow(0 0 6px #ff8a3c);
}
.nt-crater-glow {
  stroke: color-mix(in srgb, var(--accent-2) 60%, transparent);
  stroke-width: 3;
  stroke-linecap: round;
  stroke-dasharray: 8 10;
  opacity: 0.7;
  animation: nt-dash 7s linear infinite;
}
.nt-ground-plane {
  fill: url(#nt-ground);
  stroke: color-mix(in srgb, var(--accent) 36%, transparent);
  stroke-width: 1;
}
.nt-lava-glow {
  stroke: color-mix(in srgb, var(--accent) 40%, transparent);
  stroke-width: 15;
  stroke-linecap: round;
  filter: blur(8px);
}
.nt-lava-flow {
  stroke: url(#nt-lava);
  stroke-width: 3.4;
  stroke-linecap: round;
  stroke-dasharray: 26 10 6 10;
  opacity: 0.85;
  animation: nt-dash 12s linear infinite;
}
@keyframes nt-dash {
  to {
    stroke-dashoffset: -96;
  }
}
.nt-arena-glow {
  fill: color-mix(in srgb, var(--accent) 22%, transparent);
  filter: blur(10px);
}
.nt-arena-wall {
  fill: #40221c;
  stroke: color-mix(in srgb, var(--accent-2) 58%, transparent);
  stroke-width: 1.1;
}
.nt-arena-ring {
  stroke: color-mix(in srgb, var(--accent-2) 72%, transparent);
  stroke-width: 2;
  stroke-linecap: round;
}
.nt-arena-rim {
  stroke: color-mix(in srgb, var(--accent-2) 42%, transparent);
  stroke-width: 1.1;
  stroke-dasharray: 4 5;
}
.nt-arena-pillars path {
  stroke: color-mix(in srgb, var(--accent-2) 68%, transparent);
  stroke-width: 1.8;
  stroke-linecap: round;
}
.nt-bowl {
  fill: #2c1512;
  stroke: color-mix(in srgb, var(--accent-2) 76%, transparent);
  stroke-width: 1.1;
}
.nt-flame path {
  fill: #ff9a3c;
  filter: drop-shadow(0 0 8px rgba(255, 140, 60, 0.9));
  transform-origin: 0 0;
  animation: nt-flick 1.8s ease-in-out infinite;
}
.nt-flame .nt-flame-inner {
  fill: #ffe6a8;
}
@keyframes nt-flick {
  0%,
  100% {
    scale: 1 1;
  }
  50% {
    scale: 0.92 1.12;
  }
}
.nt-torches circle,
.nt-spirit circle {
  fill: #ffd166;
  filter: drop-shadow(0 0 5px #ff9a3c);
  animation: nt-twinkle 3.2s ease-in-out infinite;
}
.nt-torches circle:nth-child(2n),
.nt-spirit circle:nth-child(2n) {
  animation-delay: -1.4s;
}
@keyframes nt-twinkle {
  0%,
  100% {
    opacity: 0.4;
  }
  50% {
    opacity: 1;
  }
}
.nt-tree-trunk {
  fill: #35201a;
  stroke: color-mix(in srgb, var(--accent-2) 52%, transparent);
  stroke-width: 1.1;
}
.nt-tree-root {
  stroke: color-mix(in srgb, var(--accent-2) 40%, transparent);
  stroke-width: 1.4;
  stroke-linecap: round;
}
.nt-tree-crown {
  fill: color-mix(in srgb, #b8532a 40%, #233020);
  stroke: color-mix(in srgb, var(--accent-2) 66%, transparent);
  stroke-width: 1.2;
}
.nt-leaf-line {
  stroke: color-mix(in srgb, var(--accent-2) 38%, transparent);
  stroke-width: 1.1;
  stroke-linecap: round;
}
.nt-hut path:not(.nt-hut-roof):not(.nt-rope) {
  fill: #2a1e1a;
  stroke: color-mix(in srgb, var(--accent-2) 60%, transparent);
  stroke-width: 0.9;
}
.nt-hut-roof {
  fill: color-mix(in srgb, var(--accent) 36%, #2a1e1a);
  stroke: color-mix(in srgb, var(--accent-2) 70%, transparent);
  stroke-width: 0.9;
}
.nt-rope {
  stroke: color-mix(in srgb, var(--accent-2) 50%, transparent);
  stroke-width: 1;
}
.nt-win {
  fill: #ffe08a;
  opacity: 0.9;
}
.nt-pool {
  fill: color-mix(in srgb, #3fb7b0 44%, #16302f);
  stroke: color-mix(in srgb, #8ff5e6 64%, transparent);
  stroke-width: 1.1;
}
.nt-pool-rim {
  stroke: color-mix(in srgb, #b9fff4 46%, transparent);
  stroke-width: 1;
  stroke-dasharray: 3 6;
}
.nt-steam path {
  stroke: color-mix(in srgb, #d6fff6 50%, transparent);
  stroke-width: 1.6;
  stroke-linecap: round;
  opacity: 0.55;
  animation: nt-steam 6s ease-in-out infinite;
}
.nt-steam path:nth-child(2) {
  animation-delay: -2s;
}
.nt-steam path:nth-child(3) {
  animation-delay: -4s;
}
@keyframes nt-steam {
  0% {
    translate: 0 6px;
    opacity: 0;
  }
  35% {
    opacity: 0.6;
  }
  100% {
    translate: 0 -22px;
    opacity: 0;
  }
}
.nt-springs-rocks path {
  fill: #2a1d1a;
  stroke: color-mix(in srgb, var(--accent) 44%, transparent);
  stroke-width: 1;
}
.nt-canyon-l,
.nt-canyon-r {
  fill: #351d18;
  stroke: color-mix(in srgb, var(--accent) 50%, transparent);
  stroke-width: 1.1;
}
.nt-crystal-shard {
  fill: color-mix(in srgb, var(--accent-2) 62%, #ff8a3c);
  stroke: #ffe9b0;
  stroke-width: 0.9;
  filter: drop-shadow(0 0 6px rgba(255, 180, 80, 0.6));
  animation: nt-glow 3.8s ease-in-out infinite;
}
.nt-crystal-shard.nt-c2 {
  animation-delay: -1.2s;
}
.nt-crystal-shard.nt-c3 {
  animation-delay: -2.2s;
}
.nt-crystal-shard.nt-c4 {
  animation-delay: -3s;
}
@keyframes nt-glow {
  0%,
  100% {
    opacity: 0.65;
  }
  50% {
    opacity: 1;
  }
}
.nt-totem path:not(.nt-totem-wing) {
  fill: #2c1c18;
  stroke: color-mix(in srgb, var(--accent-2) 62%, transparent);
  stroke-width: 1;
}
.nt-totem-wing {
  fill: color-mix(in srgb, var(--accent-2) 46%, #2c1c18);
  stroke: color-mix(in srgb, var(--accent-2) 76%, transparent);
  stroke-width: 0.9;
}
.nt-totem-eye {
  fill: #ffd166;
  filter: drop-shadow(0 0 5px #ff9a3c);
}
.nt-mist path {
  stroke: color-mix(in srgb, #c8b6ff 42%, transparent);
  stroke-width: 2;
  stroke-linecap: round;
  stroke-dasharray: 36 18 8 18;
  opacity: 0.5;
  animation: nt-dash 18s linear infinite;
}
.nt-obsidian path {
  fill: #1d1622;
  stroke: color-mix(in srgb, #b79bff 54%, transparent);
  stroke-width: 1;
}
.nt-balloon {
  animation: nt-bob 7s ease-in-out infinite;
}
.nt-balloon.nt-b2 {
  animation-delay: -2.4s;
  animation-duration: 8.6s;
}
@keyframes nt-bob {
  0%,
  100% {
    translate: 0 0;
  }
  50% {
    translate: 0 -4px;
  }
}
.nt-b-env {
  fill: color-mix(in srgb, var(--accent) 44%, #ffd166);
  stroke: #ffe9b0;
  stroke-width: 1.1;
}
.nt-b-stripe {
  stroke: color-mix(in srgb, #7a2e1e 66%, transparent);
  stroke-width: 0.9;
}
.nt-b-basket {
  fill: #3a241a;
  stroke: color-mix(in srgb, var(--accent-2) 66%, transparent);
  stroke-width: 0.8;
}
.nt-b-rope {
  stroke: color-mix(in srgb, var(--accent-2) 62%, transparent);
  stroke-width: 0.8;
}
.nt-b-flame {
  fill: #ffe08a;
  filter: drop-shadow(0 0 4px #ffb347);
}
.nt-feathers path {
  fill: color-mix(in srgb, var(--accent) 42%, #ffd166);
  stroke: color-mix(in srgb, var(--accent-2) 70%, transparent);
  stroke-width: 0.8;
}
.nt-grass {
  fill: #3a2b1c;
  stroke: color-mix(in srgb, var(--accent) 34%, transparent);
  stroke-width: 1;
}
.nt-embers circle {
  fill: #ffcf8a;
  opacity: 0.7;
  animation: nt-rise 8s linear infinite;
}
.nt-embers circle:nth-child(2n) {
  animation-delay: -2.6s;
  animation-duration: 10s;
}
.nt-embers circle:nth-child(3n) {
  animation-delay: -5s;
  animation-duration: 7s;
}
@keyframes nt-rise {
  0% {
    translate: 0 10px;
    opacity: 0;
  }
  20% {
    opacity: 0.8;
  }
  100% {
    translate: 6px -26px;
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .nt-smoke path,
  .nt-crater-glow,
  .nt-lava-flow,
  .nt-flame path,
  .nt-torches circle,
  .nt-spirit circle,
  .nt-steam path,
  .nt-crystal-shard,
  .nt-mist path,
  .nt-balloon,
  .nt-embers circle {
    animation: none !important;
  }
}
</style>
