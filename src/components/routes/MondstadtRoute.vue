<script setup>
import RegionRoute from './RegionRoute.vue'
import { mondstadtRoute } from '../../data/routes/mondstadt.js'

// 蒙德「风之旅线」：只负责本国的 SVG 场景；标题/节点/节点条/路线层/键盘与联动由 RegionRoute 提供
defineProps({
  spots: { type: Array, required: true },
  active: { type: Number, default: -1 },
  hover: { type: Number, default: -1 },
})
const emit = defineEmits(['hover', 'select'])
</script>

<template>
  <RegionRoute
    v-bind="mondstadtRoute"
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
        <radialGradient id="mr-lake-g" cx="48%" cy="46%" r="62%">
          <stop offset="0%" stop-color="#1d5a57" />
          <stop offset="52%" stop-color="#123a3d" />
          <stop offset="100%" stop-color="#0b232a" />
        </radialGradient>
        <radialGradient id="mr-halo-g" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#4fd1a5" stop-opacity=".32" />
          <stop offset="100%" stop-color="#4fd1a5" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="mr-ridge-g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#17343d" />
          <stop offset="100%" stop-color="#0c1a21" />
        </linearGradient>
        <filter id="mr-blur" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>

      <!-- 底纹：等高线 -->
      <g class="mr-contours" fill="none" stroke="#7fe3c8" stroke-width="1">
        <path d="M-20 96 C 80 70 160 84 232 52 C 282 32 330 34 376 14" />
        <path d="M-10 126 C 92 98 172 110 244 82 C 300 60 352 62 404 38" />
        <path d="M0 158 C 96 130 176 142 240 116 C 276 102 306 100 336 84" />
        <path d="M742 512 C 780 480 840 478 902 446 C 938 428 956 428 980 412" />
        <path d="M790 520 C 828 492 880 488 940 458" />
        <path d="M622 498 C 690 468 764 474 830 452" opacity=".6" />
      </g>

      <!-- 高空流风 -->
      <g class="mr-windlines" fill="none" stroke="#8ff2d6" stroke-width="1.2" stroke-linecap="round">
        <path class="mr-windline" d="M36 70 C 140 44 220 62 300 44 C 356 32 400 34 448 26" />
        <path class="mr-windline mr-d2" d="M40 318 C 120 306 170 322 236 308" />
        <path class="mr-windline mr-d3" d="M840 316 C 880 306 912 312 956 300" />
      </g>

      <!-- 果酒湖 -->
      <g class="mr-lake-group">
        <path
          class="mr-lake-glow"
          d="M82 252 C70 200 112 142 186 120 C252 100 336 110 382 154 C424 194 420 260 392 306 C360 358 292 384 218 376 C152 368 96 330 82 252 Z"
          filter="url(#mr-blur)"
        />
        <path
          class="mr-lake"
          d="M82 252 C70 200 112 142 186 120 C252 100 336 110 382 154 C424 194 420 260 392 306 C360 358 292 384 218 376 C152 368 96 330 82 252 Z"
        />
        <path
          class="mr-lake-ring"
          d="M104 250 C94 206 130 158 192 139 C252 121 326 130 366 168 C402 204 398 258 374 298 C346 344 288 366 222 360 C164 353 116 320 104 250 Z"
        />
        <g class="mr-waves" fill="none">
          <path class="mr-wave" d="M122 205 q 10 -6 20 0 t 20 0 t 20 0" />
          <path class="mr-wave mr-d2" d="M300 178 q 10 -6 20 0 t 20 0 t 20 0" />
          <path class="mr-wave mr-d3" d="M150 318 q 10 -6 20 0 t 20 0 t 20 0" />
          <path class="mr-wave mr-d2" d="M326 292 q 10 -6 20 0 t 20 0 t 20 0" />
          <path class="mr-wave mr-d4" d="M236 140 q 10 -6 20 0 t 20 0" />
        </g>
        <!-- 湖上小帆船 -->
        <g transform="translate(148 288)">
          <ellipse class="mr-boat-wake" cx="0" cy="10" rx="15" ry="2.4" />
          <g class="mr-boat">
            <path class="mr-boat-mast" d="M0 -2 V-19" />
            <path class="mr-boat-sail" d="M1 -17 L10 -5 L1 -4 Z" />
            <path class="mr-boat-sail mr-s2" d="M-1 -13 L-8 -5 L-1 -4 Z" />
            <path class="mr-boat-hull" d="M-12 0 H12 L8 6 H-8 Z" />
          </g>
        </g>
      </g>

      <!-- 湖心岛 · 蒙德城 -->
      <g class="mr-city-group">
        <ellipse cx="238" cy="274" rx="86" ry="16" fill="#081217" opacity=".6" />
        <path
          class="mr-island"
          d="M158 236 C156 200 190 180 238 178 C284 176 316 198 318 230 C320 262 286 282 234 282 C192 282 160 266 158 236 Z"
        />
        <path class="mr-shore" d="M170 262 C 198 284 274 290 308 258" />

        <!-- 大教堂尖顶（左后） -->
        <path class="mr-cathedral" d="M190 252 V216 L200 184 L210 216 V252 Z" />
        <path class="mr-cathedral-spire" d="M200 184 V172" />
        <circle class="mr-spire-gem" cx="200" cy="171" r="2" />

        <!-- 城墙与民居 -->
        <g class="mr-town">
          <path class="mr-wall" d="M170 254 H302" />
          <path class="mr-house" d="M214 252 V230 H234 V252 Z" />
          <path class="mr-roof" d="M210 230 L224 218 L238 230" />
          <path class="mr-house" d="M242 252 V234 H262 V252 Z" />
          <path class="mr-roof" d="M238 234 L252 222 L266 234" />
          <rect class="mr-door" x="221" y="242" width="4" height="10" rx="1" />
          <rect class="mr-win" x="248" y="240" width="4" height="5" rx=".5" />
        </g>

        <!-- 风车（右，主） -->
        <g transform="translate(286 250)">
          <path class="mr-mill" d="M-6 0 L-4 -28 H4 L6 0 Z" />
          <g transform="translate(0 -30)">
            <g class="mr-blades">
              <g>
                <line x1="0" y1="0" x2="0" y2="-18" />
                <path d="M0 -18 L6 -17 L6 -5 L0 -4 Z" />
              </g>
              <g transform="rotate(90)">
                <line x1="0" y1="0" x2="0" y2="-18" />
                <path d="M0 -18 L6 -17 L6 -5 L0 -4 Z" />
              </g>
              <g transform="rotate(180)">
                <line x1="0" y1="0" x2="0" y2="-18" />
                <path d="M0 -18 L6 -17 L6 -5 L0 -4 Z" />
              </g>
              <g transform="rotate(270)">
                <line x1="0" y1="0" x2="0" y2="-18" />
                <path d="M0 -18 L6 -17 L6 -5 L0 -4 Z" />
              </g>
            </g>
            <circle class="mr-hub" r="2" />
          </g>
        </g>

        <!-- 风车（左，小） -->
        <g transform="translate(175 252)">
          <path class="mr-mill" d="M-4 0 L-3 -18 H3 L4 0 Z" />
          <g transform="translate(0 -19)">
            <g class="mr-blades mr-blades-s">
              <g>
                <line x1="0" y1="0" x2="0" y2="-11" />
                <path d="M0 -11 L4 -10 L4 -3 L0 -2 Z" />
              </g>
              <g transform="rotate(90)">
                <line x1="0" y1="0" x2="0" y2="-11" />
                <path d="M0 -11 L4 -10 L4 -3 L0 -2 Z" />
              </g>
              <g transform="rotate(180)">
                <line x1="0" y1="0" x2="0" y2="-11" />
                <path d="M0 -11 L4 -10 L4 -3 L0 -2 Z" />
              </g>
              <g transform="rotate(270)">
                <line x1="0" y1="0" x2="0" y2="-11" />
                <path d="M0 -11 L4 -10 L4 -3 L0 -2 Z" />
              </g>
            </g>
            <circle class="mr-hub" r="1.5" />
          </g>
        </g>

        <!-- 长桥 -->
        <g class="mr-bridge-group" fill="none">
          <path class="mr-bridge" d="M310 250 C 338 274 364 298 394 320" />
          <path class="mr-bridge" d="M314 256 C 342 280 368 304 398 326" />
          <path class="mr-bridge-pier" d="M330 274 l-5 7 M352 294 l-5 7 M374 312 l-5 7" />
        </g>
      </g>

      <!-- 风起地巨树 -->
      <g class="mr-tree-group">
        <circle cx="498" cy="344" r="80" fill="url(#mr-halo-g)" />
        <path class="mr-trunk" d="M490 402 C 492 382 487 368 497 358 C 507 368 503 382 505 402 Z" />
        <path
          class="mr-crown"
          d="M464 362 C 448 356 450 336 468 330 C 464 310 486 298 500 308 C 512 292 538 300 536 320 C 554 324 558 346 540 356 C 544 370 524 378 510 370 C 496 380 474 374 464 362 Z"
        />
        <g class="mr-foliage" fill="none">
          <path d="M476 344 C 488 334 508 332 522 340" />
          <path d="M482 356 C 496 348 512 350 524 356" />
          <path d="M490 328 C 500 322 512 320 520 328" />
        </g>
        <g class="mr-buds">
          <circle cx="480" cy="338" r="2.2" />
          <circle cx="512" cy="330" r="2" />
          <circle cx="530" cy="348" r="2.2" />
          <circle cx="498" cy="352" r="2" />
          <circle cx="478" cy="356" r="1.6" />
        </g>
        <g class="mr-tufts" fill="none">
          <path d="M452 404 l4 -7 l4 7" />
          <path d="M536 404 l4 -7 l4 7" />
          <path d="M468 410 l3 -5 l3 5" />
        </g>
      </g>

      <!-- 望风山地 -->
      <g class="mr-mount-group">
        <path
          class="mr-ridge-back"
          d="M520 142 L560 92 L586 114 L622 62 L652 102 L678 82 L724 142 Z"
        />
        <path
          class="mr-ridge"
          d="M546 144 L584 96 L606 116 L646 58 L676 100 L700 84 L742 144 Z"
        />
        <path class="mr-snow" d="M646 58 L633 77 L642 82 L649 74 L656 82 L660 73 Z" />
        <path class="mr-snow mr-s2" d="M700 84 L690 97 L699 101 L708 95 Z" />
        <path class="mr-snow mr-s3" d="M622 62 L613 78 L622 80 Z" />
        <g class="mr-slope" fill="none">
          <path d="M646 58 L618 140" />
          <path d="M646 58 L660 138" />
          <path d="M700 84 L716 140" />
        </g>
        <g class="mr-windcurl" fill="none">
          <path d="M540 76 C 560 62 590 62 612 48" />
          <path d="M690 56 C 712 44 738 54 760 44" />
        </g>
      </g>

      <!-- 低语森林 -->
      <g class="mr-woods">
        <path class="mr-woods-ground" d="M688 292 C 742 282 802 286 884 292" />
        <!-- 左丛 -->
        <g class="mr-pine">
          <path d="M694 272 L708 238 L722 272 Z" />
          <path d="M698 256 L708 228 L718 256 Z" />
          <rect x="706" y="272" width="4" height="11" />
        </g>
        <g class="mr-pine">
          <path d="M716 284 L732 246 L748 284 Z" />
          <path d="M721 266 L732 236 L743 266 Z" />
          <rect x="730" y="284" width="4" height="12" />
        </g>
        <g class="mr-pine">
          <path d="M738 266 L749 240 L760 266 Z" />
          <path d="M741 254 L749 234 L757 254 Z" />
          <rect x="747" y="266" width="4" height="9" />
        </g>
        <!-- 右丛 -->
        <g class="mr-pine">
          <path d="M798 274 L813 238 L828 274 Z" />
          <path d="M803 258 L813 228 L823 258 Z" />
          <rect x="811" y="274" width="4" height="12" />
        </g>
        <g class="mr-pine">
          <path d="M822 284 L838 246 L854 284 Z" />
          <path d="M827 266 L838 236 L849 266 Z" />
          <rect x="836" y="284" width="4" height="12" />
        </g>
        <g class="mr-pine">
          <path d="M846 270 L860 236 L874 270 Z" />
          <path d="M850 254 L860 224 L870 254 Z" />
          <rect x="858" y="270" width="4" height="10" />
        </g>
        <g class="mr-pine">
          <path d="M868 280 L877 258 L886 280 Z" />
          <path d="M871 270 L877 252 L883 270 Z" />
          <rect x="875" y="280" width="4" height="8" />
        </g>
        <g class="mr-buds">
          <circle cx="708" cy="250" r="1.6" />
          <circle cx="838" cy="252" r="1.6" />
          <circle cx="860" cy="244" r="1.6" />
        </g>
      </g>

      <!-- 晨曦酒庄 -->
      <g class="mr-winery">
        <!-- 酒庄主屋 -->
        <g transform="translate(12 0)">
          <path class="mr-w-house" d="M840 390 H878 V416 H840 Z" />
          <path class="mr-w-roof" d="M836 390 L859 371 L882 390 Z" />
          <path class="mr-w-house" d="M878 396 H896 V416 H878 Z" />
          <path class="mr-w-roof" d="M876 396 L887 386 L898 396 Z" />
          <rect class="mr-w-door" x="854" y="400" width="9" height="16" rx="1" />
          <rect class="mr-w-window" x="868" y="398" width="6" height="7" rx=".5" />
          <rect class="mr-w-window" x="883" y="402" width="5" height="6" rx=".5" />
          <path class="mr-w-vane" d="M859 371 V360 M855 363 H863" />
        </g>
        <!-- 葡萄园垄行 -->
        <g class="mr-vines" fill="none">
          <path d="M676 456 C 730 444 786 446 838 456 C 862 460 880 460 898 456" />
          <path d="M660 472 C 726 458 794 460 852 472 C 874 476 892 476 908 472" />
          <path d="M648 488 C 722 472 800 474 862 488" />
          <path d="M700 502 C 760 492 822 494 878 502" />
        </g>
        <g class="mr-grapes">
          <circle cx="684" cy="455" r="1.8" />
          <circle cx="708" cy="450" r="1.8" />
          <circle cx="736" cy="448" r="1.8" />
          <circle cx="766" cy="448" r="1.8" />
          <circle cx="798" cy="450" r="1.8" />
          <circle cx="828" cy="454" r="1.8" />
          <circle cx="672" cy="471" r="1.8" />
          <circle cx="706" cy="465" r="1.8" />
          <circle cx="742" cy="462" r="1.8" />
          <circle cx="780" cy="462" r="1.8" />
          <circle cx="818" cy="465" r="1.8" />
          <circle cx="856" cy="471" r="1.8" />
          <circle cx="704" cy="485" r="1.6" />
          <circle cx="752" cy="479" r="1.6" />
          <circle cx="804" cy="480" r="1.6" />
          <circle cx="850" cy="486" r="1.6" />
        </g>
      </g>

      <!-- 零散草簇与飞鸟 -->
      <g class="mr-tufts" fill="none">
        <path d="M418 330 l4 -7 l4 7" />
        <path d="M436 342 l3 -5 l3 5" />
        <path d="M700 190 l4 -7 l4 7" />
        <path d="M432 86 l4 -7 l4 7" />
        <path d="M248 448 l4 -7 l4 7" />
        <path d="M270 462 l3 -5 l3 5" />
      </g>
      <g class="mr-birds" fill="none">
        <path d="M414 64 C 417 60 420 60 423 64 C 426 60 429 60 432 64" />
        <path d="M438 50 C 440 47 442 47 444 50 C 446 47 448 47 450 50" />
        <path d="M886 120 C 889 116 892 116 895 120 C 898 116 901 116 904 120" />
      </g>

      <!-- 蒲公英绒球 -->
      <g class="mr-puffs" fill="none" stroke="#fff6dd" stroke-width=".7">
        <g transform="translate(426 168)">
          <g class="mr-puff">
            <path d="M0 0 L0 -9 M0 0 L8 -4 M0 0 L8 5 M0 0 L0 9 M0 0 L-8 5 M0 0 L-8 -4" />
            <g fill="#fff8e4" stroke="none">
              <circle r="1.3" />
              <circle cx="0" cy="-9" r="1" />
              <circle cx="8" cy="-4" r="1" />
              <circle cx="8" cy="5" r="1" />
              <circle cx="0" cy="9" r="1" />
              <circle cx="-8" cy="5" r="1" />
              <circle cx="-8" cy="-4" r="1" />
            </g>
          </g>
        </g>
        <g transform="translate(672 318)">
          <g class="mr-puff mr-p2">
            <path d="M0 0 L0 -7 M0 0 L6 -3 M0 0 L6 4 M0 0 L0 7 M0 0 L-6 4 M0 0 L-6 -3" />
            <g fill="#fff8e4" stroke="none">
              <circle r="1.1" />
              <circle cx="0" cy="-7" r=".9" />
              <circle cx="6" cy="-3" r=".9" />
              <circle cx="6" cy="4" r=".9" />
              <circle cx="0" cy="7" r=".9" />
              <circle cx="-6" cy="4" r=".9" />
              <circle cx="-6" cy="-3" r=".9" />
            </g>
          </g>
        </g>
        <g transform="translate(884 204)">
          <g class="mr-puff mr-p3">
            <path d="M0 0 L0 -8 M0 0 L7 -3 M0 0 L7 4 M0 0 L0 8 M0 0 L-7 4 M0 0 L-7 -3" />
            <g fill="#fff8e4" stroke="none">
              <circle r="1.2" />
              <circle cx="0" cy="-8" r=".9" />
              <circle cx="7" cy="-3" r=".9" />
              <circle cx="7" cy="4" r=".9" />
              <circle cx="0" cy="8" r=".9" />
              <circle cx="-7" cy="4" r=".9" />
              <circle cx="-7" cy="-3" r=".9" />
            </g>
          </g>
        </g>
        <g transform="translate(566 314)">
          <g class="mr-puff mr-p4">
            <path d="M0 0 L0 -6 M0 0 L5 -2 M0 0 L5 3 M0 0 L0 6 M0 0 L-5 3 M0 0 L-5 -2" />
            <g fill="#fff8e4" stroke="none">
              <circle r="1" />
              <circle cx="0" cy="-6" r=".8" />
              <circle cx="5" cy="-2" r=".8" />
              <circle cx="5" cy="3" r=".8" />
              <circle cx="0" cy="6" r=".8" />
              <circle cx="-5" cy="3" r=".8" />
              <circle cx="-5" cy="-2" r=".8" />
            </g>
          </g>
        </g>
      </g>

    </svg>
  </RegionRoute>
