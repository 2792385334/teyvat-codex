<script setup>
import RegionRoute from './RegionRoute.vue'
import { snezhnayaRoute } from '../../data/routes/snezhnaya.js'

// 至冬「极夜长路」：只负责本国的 SVG 场景（至冬宫、冻土雪原、愚人众白塔、冰封港口、冻土铁道、冰湖）
defineProps({
  spots: { type: Array, required: true },
  active: { type: Number, default: -1 },
  hover: { type: Number, default: -1 },
})
const emit = defineEmits(['hover', 'select'])
</script>

<template>
  <RegionRoute
    v-bind="snezhnayaRoute"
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
        <linearGradient id="sz-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" class="sz-sky-a" />
          <stop offset="52%" class="sz-sky-b" />
          <stop offset="100%" class="sz-sky-c" />
        </linearGradient>
        <linearGradient id="sz-aurora" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#7fd8e0" stop-opacity="0" />
          <stop offset="35%" stop-color="#7fd8e0" stop-opacity=".5" />
          <stop offset="68%" stop-color="#b79bff" stop-opacity=".45" />
          <stop offset="100%" stop-color="#b79bff" stop-opacity="0" />
        </linearGradient>
        <linearGradient id="sz-snow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#31485e" />
          <stop offset="100%" stop-color="#111c28" />
        </linearGradient>
        <linearGradient id="sz-ice" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#a9ecf2" />
          <stop offset="100%" stop-color="#3d7fa8" />
        </linearGradient>
        <radialGradient id="sz-moon" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#e8f6ff" stop-opacity=".65" />
          <stop offset="55%" stop-color="#7fd8e0" stop-opacity=".18" />
          <stop offset="100%" stop-color="#7fd8e0" stop-opacity="0" />
        </radialGradient>
        <radialGradient id="sz-frost" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#d6f8ff" stop-opacity=".55" />
          <stop offset="100%" stop-color="#7fd8e0" stop-opacity="0" />
        </radialGradient>
      </defs>

      <rect width="960" height="520" fill="url(#sz-sky)" />

      <!-- 极光 -->
      <g class="sz-aurora">
        <path class="sz-aurora-band sz-a1" d="M40 132 C 180 62 320 142 470 78 C 600 24 720 96 920 52" fill="none" />
        <path class="sz-aurora-band sz-a2" d="M-10 172 C 140 104 300 178 450 116 C 600 56 760 128 950 84" fill="none" />
        <path class="sz-aurora-band sz-a3" d="M90 206 C 230 150 360 210 520 156 C 660 110 800 164 930 132" fill="none" />
      </g>

      <!-- 月与星 -->
      <circle cx="850" cy="130" r="100" fill="url(#sz-moon)" />
      <circle cx="850" cy="130" r="30" class="sz-moon" />
      <g class="sz-stars">
        <circle cx="60" cy="60" r="1.4" />
        <circle cx="146" cy="92" r="1.2" />
        <circle cx="238" cy="48" r="1.5" />
        <circle cx="360" cy="86" r="1.2" />
        <circle cx="468" cy="42" r="1.4" />
        <circle cx="566" cy="88" r="1.2" />
        <circle cx="674" cy="44" r="1.5" />
        <circle cx="742" cy="96" r="1.2" />
        <circle cx="912" cy="58" r="1.4" />
        <circle cx="924" cy="182" r="1.2" />
      </g>

      <!-- 雪山远脉 -->
      <g class="sz-range">
        <path class="sz-range-back" d="M0 312 L 96 224 L 176 276 L 280 196 L 376 268 L 470 214 L 560 282 L 668 206 L 760 268 L 862 214 L 960 280 L 960 352 L 0 352 Z" />
        <path class="sz-range-front" d="M0 336 L 110 268 L 196 312 L 306 250 L 410 308 L 520 262 L 630 316 L 748 252 L 856 306 L 960 262 L 960 366 L 0 366 Z" />
        <g class="sz-range-snow" fill="none">
          <path d="M280 196 L 262 232 M280 196 L 292 228 M668 206 L 652 236 M668 206 L 684 236 M306 250 L 290 278 M748 252 L 732 280 M748 252 L 764 280" />
        </g>
      </g>

      <!-- 雪原地面 -->
      <path class="sz-ground" d="M0 336 C 170 318 340 326 520 336 C 700 346 850 334 960 320 L960 520 L0 520 Z" />
      <g class="sz-drifts" fill="none">
        <path d="M40 380 C 120 366 190 374 260 362" />
        <path d="M430 392 C 510 378 580 386 650 374" />
        <path d="M700 452 C 780 436 850 444 920 430" />
        <path d="M70 462 C 140 450 200 456 262 446" />
      </g>

      <!-- 至冬宫（左上）：冰晶宫殿 -->
      <g class="sz-palace">
        <circle cx="282" cy="182" r="108" fill="url(#sz-frost)" />
        <path class="sz-palace-terrace" d="M196 224 C 220 212 344 212 368 224 L 364 246 C 340 256 224 256 200 246 Z" />
        <g class="sz-palace-body">
          <path d="M214 224 V196 H266 V224 Z" />
          <path d="M300 224 V192 H350 V224 Z" />
          <path d="M252 224 V172 H312 V224 Z" />
          <!-- 主塔与尖顶 -->
          <path class="sz-spire" d="M262 172 L282 108 L302 172 Z" />
          <path class="sz-spire" d="M228 196 L240 152 L252 196 Z" />
          <path class="sz-spire" d="M312 196 L328 146 L344 196 Z" />
          <path class="sz-spire" d="M204 200 L214 168 L224 200 Z" />
          <path class="sz-spire" d="M344 204 L354 174 L364 204 Z" />
          <path class="sz-finial" d="M282 108 V94 M328 146 V136 M240 152 V144" fill="none" />
          <!-- 冰晶门与窗 -->
          <path class="sz-palace-door" d="M270 224 V198 C 270 190 294 190 294 198 V224 Z" />
          <g class="sz-palace-wins">
            <rect x="260" y="184" width="4" height="8" rx=".6" />
            <rect x="282" y="184" width="4" height="8" rx=".6" />
            <rect x="230" y="206" width="4" height="7" rx=".6" />
            <rect x="334" y="206" width="4" height="7" rx=".6" />
            <rect x="312" y="184" width="4" height="8" rx=".6" />
          </g>
        </g>
        <g class="sz-ice-shards">
          <path d="M180 246 L 188 220 L 196 246 Z" />
          <path d="M372 242 L 380 214 L 388 242 Z" />
          <path d="M160 252 L 166 234 L 172 252 Z" />
          <path d="M394 248 L 400 228 L 406 248 Z" />
        </g>
      </g>

      <!-- 冻土雪原（左中）：雪松林 -->
      <g class="sz-tundra">
        <g class="sz-pines">
          <g class="sz-pine">
            <path d="M404 300 L 420 262 L 436 300 Z" />
            <path d="M408 282 L 420 250 L 432 282 Z" />
            <path d="M412 266 L 420 240 L 428 266 Z" />
            <rect x="417" y="300" width="5" height="12" />
          </g>
          <g class="sz-pine">
            <path d="M436 310 L 454 270 L 472 310 Z" />
            <path d="M440 292 L 454 260 L 468 292 Z" />
            <path d="M445 276 L 454 248 L 463 276 Z" />
            <rect x="451" y="310" width="5" height="12" />
          </g>
          <g class="sz-pine">
            <path d="M380 318 L 394 288 L 408 318 Z" />
            <path d="M384 304 L 394 278 L 404 304 Z" />
            <rect x="392" y="318" width="4" height="10" />
          </g>
          <g class="sz-pine sz-ps">
            <path d="M472 320 L 484 294 L 496 320 Z" />
            <path d="M475 308 L 484 286 L 493 308 Z" />
            <rect x="482" y="320" width="4" height="9" />
          </g>
        </g>
        <!-- 雪堆 -->
        <g class="sz-mounds">
          <path d="M350 340 C 370 324 404 322 426 334 C 410 344 372 346 350 340 Z" />
          <path d="M458 352 C 480 336 516 338 534 350 C 512 360 478 360 458 352 Z" />
        </g>
        <!-- 路标 -->
        <g class="sz-sign">
          <path d="M336 318 V292" fill="none" />
          <path class="sz-sign-board" d="M326 292 L 350 292 L 356 298 L 350 304 L 326 304 Z" />
        </g>
      </g>

      <!-- 愚人众白塔（右上） -->
      <g class="sz-fatui">
        <circle cx="636" cy="176" r="84" fill="url(#sz-frost)" />
        <g class="sz-tower">
          <path class="sz-tower-wall" d="M612 250 V176 H660 V250 Z" />
          <path class="sz-tower-upper" d="M620 176 V140 H652 V176 Z" />
          <path class="sz-tower-roof" d="M614 140 L 636 106 L 658 140 Z" />
          <path class="sz-finial" d="M636 106 V90" fill="none" />
          <path class="sz-tower-band" d="M612 200 H660 M620 160 H652" fill="none" />
          <!-- 愚人众徽记（菱形） -->
          <g class="sz-emblem" transform="translate(636 182)">
            <path d="M0 -12 L 10 0 L 0 12 L -10 0 Z" />
            <path d="M0 -6 L 5 0 L 0 6 L -5 0 Z" />
          </g>
          <g class="sz-tower-wins">
            <rect x="624" y="146" width="4" height="8" rx=".6" />
            <rect x="644" y="146" width="4" height="8" rx=".6" />
          </g>
          <!-- 旗帜 -->
          <g class="sz-banners" fill="none">
            <path d="M612 168 L 594 160 L 594 178 Z" />
            <path d="M660 168 L 678 160 L 678 178 Z" />
          </g>
        </g>
        <!-- 附随建筑 -->
        <path class="sz-outpost" d="M580 250 V228 H604 V250 Z" />
        <path class="sz-outpost-roof" d="M574 228 L 592 212 L 610 228 Z" />
        <path class="sz-outpost" d="M668 250 V232 H692 V250 Z" />
        <path class="sz-outpost-roof" d="M662 232 L 680 216 L 698 232 Z" />
      </g>

      <!-- 冰封港口（右侧）：冻港、帆船与浮冰 -->
      <g class="sz-harbor">
        <path class="sz-bay" d="M722 304 C 756 286 838 282 892 296 C 918 304 926 322 920 340 C 880 354 802 354 758 342 C 732 334 718 318 722 304 Z" />
        <g class="sz-ice-floats">
          <path d="M748 330 L 770 318 L 792 330 L 768 342 Z" />
          <path d="M820 342 L 842 330 L 866 342 L 840 352 Z" />
          <path d="M770 306 L 788 296 L 804 306 L 786 314 Z" />
        </g>
        <!-- 停泊的帆船 -->
        <g class="sz-ship" transform="translate(854 312)">
          <path class="sz-ship-hull" d="M-24 0 H24 L14 11 H-14 Z" />
          <path class="sz-ship-mast" d="M0 -2 V-38" />
          <path class="sz-ship-sail" d="M2 -36 L20 -8 L2 -6 Z" />
          <path class="sz-ship-sail sz-s2" d="M-2 -28 L-16 -8 L-2 -6 Z" />
          <path class="sz-ship-ice" d="M-28 12 C -18 18 18 18 28 12" fill="none" />
        </g>
        <!-- 港口起重架与灯 -->
        <g class="sz-crane" fill="none">
          <path d="M742 306 V268 H778" />
          <path d="M778 268 L 770 286" />
          <path d="M762 306 V286" />
          <path d="M742 280 H 762" />
        </g>
        <g class="sz-harbor-lamps">
          <circle cx="744" cy="266" r="2.2" />
          <circle cx="794" cy="292" r="1.8" />
          <circle cx="886" cy="286" r="1.8" />
        </g>
      </g>

      <!-- 冰湖（左下）：冰面裂纹与冷光 -->
      <g class="sz-lake">
        <ellipse cx="392" cy="400" rx="92" ry="40" fill="url(#sz-frost)" />
        <ellipse cx="392" cy="398" rx="74" ry="28" class="sz-lake-ice" />
        <g class="sz-lake-cracks" fill="none">
          <path d="M334 396 L 362 388 L 384 396 L 408 386 L 438 394 L 462 386" />
          <path d="M360 408 L 384 396 L 402 410 L 424 400" />
          <path d="M352 386 L 372 376 L 392 384" />
        </g>
        <g class="sz-lake-glints">
          <circle cx="350" cy="388" r="1.8" />
          <circle cx="418" cy="382" r="1.5" />
          <circle cx="440" cy="402" r="1.4" />
          <circle cx="372" cy="410" r="1.3" />
        </g>
      </g>

      <!-- 冻土铁道（中下）：轨道与列车 -->
      <g class="sz-rail">
        <path class="sz-track-bed" d="M520 476 C 560 444 620 420 700 410 C 760 404 822 402 884 404" fill="none" />
        <g class="sz-rails" fill="none">
          <path class="sz-rail-line" d="M520 480 C 560 448 620 424 700 414 C 760 408 822 406 884 408" />
          <path class="sz-rail-line" d="M528 490 C 570 458 628 434 704 424 C 762 418 824 416 888 418" />
          <g class="sz-sleepers">
            <path d="M540 474 l -6 18 M566 458 l -6 18 M594 444 l -6 18 M624 432 l -6 18 M656 422 l -6 18 M690 416 l -6 18 M726 412 l -6 18 M764 410 l -6 18 M802 410 l -6 18 M840 410 l -6 18" />
          </g>
        </g>
        <!-- 列车（沿轨道斜向） -->
        <g class="sz-train" transform="translate(660 420) rotate(-3)">
          <path class="sz-engine" d="M-24 0 H8 V-16 H-10 L-18 -8 H-24 Z" />
          <path class="sz-engine-cab" d="M-10 -16 V-26 H2 V-16 Z" />
          <path class="sz-chimney" d="M-26 -16 V-28 H-18 V-16 Z" />
          <rect class="sz-train-win" x="-6" y="-23" width="5" height="5" rx=".6" />
          <rect class="sz-engine-win" x="-22" y="-12" width="5" height="5" rx=".6" />
          <circle class="sz-wheel" cx="-16" cy="2" r="4" />
          <circle class="sz-wheel" cx="-2" cy="2" r="4" />
          <!-- 车厢 -->
          <path class="sz-car" d="M14 0 H 46 V-14 H 14 Z" />
          <path class="sz-car-roof" d="M12 -14 H 48 V-18 H 12 Z" />
          <rect class="sz-train-win" x="20" y="-10" width="5" height="5" rx=".6" />
          <rect class="sz-train-win" x="30" y="-10" width="5" height="5" rx=".6" />
          <circle class="sz-wheel" cx="21" cy="2" r="3.6" />
          <circle class="sz-wheel" cx="39" cy="2" r="3.6" />
          <!-- 蒸汽 -->
          <g class="sz-steam" fill="none">
            <path d="M-22 -28 C -26 -38 -16 -42 -22 -52" />
            <path d="M-14 -30 C -18 -40 -8 -44 -14 -54" />
          </g>
        </g>
      </g>

      <!-- 飘雪 -->
      <g class="sz-snowfall">
        <circle cx="120" cy="100" r="2" />
        <circle cx="230" cy="180" r="1.6" />
        <circle cx="330" cy="120" r="1.8" />
        <circle cx="420" cy="200" r="1.5" />
        <circle cx="520" cy="140" r="2" />
        <circle cx="610" cy="220" r="1.6" />
        <circle cx="700" cy="130" r="1.7" />
        <circle cx="790" cy="210" r="1.5" />
        <circle cx="890" cy="150" r="1.8" />
        <circle cx="160" cy="300" r="1.6" />
        <circle cx="470" cy="300" r="1.5" />
        <circle cx="660" cy="330" r="1.6" />
        <circle cx="860" cy="360" r="1.8" />
        <circle cx="280" cy="420" r="1.5" />
        <circle cx="560" cy="450" r="1.7" />
        <circle cx="760" cy="440" r="1.4" />
        <circle cx="70" cy="410" r="1.5" />
      </g>
    </svg>
  </RegionRoute>
