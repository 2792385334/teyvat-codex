<script setup>
import RegionRoute from './RegionRoute.vue'
import { liyueRoute } from '../../data/routes/liyue.js'

// 璃月「千岩商路」：只负责本国的 SVG 场景（峰林、云海、海港、浮空群玉阁、望舒客栈、层岩、归离原）
defineProps({
  spots: { type: Array, required: true },
  active: { type: Number, default: -1 },
  hover: { type: Number, default: -1 },
})
const emit = defineEmits(['hover', 'select'])
</script>

<template>
  <RegionRoute
    v-bind="liyueRoute"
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
        <linearGradient id="ly-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" class="ly-sky-a" />
          <stop offset="58%" class="ly-sky-b" />
          <stop offset="100%" class="ly-sky-c" />
        </linearGradient>
        <radialGradient id="ly-sun" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ffe3a3" stop-opacity=".5" />
          <stop offset="55%" stop-color="#e0b25c" stop-opacity=".16" />
          <stop offset="100%" stop-color="#e0b25c" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="ly-peak-g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#3a3a30" />
          <stop offset="100%" stop-color="#121a1c" />
        </linearGradient>
        <radialGradient id="ly-chasm-g" cx="50%" cy="42%" r="58%">
          <stop offset="0%" stop-color="#2f7f95" stop-opacity=".85" />
          <stop offset="48%" stop-color="#12303c" stop-opacity=".7" />
          <stop offset="100%" stop-color="#070d11" stop-opacity=".96" />
        </radialGradient>
      </defs>

      <rect width="960" height="520" fill="url(#ly-sky)" />

      <!-- 月色与云海 -->
      <circle cx="838" cy="150" r="86" fill="url(#ly-sun)" />
      <circle cx="838" cy="150" r="20" class="ly-moon" />
      <g class="ly-cloudsea" fill="none">
        <path d="M30 236 C 110 212 180 232 252 214 C 320 198 370 212 430 200" />
        <path d="M232 250 C 310 232 392 248 468 232 C 530 220 590 230 650 218" />
        <path d="M560 246 C 646 228 726 240 812 224 C 862 214 902 220 942 210" />
        <path d="M420 190 C 486 176 544 184 604 172" />
        <path d="M96 300 C 160 286 214 294 270 284" />
      </g>

      <!-- 层叠石峰（喀斯特峰林） -->
      <g class="ly-peaks">
        <!-- 后排 -->
        <g class="ly-peak-back">
          <path d="M56 300 C 62 238 76 200 92 154 C 102 190 112 240 118 300 Z" />
          <path d="M132 296 C 138 224 152 172 168 126 C 178 180 186 236 190 296 Z" />
          <path d="M468 280 C 476 200 492 144 512 96 C 528 152 540 208 546 280 Z" />
          <path d="M556 284 C 566 204 584 146 606 100 C 620 160 634 214 640 284 Z" />
          <path d="M866 302 C 872 246 886 208 902 176 C 914 212 924 254 930 302 Z" />
          <path d="M756 300 C 764 238 778 196 794 158 C 806 200 816 246 820 300 Z" />
        </g>
        <!-- 前排（暖光勾边） -->
        <g class="ly-peak-front">
          <path d="M24 322 C 32 268 48 228 68 184 C 82 230 94 272 102 322 Z" />
          <path d="M104 326 C 112 276 128 240 146 204 C 158 246 168 284 174 326 Z" />
          <path d="M500 314 C 510 250 528 206 552 168 C 568 216 580 262 586 314 Z" />
          <path d="M588 318 C 598 260 614 220 634 186 C 648 232 660 274 666 318 Z" />
          <path d="M714 312 C 724 258 740 222 760 190 C 772 232 784 270 790 312 Z" />
          <path d="M918 330 C 926 290 940 262 954 238 C 960 272 964 300 966 330 Z" />
        </g>
        <g class="ly-peak-veins" fill="none">
          <path d="M92 154 C 96 208 94 262 90 300" />
          <path d="M512 96 C 520 158 520 220 516 280" />
          <path d="M606 100 C 606 162 610 224 616 282" />
          <path d="M68 184 C 74 238 76 286 76 320" />
          <path d="M552 168 C 558 216 560 266 560 312" />
        </g>
      </g>

      <!-- 海面（左下半岛） -->
      <g class="ly-sea">
        <path class="ly-sea-plane" d="M0 356 C 120 342 260 350 396 374 C 330 404 248 450 150 520 L0 520 Z" />
        <g class="ly-waves" fill="none">
          <path class="ly-wave" d="M24 398 q 12 -6 24 0 t 24 0 t 24 0" />
          <path class="ly-wave ly-d2" d="M112 430 q 12 -6 24 0 t 24 0 t 24 0" />
          <path class="ly-wave ly-d3" d="M42 464 q 12 -6 24 0 t 24 0 t 24 0" />
          <path class="ly-wave ly-d2" d="M196 472 q 10 -5 20 0 t 20 0" />
          <path class="ly-wave" d="M262 396 q 10 -5 20 0 t 20 0" />
        </g>
        <!-- 码头与帆船 -->
        <g class="ly-boat" transform="translate(88 430)">
          <path class="ly-boat-hull" d="M-26 0 H26 L16 13 H-16 Z" />
          <path class="ly-boat-mast" d="M0 -2 V-34" />
          <path class="ly-sail" d="M2 -32 L22 -10 L2 -8 Z" />
          <path class="ly-sail ly-s2" d="M-2 -26 L-18 -10 L-2 -8 Z" />
          <path class="ly-boat-wake" d="M-34 17 q 10 4 20 0 M14 17 q 12 4 24 0" />
        </g>
        <g class="ly-boat ly-b2" transform="translate(238 444)">
          <path class="ly-boat-hull" d="M-18 0 H18 L11 9 H-11 Z" />
          <path class="ly-boat-mast" d="M0 -2 V-24" />
          <path class="ly-sail" d="M1 -22 L15 -7 L1 -6 Z" />
        </g>
      </g>

      <!-- 璃月港：码头屋宇与灯笼 -->
      <g class="ly-harbor">
        <path class="ly-hill" d="M118 374 C 150 340 200 328 246 340 C 282 350 304 366 320 388 L 300 404 C 244 392 178 392 126 402 Z" />
        <!-- 屋宇群 -->
        <g class="ly-house">
          <path d="M142 400 V372 H180 V400 Z" />
          <path class="ly-roof" d="M134 372 L161 356 L188 372 Z" />
          <path d="M186 402 V366 H226 V402 Z" />
          <path class="ly-roof" d="M178 366 L206 348 L234 366 Z" />
          <path d="M232 398 V376 H266 V398 Z" />
          <path class="ly-roof" d="M224 376 L249 360 L274 376 Z" />
          <path d="M144 406 H272" class="ly-dock" />
          <path d="M156 406 v14 M186 406 v16 M220 406 v14 M252 406 v12 M268 406 v10" class="ly-pier" />
        </g>
        <!-- 塔楼 -->
        <g class="ly-pagoda">
          <path d="M118 398 V346 H140 V398 Z" />
          <path class="ly-roof" d="M108 346 L129 328 L150 346 Z" />
          <path class="ly-roof" d="M114 366 L129 352 L144 366 Z" />
          <circle class="ly-lantern" cx="129" cy="358" r="2.4" />
        </g>
        <!-- 灯笼 -->
        <g class="ly-lanterns">
          <circle cx="98" cy="356" r="2.2" />
          <circle cx="158" cy="386" r="2" />
          <circle cx="203" cy="382" r="2.2" />
          <circle cx="248" cy="388" r="2" />
          <circle cx="288" cy="374" r="1.8" />
          <circle cx="64" cy="330" r="1.6" />
        </g>
      </g>

      <!-- 群玉阁：浮空楼阁 -->
      <g class="ly-jade">
        <ellipse cx="322" cy="176" rx="74" ry="26" class="ly-jade-glow" />
        <g class="ly-jade-float">
          <path class="ly-jade-rock" d="M282 186 C 290 200 304 212 322 222 C 340 212 354 200 362 186 C 342 194 302 194 282 186 Z" />
          <path class="ly-jade-floor" d="M286 182 H358 L350 192 H294 Z" />
          <!-- 殿身与飞檐 -->
          <path class="ly-jade-hall" d="M300 166 H344 V182 H300 Z" />
          <path class="ly-jade-roof" d="M288 166 L322 138 L356 166 Z" />
          <path class="ly-jade-roof" d="M300 152 L322 132 L344 152 Z" />
          <path class="ly-jade-ridge" d="M322 128 V116" />
          <circle class="ly-jade-orb" cx="322" cy="113" r="2.6" />
          <path class="ly-jade-pillar" d="M306 166 V182 M338 166 V182" />
          <g class="ly-jade-pendant">
            <path d="M294 186 v10 M350 186 v10" />
            <circle cx="294" cy="198" r="1.6" />
            <circle cx="350" cy="198" r="1.6" />
          </g>
        </g>
        <g class="ly-jade-stars">
          <circle cx="268" cy="142" r="1.4" />
          <circle cx="372" cy="138" r="1.2" />
          <circle cx="384" cy="172" r="1" />
          <circle cx="254" cy="174" r="1" />
        </g>
      </g>

      <!-- 绝云间：云中仙山与亭台 -->
      <g class="ly-jueyun">
        <g class="ly-cloud-ribbon" fill="none">
          <path d="M472 158 C 510 144 548 150 584 136 C 614 126 640 132 668 120" />
          <path d="M498 182 C 540 168 578 174 616 160" />
          <path d="M612 142 C 644 132 674 138 700 128" />
        </g>
        <g class="ly-pavilion">
          <path d="M540 118 V96 H566 V118 Z" />
          <path class="ly-pav-roof" d="M530 96 L553 78 L576 96 Z" />
          <path class="ly-pav-roof" d="M538 108 L553 96 L568 108 Z" />
          <path d="M553 78 V70" class="ly-pav-spire" />
        </g>
      </g>

      <!-- 望舒客栈：荻花洲高脚楼 -->
      <g class="ly-inn">
        <path class="ly-inn-cliff" d="M664 238 C 678 250 704 256 722 246 L 716 292 C 698 300 678 298 664 288 Z" />
        <g class="ly-inn-body">
          <path d="M680 220 H706 V250 H680 Z" />
          <path class="ly-inn-roof" d="M672 220 L693 202 L716 220 Z" />
          <path class="ly-inn-roof" d="M676 236 L693 222 L710 236 Z" />
          <path d="M676 250 V288 M710 250 V288" class="ly-inn-posts" />
          <path d="M684 230 h4 v6 h-4z M698 230 h4 v6 h-4z" class="ly-inn-win" />
        </g>
        <!-- 荻花 -->
        <g class="ly-reeds" fill="none">
          <path d="M648 302 q 4 -18 10 -26 M656 302 q 2 -14 8 -22 M664 304 q 3 -16 4 -28" />
          <path d="M724 298 q 4 -16 10 -24 M732 300 q 2 -14 8 -20" />
        </g>
      </g>

      <!-- 层岩巨渊：巨渊与矿道环 -->
      <g class="ly-chasm">
        <ellipse cx="806" cy="376" rx="72" ry="44" class="ly-chasm-halo" />
        <ellipse cx="806" cy="374" rx="58" ry="34" class="ly-chasm-pit" />
        <g class="ly-chasm-ring" fill="none">
          <ellipse cx="806" cy="374" rx="46" ry="26" />
          <ellipse cx="806" cy="374" rx="32" ry="17" />
          <ellipse cx="806" cy="374" rx="18" ry="9" />
        </g>
        <g class="ly-chasm-ore">
          <circle cx="778" cy="362" r="1.8" />
          <circle cx="836" cy="356" r="1.6" />
          <circle cx="848" cy="392" r="1.8" />
          <circle cx="768" cy="390" r="1.4" />
          <circle cx="812" cy="346" r="1.4" />
        </g>
        <path class="ly-chasm-rim" d="M744 360 C 762 342 790 336 812 338 C 844 342 866 358 872 380" />
      </g>

      <!-- 归离原：旧都石柱与残垣 -->
      <g class="ly-guili">
        <path class="ly-guili-hill" d="M432 438 C 470 420 540 414 592 426 C 610 430 620 438 624 446 C 560 456 490 456 432 446 Z" />
        <g class="ly-ruins">
          <path class="ly-pillar" d="M470 430 V392 H480 V430 Z" />
          <path class="ly-pillar" d="M484 430 V402 H492 V430 Z" />
          <path class="ly-pillar" d="M520 428 V386 H532 V428 Z" />
          <path class="ly-pillar" d="M560 432 V398 H570 V432 Z" />
          <path class="ly-arch" d="M532 386 C 544 374 556 376 566 386 L 566 400 C 556 388 544 388 532 400 Z" />
          <path class="ly-arch" d="M484 402 C 500 388 526 388 542 402" fill="none" />
          <path class="ly-pillar" d="M446 436 V412 H454 V436 Z" />
          <path class="ly-arch" d="M498 412 h28 v4 h-28z" />
        </g>
      </g>

      <!-- 远飞孤云与仙鹤 -->
      <g class="ly-birds" fill="none">
        <path d="M398 92 C 404 84 412 84 418 92 C 424 84 432 84 438 92" />
        <path d="M428 72 C 432 67 438 67 442 72 C 446 67 452 67 456 72" />
        <path d="M686 84 C 690 78 696 78 700 84 C 704 78 710 78 714 84" />
      </g>
      <g class="ly-dust">
        <circle cx="452" cy="222" r="1.8" />
        <circle cx="752" cy="152" r="1.6" />
        <circle cx="334" cy="300" r="1.4" />
        <circle cx="880" cy="250" r="1.6" />
        <circle cx="610" cy="300" r="1.4" />
        <circle cx="236" cy="176" r="1.4" />
        <circle cx="520" cy="132" r="1.2" />
      </g>
    </svg>
  </RegionRoute>