</template>

<style scoped>
/* ── SVG 地图绘制 ── */
.mr-contours {
  opacity: 0.09;
}
.mr-windline {
  stroke-dasharray: 22 200;
  opacity: 0;
  animation: mr-windline 9s linear infinite;
}
.mr-windline.mr-d2 {
  animation-delay: -3.2s;
  animation-duration: 11s;
}
.mr-windline.mr-d3 {
  animation-delay: -6.4s;
  animation-duration: 10s;
}
@keyframes mr-windline {
  0% {
    stroke-dashoffset: 222;
    opacity: 0;
  }
  12% {
    opacity: 0.5;
  }
  70% {
    opacity: 0.35;
  }
  100% {
    stroke-dashoffset: -40;
    opacity: 0;
  }
}

.mr-lake {
  fill: url(#mr-lake-g);
  stroke: color-mix(in srgb, var(--accent) 42%, transparent);
  stroke-width: 1.2;
}
.mr-lake-glow {
  fill: color-mix(in srgb, var(--accent) 32%, transparent);
  opacity: 0.35;
}
.mr-lake-ring {
  fill: none;
  stroke: color-mix(in srgb, var(--accent) 24%, transparent);
  stroke-width: 1;
  stroke-dasharray: 2 9;
}
.mr-wave {
  stroke: color-mix(in srgb, var(--accent) 56%, transparent);
  stroke-width: 1.3;
  stroke-linecap: round;
  stroke-dasharray: 14 12 5 12;
  opacity: 0.55;
  animation: mr-wave 7s linear infinite;
}
.mr-wave.mr-d2 {
  animation-delay: -2s;
  animation-duration: 8.4s;
  opacity: 0.4;
}
.mr-wave.mr-d3 {
  animation-delay: -4.2s;
  animation-duration: 9.2s;
  opacity: 0.45;
}
.mr-wave.mr-d4 {
  animation-delay: -1s;
  animation-duration: 6.2s;
  opacity: 0.35;
}
@keyframes mr-wave {
  to {
    stroke-dashoffset: -43;
  }
}
.mr-boat {
  animation: mr-bob 5.6s ease-in-out infinite;
}
.mr-boat-hull {
  fill: #0c1a21;
  stroke: color-mix(in srgb, var(--accent-2) 72%, transparent);
  stroke-width: 1.1;
  stroke-linejoin: round;
}
.mr-boat-mast {
  fill: none;
  stroke: color-mix(in srgb, var(--accent-2) 70%, transparent);
  stroke-width: 1;
  stroke-linecap: round;
}
.mr-boat-sail {
  fill: color-mix(in srgb, var(--accent-2) 38%, transparent);
  stroke: color-mix(in srgb, var(--accent-2) 82%, transparent);
  stroke-width: 0.9;
  stroke-linejoin: round;
}
.mr-boat-sail.mr-s2 {
  fill: color-mix(in srgb, var(--accent) 30%, transparent);
  stroke: color-mix(in srgb, var(--accent) 70%, transparent);
}
.mr-boat-wake {
  fill: none;
  stroke: color-mix(in srgb, var(--accent) 42%, transparent);
  stroke-width: 1;
  stroke-dasharray: 4 5;
  animation: mr-wave 6s linear infinite;
}
@keyframes mr-bob {
  0%,
  100% {
    translate: 0 0;
  }
  50% {
    translate: 0 -3px;
  }
}

.mr-island {
  fill: #10242c;
  stroke: color-mix(in srgb, var(--accent) 48%, transparent);
  stroke-width: 1.2;
}
.mr-shore {
  fill: none;
  stroke: color-mix(in srgb, var(--accent-2) 26%, transparent);
  stroke-width: 1.2;
  stroke-linecap: round;
}
.mr-cathedral {
  fill: #0c1a21;
  stroke: color-mix(in srgb, var(--accent-2) 62%, transparent);
  stroke-width: 1.1;
  stroke-linejoin: round;
}
.mr-cathedral-spire {
  stroke: color-mix(in srgb, var(--accent-2) 75%, transparent);
  stroke-width: 1.1;
}
.mr-spire-gem {
  fill: var(--accent-2);
  filter: drop-shadow(0 0 5px var(--accent-2));
  animation: mr-twinkle 3.4s ease-in-out infinite;
}
.mr-wall {
  fill: none;
  stroke: color-mix(in srgb, var(--accent) 42%, transparent);
  stroke-width: 1.4;
  stroke-dasharray: 5 3;
  stroke-linecap: round;
}
.mr-house {
  fill: #0d1c23;
  stroke: color-mix(in srgb, var(--accent) 55%, transparent);
  stroke-width: 1;
  stroke-linejoin: round;
}
.mr-roof {
  fill: color-mix(in srgb, var(--accent-2) 22%, #0d1c23);
  stroke: color-mix(in srgb, var(--accent-2) 66%, transparent);
  stroke-width: 1;
  stroke-linejoin: round;
}
.mr-door {
  fill: #081116;
  stroke: color-mix(in srgb, var(--accent-2) 46%, transparent);
  stroke-width: 0.8;
}
.mr-win {
  fill: #ffd98a;
  opacity: 0.85;
  animation: mr-window 4.2s ease-in-out infinite;
}
@keyframes mr-window {
  0%,
  100% {
    opacity: 0.55;
  }
  50% {
    opacity: 1;
  }
}
.mr-mill {
  fill: #0d1c23;
  stroke: color-mix(in srgb, var(--accent) 55%, transparent);
  stroke-width: 1;
  stroke-linejoin: round;
}
.mr-blades {
  animation: mr-spin 17s linear infinite;
  transform-origin: 0 0;
}
.mr-blades-s {
  animation-duration: 11s;
  animation-direction: reverse;
}
.mr-blades line {
  stroke: color-mix(in srgb, var(--accent) 72%, transparent);
  stroke-width: 1.1;
  stroke-linecap: round;
}
.mr-blades path {
  fill: color-mix(in srgb, var(--accent) 26%, transparent);
  stroke: color-mix(in srgb, var(--accent) 68%, transparent);
  stroke-width: 0.9;
  stroke-linejoin: round;
}
.mr-hub {
  fill: var(--accent-2);
  stroke: #0b141a;
  stroke-width: 0.8;
}
@keyframes mr-spin {
  to {
    transform: rotate(360deg);
  }
}
.mr-bridge {
  stroke: color-mix(in srgb, var(--accent-2) 58%, transparent);
  stroke-width: 1.5;
  stroke-linecap: round;
}
.mr-bridge-pier {
  stroke: color-mix(in srgb, var(--accent-2) 42%, transparent);
  stroke-width: 1;
  stroke-linecap: round;
}

.mr-trunk {
  fill: #10262d;
  stroke: color-mix(in srgb, var(--accent-2) 50%, transparent);
  stroke-width: 1;
}
.mr-crown {
  fill: #123632;
  stroke: color-mix(in srgb, var(--accent) 66%, transparent);
  stroke-width: 1.3;
  filter: drop-shadow(0 0 14px color-mix(in srgb, var(--accent) 28%, transparent));
}
.mr-foliage {
  stroke: color-mix(in srgb, var(--accent) 44%, transparent);
  stroke-width: 1.1;
  stroke-linecap: round;
}
.mr-buds circle {
  fill: var(--accent-2);
  opacity: 0.72;
  animation: mr-twinkle 3.8s ease-in-out infinite;
}
.mr-buds circle:nth-child(2n) {
  animation-delay: -1.4s;
}
.mr-buds circle:nth-child(3n) {
  animation-delay: -2.5s;
}
@keyframes mr-twinkle {
  0%,
  100% {
    opacity: 0.4;
  }
  50% {
    opacity: 1;
  }
}
.mr-tufts path {
  stroke: color-mix(in srgb, var(--accent) 42%, transparent);
  stroke-width: 1.1;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.mr-ridge-back {
  fill: #0d1d25;
  stroke: color-mix(in srgb, var(--accent) 22%, transparent);
  stroke-width: 1;
  opacity: 0.8;
}
.mr-ridge {
  fill: url(#mr-ridge-g);
  stroke: color-mix(in srgb, var(--accent) 50%, transparent);
  stroke-width: 1.2;
  stroke-linejoin: round;
}
.mr-snow {
  fill: #e9f7f1;
  opacity: 0.55;
}
.mr-snow.mr-s2 {
  opacity: 0.38;
}
.mr-snow.mr-s3 {
  opacity: 0.32;
}
.mr-slope {
  stroke: color-mix(in srgb, var(--accent) 26%, transparent);
  stroke-width: 1;
}
.mr-windcurl {
  stroke: color-mix(in srgb, var(--accent-2) 44%, transparent);
  stroke-width: 1.2;
  stroke-linecap: round;
  stroke-dasharray: 16 12 4 12;
  opacity: 0.6;
  animation: mr-wave 9s linear infinite;
}

.mr-woods-ground {
  fill: none;
  stroke: color-mix(in srgb, var(--accent) 24%, transparent);
  stroke-width: 1;
  stroke-dasharray: 2 7;
}
.mr-pine path {
  fill: #0f3037;
  stroke: color-mix(in srgb, var(--accent) 52%, transparent);
  stroke-width: 1;
  stroke-linejoin: round;
}
.mr-pine rect {
  fill: color-mix(in srgb, var(--accent-2) 42%, #10262d);
}

.mr-w-house {
  fill: #17232a;
  stroke: color-mix(in srgb, var(--accent-2) 55%, transparent);
  stroke-width: 1;
  stroke-linejoin: round;
}
.mr-w-roof {
  fill: color-mix(in srgb, var(--accent-2) 34%, #17232a);
  stroke: color-mix(in srgb, var(--accent-2) 74%, transparent);
  stroke-width: 1;
  stroke-linejoin: round;
}
.mr-w-door {
  fill: #0a1217;
  stroke: color-mix(in srgb, var(--accent-2) 55%, transparent);
  stroke-width: 0.8;
}
.mr-w-window {
  fill: #ffd98a;
  opacity: 0.85;
  animation: mr-window 5s ease-in-out infinite;
}
.mr-w-vane {
  fill: none;
  stroke: color-mix(in srgb, var(--accent-2) 72%, transparent);
  stroke-width: 1.1;
  stroke-linecap: round;
}
.mr-vines path {
  stroke: color-mix(in srgb, var(--accent-2) 44%, transparent);
  stroke-width: 1.1;
  stroke-linecap: round;
  stroke-dasharray: 22 5 6 5;
  opacity: 0.75;
}
.mr-grapes circle {
  fill: color-mix(in srgb, var(--accent-2) 76%, #ffffff);
  opacity: 0.7;
}

.mr-birds path {
  stroke: color-mix(in srgb, var(--ink) 46%, transparent);
  stroke-width: 1.2;
  stroke-linecap: round;
  stroke-linejoin: round;
}
/* 蒲公英绒球 */
.mr-puffs {
  opacity: 0.6;
}
.mr-puff {
  animation: mr-puff-a 8s ease-in-out infinite;
}
.mr-puff.mr-p2 {
  animation-delay: -2.4s;
  animation-duration: 9.4s;
}
.mr-puff.mr-p3 {
  animation-delay: -4.8s;
  animation-duration: 7.4s;
}
.mr-puff.mr-p4 {
  animation-delay: -1.2s;
  animation-duration: 10s;
}
@keyframes mr-puff-a {
  0%,
  100% {
    translate: 0 0;
    rotate: 0deg;
  }
  50% {
    translate: 5px -8px;
    rotate: 14deg;
  }
}

@media (prefers-reduced-motion: reduce) {
  .mr-puffs,
  .mr-windline,
  .mr-wave,
  .mr-blades,
  .mr-buds circle,
  .mr-spire-gem,
  .mr-win,
  .mr-w-window,
  .mr-windcurl,
  .mr-puff,
  .mr-boat,
  .mr-boat-wake {
    animation: none !important;
  }
}
</style>