</template>

<style scoped>
.sz-sky-a {
  stop-color: color-mix(in srgb, var(--accent-2) 24%, #0f1c28);
}
.sz-sky-b {
  stop-color: #14283a;
}
.sz-sky-c {
  stop-color: #0a1622;
}
.sz-moon {
  fill: #e8f6ff;
  opacity: 0.9;
  filter: drop-shadow(0 0 16px rgba(190, 235, 255, 0.6));
}
.sz-stars circle {
  fill: #eaf9ff;
  opacity: 0.6;
  animation: sz-twinkle 4.6s ease-in-out infinite;
}
.sz-stars circle:nth-child(2n) {
  animation-delay: -1.8s;
}
.sz-stars circle:nth-child(3n) {
  animation-delay: -3.2s;
}
@keyframes sz-twinkle {
  0%,
  100% {
    opacity: 0.3;
  }
  50% {
    opacity: 0.95;
  }
}
.sz-aurora-band {
  stroke: url(#sz-aurora);
  stroke-width: 26;
  stroke-linecap: round;
  opacity: 0.7;
  filter: blur(6px);
  animation: sz-aurora 16s ease-in-out infinite;
}
.sz-aurora-band.sz-a2 {
  stroke-width: 18;
  opacity: 0.5;
  animation-delay: -4s;
  animation-duration: 20s;
}
.sz-aurora-band.sz-a3 {
  stroke-width: 14;
  opacity: 0.42;
  animation-delay: -8s;
  animation-duration: 24s;
}
@keyframes sz-aurora {
  0%,
  100% {
    translate: -12px 0;
    opacity: 0.45;
  }
  50% {
    translate: 12px 0;
    opacity: 0.85;
  }
}
.sz-range-back {
  fill: #182b3c;
  stroke: color-mix(in srgb, var(--accent) 30%, transparent);
  stroke-width: 1;
}
.sz-range-front {
  fill: #213a4d;
  stroke: color-mix(in srgb, var(--accent) 42%, transparent);
  stroke-width: 1.1;
}
.sz-range-snow {
  stroke: #dff4ff;
  stroke-width: 1.6;
  stroke-linecap: round;
  opacity: 0.6;
}
.sz-ground {
  fill: url(#sz-snow);
  stroke: color-mix(in srgb, var(--accent) 34%, transparent);
  stroke-width: 1;
}
.sz-drifts path {
  stroke: color-mix(in srgb, #dff4ff 40%, transparent);
  stroke-width: 1.1;
  stroke-linecap: round;
  opacity: 0.5;
}
.sz-palace-terrace {
  fill: #1c3245;
  stroke: color-mix(in srgb, var(--accent) 54%, transparent);
  stroke-width: 1.1;
}
.sz-palace-body > path:not(.sz-spire):not(.sz-finial):not(.sz-palace-door) {
  fill: #27435a;
  stroke: color-mix(in srgb, var(--accent) 62%, transparent);
  stroke-width: 1;
}
.sz-spire {
  fill: color-mix(in srgb, var(--accent) 40%, #27435a);
  stroke: color-mix(in srgb, var(--accent-2) 74%, transparent);
  stroke-width: 1;
  stroke-linejoin: round;
}
.sz-finial {
  stroke: color-mix(in srgb, var(--accent-2) 80%, transparent);
  stroke-width: 1.2;
  stroke-linecap: round;
}
.sz-palace-door {
  fill: #9fe6f0;
  opacity: 0.68;
}
.sz-palace-wins rect,
.sz-tower-wins rect,
.sz-train-win,
.sz-engine-win {
  fill: #ffe6a8;
  opacity: 0.86;
  animation: sz-flicker 5s ease-in-out infinite;
}
.sz-palace-wins rect:nth-child(2n) {
  animation-delay: -2s;
}
@keyframes sz-flicker {
  0%,
  100% {
    opacity: 0.5;
  }
  50% {
    opacity: 1;
  }
}
.sz-ice-shards path {
  fill: color-mix(in srgb, var(--accent) 42%, #27435a);
  stroke: color-mix(in srgb, #dff4ff 64%, transparent);
  stroke-width: 0.9;
}
.sz-pine path:not(rect) {
  fill: #16313d;
  stroke: color-mix(in srgb, var(--accent) 48%, transparent);
  stroke-width: 0.9;
  stroke-linejoin: round;
}
.sz-pine rect {
  fill: color-mix(in srgb, var(--accent-2) 36%, #1a2a32);
}
.sz-pine.sz-ps {
  opacity: 0.8;
}
.sz-mounds path {
  fill: #2c465c;
  stroke: color-mix(in srgb, #dff4ff 38%, transparent);
  stroke-width: 1;
}
.sz-sign > path:first-child {
  stroke: color-mix(in srgb, var(--accent-2) 64%, transparent);
  stroke-width: 1.4;
  stroke-linecap: round;
}
.sz-sign-board {
  fill: color-mix(in srgb, var(--accent-2) 30%, #22384c);
  stroke: color-mix(in srgb, var(--accent-2) 74%, transparent);
  stroke-width: 0.9;
}
.sz-tower-wall,
.sz-tower-upper {
  fill: #dfeaf2;
  stroke: color-mix(in srgb, var(--accent) 62%, transparent);
  stroke-width: 1.1;
}
.sz-tower-roof {
  fill: #2b4358;
  stroke: color-mix(in srgb, var(--accent-2) 74%, transparent);
  stroke-width: 1;
  stroke-linejoin: round;
}
.sz-tower-band {
  stroke: color-mix(in srgb, var(--accent) 56%, transparent);
  stroke-width: 1.1;
}
.sz-emblem path:first-child {
  fill: color-mix(in srgb, var(--accent-2) 48%, #2a3a52);
  stroke: #f0e6ff;
  stroke-width: 0.9;
}
.sz-emblem path:last-child {
  fill: #f0e6ff;
  opacity: 0.8;
}
.sz-banners path {
  fill: color-mix(in srgb, var(--accent-2) 58%, transparent);
  stroke: color-mix(in srgb, var(--accent-2) 82%, transparent);
  stroke-width: 0.8;
}
.sz-outpost {
  fill: #c9dae6;
  stroke: color-mix(in srgb, var(--accent) 56%, transparent);
  stroke-width: 1;
}
.sz-outpost-roof {
  fill: #2b4358;
  stroke: color-mix(in srgb, var(--accent-2) 66%, transparent);
  stroke-width: 0.9;
}
.sz-bay {
  fill: color-mix(in srgb, #2a5f7c 44%, #12202d);
  stroke: color-mix(in srgb, var(--accent) 36%, transparent);
  stroke-width: 1;
}
.sz-ice-floats path {
  fill: color-mix(in srgb, #bfefff 26%, #2a5f7c);
  stroke: color-mix(in srgb, #dff4ff 56%, transparent);
  stroke-width: 1;
}
.sz-ship {
  animation: sz-bob 7s ease-in-out infinite;
}
.sz-ship-hull {
  fill: #17293a;
  stroke: color-mix(in srgb, var(--accent-2) 66%, transparent);
  stroke-width: 1;
}
.sz-ship-mast {
  stroke: color-mix(in srgb, var(--accent-2) 60%, transparent);
  stroke-width: 1.1;
}
.sz-ship-sail {
  fill: color-mix(in srgb, var(--accent) 34%, transparent);
  stroke: color-mix(in srgb, var(--accent) 74%, transparent);
  stroke-width: 0.9;
}
.sz-ship-sail.sz-s2 {
  fill: color-mix(in srgb, var(--accent-2) 30%, transparent);
  stroke: color-mix(in srgb, var(--accent-2) 72%, transparent);
}
.sz-ship-ice {
  stroke: #dff4ff;
  stroke-width: 1.4;
  stroke-linecap: round;
  opacity: 0.7;
}
@keyframes sz-bob {
  0%,
  100% {
    translate: 0 0;
  }
  50% {
    translate: 0 -2.5px;
  }
}
.sz-crane path {
  stroke: color-mix(in srgb, var(--accent-2) 58%, transparent);
  stroke-width: 1.4;
  stroke-linecap: round;
}
.sz-harbor-lamps circle {
  fill: #ffe6a8;
  filter: drop-shadow(0 0 5px #b79bff);
  animation: sz-twinkle 3.8s ease-in-out infinite;
}
.sz-lake-ice {
  fill: url(#sz-ice);
  opacity: 0.55;
  stroke: color-mix(in srgb, #dff4ff 64%, transparent);
  stroke-width: 1.2;
}
.sz-lake-cracks path {
  stroke: #f0fbff;
  stroke-width: 1.2;
  stroke-linecap: round;
  stroke-linejoin: round;
  opacity: 0.75;
  filter: drop-shadow(0 0 4px #9fe6f0);
}
.sz-lake-glints circle {
  fill: #eafcff;
  opacity: 0.8;
  animation: sz-twinkle 3.4s ease-in-out infinite;
}
.sz-lake-glints circle:nth-child(2n) {
  animation-delay: -1.4s;
}
.sz-track-bed {
  stroke: color-mix(in srgb, var(--accent) 22%, transparent);
  stroke-width: 16;
  stroke-linecap: round;
  opacity: 0.5;
}
.sz-rail-line {
  stroke: #b9d8e8;
  stroke-width: 2;
  opacity: 0.8;
}
.sz-sleepers path {
  stroke: color-mix(in srgb, #8fb4c8 70%, transparent);
  stroke-width: 2.4;
  stroke-linecap: round;
}
.sz-engine,
.sz-engine-cab,
.sz-chimney {
  fill: #243c50;
  stroke: color-mix(in srgb, var(--accent) 62%, transparent);
  stroke-width: 1;
}
.sz-chimney {
  fill: #1a2c3a;
}
.sz-car {
  fill: #2a4459;
  stroke: color-mix(in srgb, var(--accent) 56%, transparent);
  stroke-width: 1;
}
.sz-car-roof {
  fill: color-mix(in srgb, var(--accent-2) 36%, #2a4459);
}
.sz-wheel {
  fill: #13222e;
  stroke: color-mix(in srgb, var(--accent-2) 62%, transparent);
  stroke-width: 1;
}
.sz-steam path {
  stroke: color-mix(in srgb, #dff4ff 55%, transparent);
  stroke-width: 2;
  stroke-linecap: round;
  opacity: 0.55;
  animation: sz-steam 5s ease-in-out infinite;
}
.sz-steam path:nth-child(2) {
  animation-delay: -1.4s;
}
@keyframes sz-steam {
  0% {
    translate: 0 4px;
    opacity: 0;
  }
  35% {
    opacity: 0.6;
  }
  100% {
    translate: 6px -20px;
    opacity: 0;
  }
}
.sz-train {
  animation: sz-run 9s ease-in-out infinite;
}
@keyframes sz-run {
  0%,
  100% {
    translate: 0 0;
  }
  50% {
    translate: 6px -2px;
  }
}
.sz-snowfall circle {
  fill: #eafcff;
  opacity: 0.7;
  animation: sz-fall 12s linear infinite;
}
.sz-snowfall circle:nth-child(2n) {
  animation-delay: -3s;
  animation-duration: 15s;
}
.sz-snowfall circle:nth-child(3n) {
  animation-delay: -6s;
  animation-duration: 10s;
}
@keyframes sz-fall {
  0% {
    translate: -6px -18px;
    opacity: 0;
  }
  15% {
    opacity: 0.8;
  }
  100% {
    translate: 10px 34px;
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .sz-stars circle,
  .sz-aurora-band,
  .sz-palace-wins rect,
  .sz-tower-wins rect,
  .sz-train-win,
  .sz-engine-win,
  .sz-ship,
  .sz-harbor-lamps circle,
  .sz-lake-glints circle,
  .sz-steam path,
  .sz-train,
  .sz-snowfall circle {
    animation: none !important;
  }
  .sz-snowfall {
    display: none;
  }
}
</style>