</template>

<style scoped>
.ly-sky-a {
  stop-color: color-mix(in srgb, var(--accent-2) 26%, #101b20);
}
.ly-sky-b {
  stop-color: #12222a;
}
.ly-sky-c {
  stop-color: #0a1216;
}
.ly-moon {
  fill: #ffe9b8;
  opacity: 0.9;
  filter: drop-shadow(0 0 14px rgba(255, 222, 150, 0.55));
}
.ly-cloudsea path {
  stroke: color-mix(in srgb, var(--accent) 32%, transparent);
  stroke-width: 1.1;
  opacity: 0.55;
  stroke-linecap: round;
  stroke-dasharray: 30 14 5 14;
  animation: ly-drift 26s linear infinite;
}
.ly-cloudsea path:nth-child(2) {
  animation-delay: -9s;
  animation-duration: 32s;
}
.ly-cloudsea path:nth-child(3) {
  animation-delay: -16s;
  animation-duration: 38s;
}
@keyframes ly-drift {
  to {
    stroke-dashoffset: -126;
  }
}
.ly-peak-back path {
  fill: #152226;
  stroke: color-mix(in srgb, var(--accent) 26%, transparent);
  stroke-width: 0.9;
}
.ly-peak-front path {
  fill: url(#ly-peak-g);
  stroke: color-mix(in srgb, var(--accent) 46%, transparent);
  stroke-width: 1;
}
.ly-peak-veins path {
  stroke: color-mix(in srgb, var(--accent) 24%, transparent);
  stroke-width: 0.9;
}
.ly-sea-plane {
  fill: color-mix(in srgb, var(--accent) 16%, #0b1a22);
  stroke: color-mix(in srgb, var(--accent) 28%, transparent);
  stroke-width: 1;
}
.ly-wave {
  stroke: color-mix(in srgb, var(--accent) 46%, transparent);
  stroke-width: 1.2;
  stroke-linecap: round;
  stroke-dasharray: 14 10 4 10;
  opacity: 0.5;
  animation: ly-wave 8s linear infinite;
}
.ly-wave.ly-d2 {
  animation-delay: -2.6s;
  animation-duration: 9.5s;
  opacity: 0.36;
}
.ly-wave.ly-d3 {
  animation-delay: -5s;
  animation-duration: 7s;
  opacity: 0.42;
}
@keyframes ly-wave {
  to {
    stroke-dashoffset: -38;
  }
}
.ly-boat-hull {
  fill: #1c1610;
  stroke: color-mix(in srgb, var(--accent-2) 70%, transparent);
  stroke-width: 1.1;
}
.ly-boat-mast {
  stroke: color-mix(in srgb, var(--accent-2) 66%, transparent);
  stroke-width: 1;
  fill: none;
}
.ly-sail {
  fill: color-mix(in srgb, var(--accent) 34%, transparent);
  stroke: color-mix(in srgb, var(--accent) 76%, transparent);
  stroke-width: 0.9;
}
.ly-sail.ly-s2 {
  fill: color-mix(in srgb, var(--accent-2) 28%, transparent);
  stroke: color-mix(in srgb, var(--accent-2) 68%, transparent);
}
.ly-boat-wake {
  fill: none;
  stroke: color-mix(in srgb, var(--accent) 40%, transparent);
  stroke-width: 1;
  stroke-dasharray: 4 5;
}
.ly-boat {
  animation: ly-bob 6.4s ease-in-out infinite;
}
.ly-boat.ly-b2 {
  animation-delay: -2.4s;
  animation-duration: 7.8s;
}
@keyframes ly-bob {
  0%,
  100% {
    translate: 0 0;
  }
  50% {
    translate: 0 -2.5px;
  }
}
.ly-hill,
.ly-inn-cliff,
.ly-guili-hill {
  fill: #152328;
  stroke: color-mix(in srgb, var(--accent) 34%, transparent);
  stroke-width: 1;
}
.ly-house path:not(.ly-roof):not(.ly-dock):not(.ly-pier) {
  fill: #1b1a16;
  stroke: color-mix(in srgb, var(--accent) 48%, transparent);
  stroke-width: 0.9;
}
.ly-roof {
  fill: color-mix(in srgb, var(--accent-2) 30%, #1b1a16);
  stroke: color-mix(in srgb, var(--accent) 70%, transparent);
  stroke-width: 0.9;
}
.ly-dock {
  stroke: color-mix(in srgb, var(--accent-2) 62%, transparent);
  stroke-width: 1.4;
  fill: none;
}
.ly-pier {
  stroke: color-mix(in srgb, var(--accent-2) 44%, transparent);
  stroke-width: 1;
}
.ly-lanterns circle,
.ly-lantern {
  fill: #ffd98a;
  filter: drop-shadow(0 0 5px rgba(255, 196, 96, 0.9));
  animation: ly-twinkle 3.6s ease-in-out infinite;
}
.ly-lanterns circle:nth-child(2n) {
  animation-delay: -1.3s;
}
.ly-lanterns circle:nth-child(3n) {
  animation-delay: -2.4s;
}
@keyframes ly-twinkle {
  0%,
  100% {
    opacity: 0.45;
  }
  50% {
    opacity: 1;
  }
}
.ly-jade-glow {
  fill: color-mix(in srgb, var(--accent) 26%, transparent);
  filter: blur(12px);
}
.ly-jade-rock {
  fill: #1a2226;
  stroke: color-mix(in srgb, var(--accent) 52%, transparent);
  stroke-width: 1;
}
.ly-jade-floor {
  fill: #231f18;
  stroke: color-mix(in srgb, var(--accent-2) 66%, transparent);
  stroke-width: 1;
}
.ly-jade-hall {
  fill: #26201a;
  stroke: color-mix(in srgb, var(--accent) 62%, transparent);
  stroke-width: 1;
}
.ly-jade-roof {
  fill: color-mix(in srgb, var(--accent-2) 42%, #231f18);
  stroke: color-mix(in srgb, var(--accent) 80%, transparent);
  stroke-width: 1;
  stroke-linejoin: round;
}
.ly-jade-ridge {
  stroke: color-mix(in srgb, var(--accent) 72%, transparent);
  stroke-width: 1.2;
  fill: none;
}
.ly-jade-orb {
  fill: #ffe9b8;
  filter: drop-shadow(0 0 6px #ffd98a);
  animation: ly-twinkle 3.2s ease-in-out infinite;
}
.ly-jade-pillar {
  stroke: color-mix(in srgb, var(--accent) 46%, transparent);
  stroke-width: 0.9;
}
.ly-jade-pendant path {
  stroke: color-mix(in srgb, var(--accent-2) 66%, transparent);
  stroke-width: 0.9;
  fill: none;
}
.ly-jade-pendant circle,
.ly-jade-stars circle {
  fill: #ffe1a0;
  opacity: 0.8;
  animation: ly-twinkle 4s ease-in-out infinite;
}
.ly-jade-float {
  animation: ly-float 7s ease-in-out infinite;
}
@keyframes ly-float {
  0%,
  100% {
    translate: 0 0;
  }
  50% {
    translate: 0 -4px;
  }
}
.ly-cloud-ribbon path {
  stroke: color-mix(in srgb, var(--accent) 40%, transparent);
  stroke-width: 1.2;
  stroke-linecap: round;
  opacity: 0.7;
}
.ly-pavilion path:not(.ly-pav-roof):not(.ly-pav-spire) {
  fill: #17262b;
  stroke: color-mix(in srgb, var(--accent-2) 58%, transparent);
  stroke-width: 0.9;
}
.ly-pav-roof {
  fill: color-mix(in srgb, var(--accent-2) 36%, #17262b);
  stroke: color-mix(in srgb, var(--accent) 72%, transparent);
  stroke-width: 0.9;
}
.ly-pav-spire {
  stroke: color-mix(in srgb, var(--accent) 70%, transparent);
  stroke-width: 1;
}
.ly-inn-body path:not(.ly-inn-roof):not(.ly-inn-posts):not(.ly-inn-win) {
  fill: #1c2326;
  stroke: color-mix(in srgb, var(--accent) 52%, transparent);
  stroke-width: 0.9;
}
.ly-inn-roof {
  fill: color-mix(in srgb, var(--accent-2) 34%, #1c2326);
  stroke: color-mix(in srgb, var(--accent) 74%, transparent);
  stroke-width: 0.9;
}
.ly-inn-posts {
  stroke: color-mix(in srgb, var(--accent-2) 54%, transparent);
  stroke-width: 1.2;
  fill: none;
}
.ly-inn-win {
  fill: #ffd98a;
  opacity: 0.9;
}
.ly-reeds path {
  stroke: color-mix(in srgb, var(--accent) 44%, transparent);
  stroke-width: 1;
  stroke-linecap: round;
}
.ly-chasm-halo {
  fill: color-mix(in srgb, #4fbbf0 18%, transparent);
  filter: blur(10px);
}
.ly-chasm-pit {
  fill: url(#ly-chasm-g);
  stroke: color-mix(in srgb, #4fbbf0 40%, var(--accent));
  stroke-width: 1;
}
.ly-chasm-ring ellipse {
  stroke: color-mix(in srgb, #7fd8e0 46%, transparent);
  stroke-width: 0.9;
  stroke-dasharray: 3 6;
  animation: ly-spin 34s linear infinite;
  transform-origin: 806px 374px;
}
.ly-chasm-ring ellipse:nth-child(2) {
  animation-direction: reverse;
  animation-duration: 24s;
}
.ly-chasm-rim {
  fill: none;
  stroke: color-mix(in srgb, var(--accent) 34%, transparent);
  stroke-width: 1.2;
}
.ly-chasm-ore circle {
  fill: #9fe8f5;
  opacity: 0.75;
  animation: ly-twinkle 3.8s ease-in-out infinite;
}
@keyframes ly-spin {
  to {
    stroke-dashoffset: -90;
  }
}
.ly-pillar {
  fill: #262a28;
  stroke: color-mix(in srgb, var(--accent) 46%, transparent);
  stroke-width: 0.9;
}
.ly-arch {
  fill: color-mix(in srgb, var(--accent) 22%, #1c2224);
  stroke: color-mix(in srgb, var(--accent) 42%, transparent);
  stroke-width: 1;
}
.ly-birds path {
  stroke: color-mix(in srgb, var(--accent) 40%, var(--ink));
  stroke-width: 1.1;
  stroke-linecap: round;
}
.ly-dust circle {
  fill: #ffe3a3;
  opacity: 0.6;
  animation: ly-twinkle 5s ease-in-out infinite;
}
.ly-dust circle:nth-child(2n) {
  animation-delay: -2s;
}
@media (prefers-reduced-motion: reduce) {
  .ly-cloudsea path,
  .ly-wave,
  .ly-boat,
  .ly-lanterns circle,
  .ly-lantern,
  .ly-jade-orb,
  .ly-jade-pendant circle,
  .ly-jade-stars circle,
  .ly-jade-float,
  .ly-chasm-ring ellipse,
  .ly-chasm-ore circle,
  .ly-dust circle {
    animation: none !important;
  }
}
</style>
