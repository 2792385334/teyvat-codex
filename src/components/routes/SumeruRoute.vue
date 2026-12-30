<script setup>
import RegionRoute from './RegionRoute.vue'
import { sumeruRoute } from '../../data/routes/sumeru.js'

// 须弥「智慧行纪」：只负责本国的 SVG 场景（巨树城、雨林与化城郭、桓那兰那梦境、赤王陵沙海、奥摩斯港、阿如村）
defineProps({
  spots: { type: Array, required: true },
  active: { type: Number, default: -1 },
  hover: { type: Number, default: -1 },
})
const emit = defineEmits(['hover', 'select'])
</script>

<template>
  <RegionRoute
    v-bind="sumeruRoute"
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
        <linearGradient id="sm-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" class="sm-sky-a" />
          <stop offset="52%" class="sm-sky-b" />
          <stop offset="100%" class="sm-sky-c" />
        </linearGradient>
        <linearGradient id="sm-rain" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1c4032" />
          <stop offset="100%" stop-color="#0f2119" />
        </linearGradient>
        <linearGradient id="sm-dune" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#8a6a34" />
          <stop offset="100%" stop-color="#3c2e1a" />
        </linearGradient>
        <radialGradient id="sm-tree-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#c8f58a" stop-opacity=".42" />
          <stop offset="100%" stop-color="#9ccf4a" stop-opacity="0" />
        </radialGradient>
        <radialGradient id="sm-dream" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#e6b8ff" stop-opacity=".5" />
          <stop offset="100%" stop-color="#7bd9c8" stop-opacity="0" />
        </radialGradient>
      </defs>

      <rect width="960" height="520" fill="url(#sm-sky)" />

      <!-- 远空光尘 -->
      <g class="sm-stars">
        <circle cx="120" cy="72" r="1.4" />
        <circle cx="204" cy="120" r="1.2" />
        <circle cx="360" cy="66" r="1.5" />
        <circle cx="474" cy="104" r="1.2" />
        <circle cx="620" cy="76" r="1.4" />
        <circle cx="742" cy="62" r="1.2" />
        <circle cx="842" cy="128" r="1.5" />
        <circle cx="900" cy="84" r="1.2" />
      </g>

      <!-- 雨林地表（左）与沙海（右） -->
      <path class="sm-forest-floor" d="M0 300 C 150 274 330 280 520 312 C 600 326 620 366 600 420 C 520 470 420 500 280 520 L0 520 Z" />
      <path class="sm-desert" d="M510 350 C 600 320 730 316 850 330 C 906 336 940 352 960 372 L960 520 L420 520 C 460 470 470 400 510 350 Z" />
      <g class="sm-dunes" fill="none">
        <path d="M560 392 C 640 368 720 376 800 356 C 856 342 904 350 950 338" />
        <path d="M520 438 C 610 410 700 420 790 398 C 850 384 900 390 944 378" />
        <path d="M560 480 C 650 456 748 464 842 442" />
      </g>

      <!-- 巨树城（左上）：须弥城 -->
      <g class="sm-city">
        <circle cx="280" cy="170" r="132" fill="url(#sm-tree-glow)" />
        <path class="sm-trunk" d="M252 320 C 258 272 246 236 268 196 C 282 172 282 150 280 126 C 282 150 290 172 302 196 C 320 232 306 274 314 320 Z" />
        <path class="sm-root" d="M248 320 C 232 332 212 340 198 348 M316 320 C 334 332 352 338 368 344 M262 322 C 254 340 254 354 258 366 M300 322 C 308 340 310 352 306 364" fill="none" />
        <!-- 树冠 -->
        <g class="sm-canopy">
          <circle cx="212" cy="146" r="38" />
          <circle cx="262" cy="106" r="46" />
          <circle cx="322" cy="112" r="44" />
          <circle cx="356" cy="162" r="34" />
          <circle cx="282" cy="164" r="38" />
          <circle cx="232" cy="184" r="30" />
          <circle cx="334" cy="192" r="28" />
        </g>
        <g class="sm-canopy-line" fill="none">
          <path d="M198 148 C 226 132 252 134 276 146" />
          <path d="M250 98 C 280 84 312 88 338 102" />
          <path d="M310 150 C 334 144 356 150 374 164" />
          <path d="M232 186 C 258 174 286 176 306 188" />
        </g>
        <!-- 树上屋舍与栈道 -->
        <g class="sm-city-houses">
          <path d="M244 194 V172 H266 V194 Z" />
          <path class="sm-roof" d="M238 172 L255 156 L272 172 Z" />
          <path d="M292 150 V128 H314 V150 Z" />
          <path class="sm-roof" d="M286 128 L303 112 L320 128 Z" />
          <path d="M228 200 C 250 210 300 212 330 200" fill="none" class="sm-walk" />
          <path d="M264 186 V200 M292 180 V204 M316 172 V202" class="sm-walk" fill="none" />
          <rect class="sm-win" x="250" y="178" width="4" height="6" rx=".6" />
          <rect class="sm-win" x="298" y="134" width="4" height="6" rx=".6" />
        </g>
        <!-- 垂藤 -->
        <g class="sm-vines" fill="none">
          <path d="M206 182 q -4 24 4 40 M222 196 q 4 20 -2 34 M338 186 q 6 22 0 38 M350 176 q 8 18 2 30" />
        </g>
      </g>

      <!-- 化城郭（雨林中）：高脚屋与河流 -->
      <g class="sm-gandharva">
        <path class="sm-river" d="M352 300 C 384 316 414 332 454 338 C 480 342 500 352 512 372" fill="none" />
        <g class="sm-leaf">
          <path d="M352 334 C 336 312 340 286 360 274 C 360 298 360 318 352 334 Z" />
          <path d="M372 346 C 392 326 418 320 438 330 C 416 342 396 350 372 346 Z" />
          <path d="M320 356 C 312 330 322 304 342 294 C 340 318 334 342 320 356 Z" />
        </g>
        <!-- 高脚屋 -->
        <g class="sm-huts">
          <path d="M380 310 H414 V326 H380 Z" />
          <path class="sm-roof" d="M372 310 L397 292 L422 310 Z" />
          <path d="M384 326 V342 M396 326 V344 M408 326 V342" class="sm-stilt" />
          <path d="M418 320 H442 V332 H418 Z" />
          <path class="sm-roof" d="M412 320 L430 306 L448 320 Z" />
          <path d="M424 332 V344 M438 332 V344" class="sm-stilt" />
          <rect class="sm-win" x="388" y="314" width="4" height="5" rx=".5" />
          <rect class="sm-win" x="400" y="314" width="4" height="5" rx=".5" />
        </g>
      </g>

      <!-- 桓那兰那（中下）：梦境巨菇 -->
      <g class="sm-vanarana">
        <circle cx="520" cy="404" r="76" fill="url(#sm-dream)" />
        <g class="sm-shroom">
          <path class="sm-stem" d="M494 430 C 496 410 492 398 500 386 L 510 386 C 514 400 512 414 516 430 Z" />
          <path class="sm-cap" d="M478 390 C 480 364 502 350 524 354 C 542 358 552 374 548 390 C 528 398 498 398 478 390 Z" />
          <g class="sm-spots">
            <circle cx="500" cy="374" r="3" />
            <circle cx="524" cy="368" r="2.4" />
            <circle cx="536" cy="382" r="2" />
            <circle cx="488" cy="384" r="1.8" />
          </g>
          <path class="sm-glow" d="M478 392 C 500 400 528 400 548 392" fill="none" />
        </g>
        <g class="sm-shroom sm-s2">
          <path class="sm-stem" d="M540 444 C 542 428 540 418 546 408 L 554 408 C 556 420 554 430 558 444 Z" />
          <path class="sm-cap" d="M530 412 C 532 394 546 384 562 386 C 576 388 582 400 580 412 C 566 418 544 418 530 412 Z" />
          <g class="sm-spots">
            <circle cx="550" cy="398" r="2.2" />
            <circle cx="566" cy="402" r="1.8" />
          </g>
        </g>
        <g class="sm-spores">
          <circle cx="474" cy="360" r="1.6" />
          <circle cx="556" cy="364" r="1.4" />
          <circle cx="518" cy="342" r="1.2" />
          <circle cx="582" cy="428" r="1.4" />
          <circle cx="452" cy="402" r="1.2" />
        </g>
      </g>

      <!-- 赤王陵（右下沙海）：金字塔与沙暴 -->
      <g class="sm-mausoleum">
        <g class="sm-sand-swirl" fill="none">
          <path d="M636 396 C 674 380 716 384 748 366 C 772 352 800 356 820 342" />
          <path d="M650 410 C 690 394 730 400 766 380" />
        </g>
        <path class="sm-pyr-shadow" d="M648 392 C 690 404 758 404 802 392 C 778 412 676 414 648 392 Z" />
        <path class="sm-pyr-side" d="M676 390 L740 312 L764 390 Z" />
        <path class="sm-pyr-front" d="M626 390 L700 300 L740 312 L676 390 Z" />
        <g class="sm-pyr-line" fill="none">
          <path d="M700 300 L706 390 M700 300 L660 390 M700 300 L720 390" />
          <path d="M700 300 L700 286" />
        </g>
        <circle class="sm-pyr-orb" cx="700" cy="284" r="2.8" />
        <!-- 方尖碑 -->
        <g class="sm-obelisks">
          <path d="M610 392 L616 360 L622 392 Z" />
          <path d="M790 388 L795 364 L800 388 Z" />
          <path d="M820 380 L824 362 L828 380 Z" />
        </g>
        <!-- 绿洲棕榈 -->
        <g class="sm-palm" fill="none">
          <path d="M760 398 C 762 382 760 368 756 354" />
          <path d="M756 354 C 744 348 736 350 728 358 M756 354 C 766 344 778 344 786 350 M756 354 C 752 342 742 336 732 336 M756 354 C 766 340 776 336 786 338" />
        </g>
      </g>

      <!-- 奥摩斯港（右上）：港湾与帆船 -->
      <g class="sm-ormos">
        <path class="sm-bay" d="M718 198 C 752 182 812 178 858 192 C 886 200 902 220 898 244 C 860 258 790 258 744 244 C 722 236 712 216 718 198 Z" />
        <g class="sm-dhow" transform="translate(786 216)">
          <path class="sm-dhow-hull" d="M-26 0 H26 L14 11 H-14 Z" />
          <path class="sm-dhow-mast" d="M0 -2 V-38" />
          <path class="sm-dhow-sail" d="M2 -36 L22 -8 L2 -6 Z" />
          <path class="sm-dhow-sail sm-s2" d="M-2 -28 L-16 -8 L-2 -6 Z" />
          <path class="sm-dhow-wake" d="M-34 14 q 10 4 20 0 M14 14 q 12 4 26 0" fill="none" />
        </g>
        <g class="sm-dock">
          <path d="M742 240 H820" />
          <path d="M754 240 v12 M774 240 v14 M794 240 v12 M812 240 v10" />
          <path class="sm-crate" d="M760 232 h8 v8 h-8z M770 234 h6 v6 h-6z" />
        </g>
        <g class="sm-pier-lamp">
          <circle cx="744" cy="228" r="2" />
          <circle cx="822" cy="226" r="2" />
        </g>
      </g>

      <!-- 阿如村（沙漠上缘）：土坯穹顶屋 -->
      <g class="sm-aaru">
        <path class="sm-cliff" d="M556 190 C 578 160 632 150 674 162 C 698 170 710 184 712 200 C 674 210 602 210 564 202 Z" />
        <g class="sm-mud">
          <path d="M578 186 C 578 166 594 154 612 154 C 630 154 644 166 644 186 Z" />
          <path d="M600 186 V164 H612 V186 Z" class="sm-door" />
          <path d="M646 190 C 646 176 658 168 672 168 C 686 168 696 176 696 190 Z" />
          <path d="M664 192 V178 H674 V192 Z" class="sm-door" />
          <path d="M624 192 V176 H642 V192 Z" />
          <rect class="sm-win" x="630" y="180" width="4" height="5" rx=".5" />
        </g>
        <g class="sm-palm">
          <path d="M704 200 C 706 186 704 174 700 162" fill="none" />
          <path d="M700 162 C 690 156 682 158 676 166 M700 162 C 710 152 720 152 728 158 M700 162 C 696 150 688 144 680 144" fill="none" />
        </g>
      </g>

      <!-- 雨林叶片与光萤 -->
      <g class="sm-fern" fill="none">
        <path d="M64 470 C 78 440 100 426 128 422 M84 470 C 92 448 108 434 130 428 M40 486 C 58 464 78 452 104 448" />
        <path d="M140 500 C 152 474 172 460 198 456 M118 508 C 130 488 148 474 172 470" />
      </g>
      <g class="sm-fireflies">
        <circle cx="190" cy="330" r="1.8" />
        <circle cx="330" cy="290" r="1.5" />
        <circle cx="446" cy="376" r="1.8" />
        <circle cx="566" cy="330" r="1.5" />
        <circle cx="630" cy="270" r="1.4" />
        <circle cx="706" cy="156" r="1.5" />
        <circle cx="858" cy="300" r="1.6" />
        <circle cx="484" cy="286" r="1.3" />
      </g>
    </svg>
  </RegionRoute>
</template>

<style scoped>
.sm-sky-a {
  stop-color: color-mix(in srgb, var(--accent) 26%, #122019);
}
.sm-sky-b {
  stop-color: #14241c;
}
.sm-sky-c {
  stop-color: #241c12;
}
.sm-stars circle {
  fill: #e8ffcf;
  opacity: 0.55;
  animation: sm-twinkle 4.4s ease-in-out infinite;
}
.sm-stars circle:nth-child(2n) {
  animation-delay: -1.6s;
}
.sm-stars circle:nth-child(3n) {
  animation-delay: -2.8s;
}
@keyframes sm-twinkle {
  0%,
  100% {
    opacity: 0.3;
  }
  50% {
    opacity: 0.95;
  }
}
.sm-forest-floor {
  fill: url(#sm-rain);
  stroke: color-mix(in srgb, var(--accent) 34%, transparent);
  stroke-width: 1;
}
.sm-desert {
  fill: url(#sm-dune);
  opacity: 0.78;
  stroke: color-mix(in srgb, var(--accent-2) 36%, transparent);
  stroke-width: 1;
}
.sm-dunes path {
  stroke: color-mix(in srgb, var(--accent-2) 44%, transparent);
  stroke-width: 1.1;
  opacity: 0.55;
}
.sm-trunk {
  fill: #173024;
  stroke: color-mix(in srgb, var(--accent) 52%, transparent);
  stroke-width: 1.2;
}
.sm-root {
  stroke: color-mix(in srgb, var(--accent) 44%, transparent);
  stroke-width: 1.4;
  stroke-linecap: round;
}
.sm-canopy circle {
  fill: color-mix(in srgb, var(--accent) 34%, #15382a);
  stroke: color-mix(in srgb, var(--accent) 62%, transparent);
  stroke-width: 1.1;
  opacity: 0.94;
}
.sm-canopy-line path {
  stroke: color-mix(in srgb, #e8ffcf 30%, transparent);
  stroke-width: 1;
  stroke-linecap: round;
}
.sm-city-houses path:not(.sm-roof):not(.sm-walk):not(.sm-win) {
  fill: #1b2b22;
  stroke: color-mix(in srgb, var(--accent-2) 58%, transparent);
  stroke-width: 0.9;
}
.sm-roof {
  fill: color-mix(in srgb, var(--accent-2) 34%, #1b2b22);
  stroke: color-mix(in srgb, var(--accent-2) 70%, transparent);
  stroke-width: 0.9;
}
.sm-walk {
  stroke: color-mix(in srgb, var(--accent-2) 48%, transparent);
  stroke-width: 1;
}
.sm-win {
  fill: #ffe08a;
  opacity: 0.9;
}
.sm-vines path {
  stroke: color-mix(in srgb, var(--accent) 46%, transparent);
  stroke-width: 1;
  stroke-linecap: round;
}
.sm-river {
  stroke: color-mix(in srgb, #6fd3d0 52%, transparent);
  stroke-width: 2.4;
  stroke-linecap: round;
  stroke-dasharray: 26 8 4 8;
  opacity: 0.7;
  animation: sm-flow 10s linear infinite;
}
@keyframes sm-flow {
  to {
    stroke-dashoffset: -92;
  }
}
.sm-leaf path {
  fill: #1d4632;
  stroke: color-mix(in srgb, var(--accent) 46%, transparent);
  stroke-width: 0.9;
}
.sm-huts path:not(.sm-roof):not(.sm-stilt):not(.sm-win) {
  fill: #1c2f24;
  stroke: color-mix(in srgb, var(--accent-2) 56%, transparent);
  stroke-width: 0.9;
}
.sm-stilt {
  stroke: color-mix(in srgb, var(--accent-2) 44%, transparent);
  stroke-width: 1;
  fill: none;
}
.sm-stem {
  fill: #243a38;
  stroke: color-mix(in srgb, var(--accent) 44%, transparent);
  stroke-width: 0.9;
}
.sm-cap {
  fill: color-mix(in srgb, #b78cf0 42%, #1f3a3a);
  stroke: color-mix(in srgb, #d9b8ff 74%, transparent);
  stroke-width: 1;
}
.sm-spots circle {
  fill: #f3e6ff;
  opacity: 0.7;
}
.sm-glow {
  stroke: color-mix(in srgb, #e6b8ff 66%, transparent);
  stroke-width: 1.6;
  stroke-linecap: round;
  filter: drop-shadow(0 0 6px #c79bff);
}
.sm-s2 {
  opacity: 0.85;
}
.sm-spores circle {
  fill: #d9ffe9;
  opacity: 0.7;
  animation: sm-float 7s ease-in-out infinite;
}
.sm-spores circle:nth-child(2n) {
  animation-delay: -2.4s;
}
.sm-spores circle:nth-child(3n) {
  animation-delay: -4.6s;
}
@keyframes sm-float {
  0%,
  100% {
    translate: 0 0;
    opacity: 0.25;
  }
  50% {
    translate: 3px -8px;
    opacity: 0.9;
  }
}
.sm-sand-swirl path {
  stroke: color-mix(in srgb, var(--accent-2) 42%, transparent);
  stroke-width: 1.1;
  stroke-linecap: round;
  stroke-dasharray: 18 10 4 10;
  opacity: 0.55;
  animation: sm-flow 16s linear infinite;
}
.sm-pyr-shadow {
  fill: #2a2014;
  opacity: 0.7;
}
.sm-pyr-side {
  fill: #4a3a22;
  stroke: color-mix(in srgb, var(--accent-2) 66%, transparent);
  stroke-width: 1.1;
}
.sm-pyr-front {
  fill: color-mix(in srgb, var(--accent-2) 26%, #3a2c1a);
  stroke: color-mix(in srgb, var(--accent-2) 78%, transparent);
  stroke-width: 1.1;
}
.sm-pyr-line path {
  stroke: color-mix(in srgb, var(--accent-2) 46%, transparent);
  stroke-width: 0.9;
}
.sm-pyr-orb {
  fill: #ffe6a8;
  filter: drop-shadow(0 0 6px #ffd166);
  animation: sm-twinkle 3.4s ease-in-out infinite;
}
.sm-obelisks path {
  fill: #3d2f1c;
  stroke: color-mix(in srgb, var(--accent-2) 60%, transparent);
  stroke-width: 0.9;
}
.sm-palm path {
  stroke: color-mix(in srgb, var(--accent) 48%, var(--accent-2));
  stroke-width: 1.3;
  stroke-linecap: round;
}
.sm-bay {
  fill: color-mix(in srgb, #2a8f9c 32%, #1a2622);
  stroke: color-mix(in srgb, #6fd3d0 42%, transparent);
  stroke-width: 1.1;
}
.sm-dhow {
  animation: sm-bob 6.8s ease-in-out infinite;
}
.sm-dhow-hull {
  fill: #1c241f;
  stroke: color-mix(in srgb, var(--accent-2) 70%, transparent);
  stroke-width: 1;
}
.sm-dhow-mast {
  stroke: color-mix(in srgb, var(--accent-2) 62%, transparent);
  stroke-width: 1.1;
}
.sm-dhow-sail {
  fill: color-mix(in srgb, var(--accent-2) 36%, transparent);
  stroke: color-mix(in srgb, var(--accent-2) 82%, transparent);
  stroke-width: 0.9;
}
.sm-dhow-sail.sm-s2 {
  fill: color-mix(in srgb, var(--accent) 30%, transparent);
  stroke: color-mix(in srgb, var(--accent) 72%, transparent);
}
.sm-dhow-wake {
  stroke: color-mix(in srgb, #6fd3d0 46%, transparent);
  stroke-width: 1;
  stroke-dasharray: 4 5;
}
@keyframes sm-bob {
  0%,
  100% {
    translate: 0 0;
  }
  50% {
    translate: 0 -2.5px;
  }
}
.sm-dock path:not(.sm-crate) {
  stroke: color-mix(in srgb, var(--accent-2) 56%, transparent);
  stroke-width: 1.2;
  fill: none;
}
.sm-crate {
  fill: #3a2e1e;
  stroke: color-mix(in srgb, var(--accent-2) 60%, transparent);
  stroke-width: 0.8;
}
.sm-pier-lamp circle {
  fill: #ffe6a8;
  filter: drop-shadow(0 0 5px #ffd166);
  animation: sm-twinkle 3.8s ease-in-out infinite;
}
.sm-cliff {
  fill: #3a2e20;
  stroke: color-mix(in srgb, var(--accent-2) 46%, transparent);
  stroke-width: 1;
}
.sm-mud path:not(.sm-door):not(.sm-win) {
  fill: #5a4528;
  stroke: color-mix(in srgb, var(--accent-2) 62%, transparent);
  stroke-width: 0.9;
}
.sm-door {
  fill: #1c150c;
  stroke: color-mix(in srgb, var(--accent-2) 44%, transparent);
  stroke-width: 0.8;
}
.sm-fern path {
  stroke: color-mix(in srgb, var(--accent) 46%, transparent);
  stroke-width: 1.4;
  stroke-linecap: round;
}
.sm-fireflies circle {
  fill: #f2ffb8;
  opacity: 0.7;
  animation: sm-float 6.4s ease-in-out infinite;
  filter: drop-shadow(0 0 5px #d8f58a);
}
.sm-fireflies circle:nth-child(2n) {
  animation-delay: -2s;
}
.sm-fireflies circle:nth-child(3n) {
  animation-delay: -4s;
}
@media (prefers-reduced-motion: reduce) {
  .sm-stars circle,
  .sm-river,
  .sm-spores circle,
  .sm-sand-swirl path,
  .sm-pyr-orb,
  .sm-dhow,
  .sm-pier-lamp circle,
  .sm-fireflies circle {
    animation: none !important;
  }
}
</style>
