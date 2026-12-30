<script setup>
defineProps({
  symbol: { type: String, required: true },
})
</script>

<template>
  <svg
    class="ic"
    viewBox="0 0 120 84"
    fill="none"
    stroke="currentColor"
    stroke-width="1.5"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <!-- ── 蒙德城 ── -->
    <template v-if="symbol === 'city'">
      <path class="wind w1" d="M4 26 C18 21 30 26 44 22" />
      <path class="wind w2" d="M78 12 C90 8 100 12 114 8" />
      <path class="sfill" d="M0 69 L12 54 L24 63 L38 51 L52 66 L70 60 L88 66 L104 56 L120 66 L120 77 L0 77 Z" opacity=".45" />

      <!-- 城墙 -->
      <path class="mfill" d="M18 70 V58 H102 V70 Z" />
      <g class="crenels" fill="currentColor" stroke="none">
        <rect x="22" y="54" width="5" height="5" />
        <rect x="31" y="54" width="5" height="5" />
        <rect x="40" y="54" width="5" height="5" />
        <rect x="78" y="54" width="5" height="5" />
        <rect x="87" y="54" width="5" height="5" />
        <rect x="96" y="54" width="5" height="5" />
      </g>

      <!-- 风车 -->
      <g transform="translate(23 43)">
        <path class="mfill" d="M-5 27 H5 L3 0 H-3 Z" />
        <g class="blades">
          <g>
            <path class="sail" d="M0 0 L15 -3 L17 0 L1 2 Z" />
            <line class="spar" x1="0" y1="0" x2="17" y2="0" />
          </g>
          <g transform="rotate(90)">
            <path class="sail" d="M0 0 L15 -3 L17 0 L1 2 Z" />
            <line class="spar" x1="0" y1="0" x2="17" y2="0" />
          </g>
          <g transform="rotate(180)">
            <path class="sail" d="M0 0 L15 -3 L17 0 L1 2 Z" />
            <line class="spar" x1="0" y1="0" x2="17" y2="0" />
          </g>
          <g transform="rotate(270)">
            <path class="sail" d="M0 0 L15 -3 L17 0 L1 2 Z" />
            <line class="spar" x1="0" y1="0" x2="17" y2="0" />
          </g>
        </g>
        <circle class="hub" r="2" />
      </g>

      <!-- 西风大教堂 -->
      <path class="mfill" d="M46 70 V38 H74 V70 Z" />
      <path class="sfill" d="M43 38 L60 23 L77 38 Z" />
      <rect class="mfill" x="56" y="13" width="8" height="12" />
      <path class="sfill" d="M54 13 L60 4 L66 13 Z" />
      <path class="finial" d="M60 4 V0.5 M57 7 H63" />
      <circle class="gold glow" cx="60" cy="48" r="4.6" />
      <path class="line" d="M56 70 V63 A4 4 0 0 1 64 63 V70" />
      <rect class="gold win fw1" x="50" y="44" width="3.4" height="7" rx="1.7" />
      <rect class="gold win fw2" x="66.6" y="44" width="3.4" height="7" rx="1.7" />

      <!-- 民居 -->
      <path class="mfill" d="M80 70 V57 H94 V70 Z" />
      <path class="sfill" d="M77 57 L87 47 L97 57 Z" />
      <path class="mfill" d="M96 70 V60 H110 V70 Z" />
      <path class="sfill" d="M93 60 L103 51 L113 60 Z" />
      <rect class="gold win fw3" x="84" y="61" width="3" height="4" rx=".8" />
      <rect class="gold win fw1" x="100" y="63" width="3" height="4" rx=".8" />

      <path class="ground" d="M0 71 H120" />
      <path class="ripple" d="M8 78 C20 75 32 78 44 78 S68 75 80 78 S104 75 114 78" />
    </template>

    <!-- ── 果酒湖 ── -->
    <template v-else-if="symbol === 'lake'">
      <circle class="halo" cx="93" cy="23" r="15" fill="var(--accent-2)" stroke="none" opacity=".16" />
      <circle class="sun" cx="93" cy="23" r="7.5" fill="var(--accent-2)" stroke="none" />
      <g class="cloud c1">
        <path class="sfill" d="M10 20 C10 14 18 12 23 16 C28 10 38 12 39 19 C46 19 48 26 41 28 H14 C6 28 4 21 10 20 Z" opacity=".4" />
      </g>
      <path class="sfill" d="M0 46 L16 34 L32 44 L48 31 L64 44 L82 36 L100 46 L120 40 L120 52 L0 52 Z" opacity=".55" />

      <!-- 远城剪影 -->
      <g class="cityline" fill="currentColor" stroke="none" opacity=".6">
        <rect x="40" y="42" width="4" height="8" />
        <rect x="46" y="40" width="5" height="10" />
        <path d="M52 50 V36 L55 32 L58 36 V50 Z" />
        <rect x="60" y="42" width="6" height="8" />
        <rect x="68" y="44" width="5" height="6" />
      </g>
      <path class="ground" d="M0 50 H120" />

      <!-- 波浪 -->
      <g class="waves">
        <path class="wave wv1" d="M0 56 C10 53 20 59 30 56 S50 53 60 56 S80 59 90 56 S110 53 120 56" />
        <path class="wave wv2" d="M4 65 C14 62 24 68 34 65 S54 62 64 65 S84 68 94 65 S114 62 124 65" />
        <path class="wave wv3" d="M0 74 C10 71 20 77 30 74 S50 71 60 74 S80 77 90 74 S110 71 120 74" />
      </g>

      <!-- 日光倒影 -->
      <g class="refl" stroke="var(--accent-2)" opacity=".6">
        <line x1="86" y1="57" x2="100" y2="57" />
        <line x1="89" y1="62" x2="97" y2="62" />
        <line x1="84" y1="68" x2="102" y2="68" />
        <line x1="90" y1="74" x2="96" y2="74" />
      </g>

      <!-- 小帆船 -->
      <g class="boat">
        <path class="mfill" d="M48 60 H70 L66 66 H52 Z" />
        <path class="line" d="M59 60 V48" />
        <path class="sfill" d="M60 50 L70 59 H60 Z" />
        <path class="sfill" d="M57.5 53 L52 59 H57.5 Z" opacity=".7" />
      </g>
    </template>

    <!-- ── 风起地 ── -->
    <template v-else-if="symbol === 'tree'">
      <path class="wind w1" d="M6 26 C20 21 32 26 46 22" />
      <path class="wind w2" d="M74 14 C88 10 100 14 114 9" />
      <path class="sfill" d="M0 70 C18 62 36 66 54 68 C74 70 94 62 120 68 L120 84 L0 84 Z" opacity=".5" />

      <g class="sway">
        <path class="mfill" d="M55 71 C57 60 57 50 56 42 L64 42 C63 50 64 60 67 71 Z" />
        <path class="line2" d="M59 52 C52 48 48 44 46 38 M62 48 C68 45 72 40 74 35" />
        <path class="canopy" d="M60 40 C43 42 33 31 40 20 C37 8 53 3 61 9 C70 1 87 7 85 19 C96 27 87 41 74 42 C70 46 63 45 60 40 Z" />
        <path class="leaf" d="M46 28 C48 22 54 18 60 18 M66 14 C74 14 80 20 80 26 M50 34 C56 38 66 38 72 34" opacity=".65" />
      </g>

      <circle class="puff p1" cx="34" cy="40" r="1.2" fill="var(--accent-2)" stroke="none" />
      <circle class="puff p2" cx="86" cy="30" r="1" fill="var(--accent-2)" stroke="none" />
      <circle class="puff p3" cx="72" cy="48" r=".9" fill="var(--accent-2)" stroke="none" />
      <path class="grass" d="M14 74 L16 68 M20 75 L22 70 M100 74 L98 68 M106 75 L104 70" />
    </template>

    <!-- ── 望风山地 ── -->
    <template v-else-if="symbol === 'mountain'">
      <g class="cloud c1">
        <path class="sfill" d="M8 22 C8 16 16 14 21 18 C26 12 36 14 37 21 C44 21 46 28 39 30 H12 C4 30 2 23 8 22 Z" opacity=".45" />
      </g>
      <g class="cloud c2">
        <path class="sfill" d="M86 16 C86 11 92 10 96 13 C100 8 108 10 108 16 C114 16 116 22 110 23 H90 C83 23 81 18 86 16 Z" opacity=".35" />
      </g>
      <path class="sfill" d="M0 74 L22 42 L36 58 L52 44 L68 64 L84 48 L104 62 L120 46 L120 78 L0 78 Z" opacity=".42" />

      <path class="mfill" d="M36 74 L62 28 L86 74 Z" />
      <path class="sfill" d="M53 43 L62 28 L71 43 L66 40 L62 46 L58 40 Z" />

      <path class="line2" d="M62 28 V10" />
      <path class="flag" d="M62 11 C70 8 76 13 84 10 L82 16 C76 19 70 15 62 17 Z" fill="var(--accent-2)" stroke="none" />

      <path class="wind w1" d="M8 36 C22 32 34 36 46 33" />
      <path class="wind w2" d="M76 58 C88 54 102 58 114 54" />
      <path class="ground" d="M0 74 H120" />
    </template>

    <!-- ── 低语森林 ── -->
    <template v-else-if="symbol === 'forest'">
      <path class="sfill" d="M0 70 C18 64 36 68 54 70 C74 72 94 64 120 70 L120 84 L0 84 Z" opacity=".5" />

      <g class="backtrees" opacity=".4">
        <path class="mfill" d="M28 70 V62 H30 V70 Z" />
        <path class="mfill" d="M29 44 L20 62 H38 Z" />
        <path class="mfill" d="M92 68 V60 H94 V68 Z" />
        <path class="mfill" d="M93 42 L83 60 H103 Z" />
      </g>

      <g class="sway s1">
        <path class="mfill" d="M21 72 V64 H26 V72 Z" />
        <path class="mfill" d="M23.5 30 L11.5 52 H35.5 Z" />
        <path class="mfill" d="M23.5 42 L9.5 62 H37.5 Z" />
        <path class="leaf" d="M23.5 34 V56" opacity=".5" />
      </g>
      <g class="sway s2">
        <path class="mfill" d="M57 74 V64 H63 V74 Z" />
        <path class="mfill" d="M60 20 L46 46 H74 Z" />
        <path class="mfill" d="M60 34 L44 58 H76 Z" />
        <path class="mfill" d="M60 46 L42 68 H78 Z" />
        <path class="leaf" d="M60 26 V60" opacity=".5" />
      </g>
      <g class="sway s3">
        <path class="mfill" d="M94 72 V63 H99 V72 Z" />
        <path class="mfill" d="M96.5 32 L84.5 54 H108.5 Z" />
        <path class="mfill" d="M96.5 44 L82.5 64 H110.5 Z" />
        <path class="leaf" d="M96.5 38 V58" opacity=".5" />
      </g>

      <path class="mist m1" d="M6 76 C22 72 38 78 56 75" />
      <path class="mist m2" d="M66 80 C82 77 98 82 116 78" />

      <g fill="var(--accent-2)" stroke="none">
        <circle class="fly f1" cx="38" cy="44" r="1.3" />
        <circle class="fly f2" cx="72" cy="34" r="1.1" />
        <circle class="fly f3" cx="84" cy="56" r="1" />
        <circle class="fly f4" cx="14" cy="54" r="1" />
      </g>
    </template>

    <!-- ── 晨曦酒庄 ── -->
    <template v-else-if="symbol === 'winery'">
      <circle class="halo" cx="24" cy="22" r="15" fill="var(--accent-2)" stroke="none" opacity=".16" />
      <circle class="sun" cx="24" cy="22" r="8" fill="var(--accent-2)" stroke="none" />
      <g class="rays" stroke="var(--accent-2)" opacity=".6">
        <line x1="24" y1="6" x2="24" y2="10" />
        <line x1="6" y1="22" x2="10" y2="22" />
        <line x1="38" y1="22" x2="42" y2="22" />
        <line x1="11" y1="9" x2="14" y2="12" />
        <line x1="34" y1="32" x2="37" y2="35" />
      </g>

      <!-- 烟囱与炊烟 -->
      <rect class="mfill" x="86" y="17" width="6" height="15" />
      <path class="smoke sm1" d="M89 15 C85 9 92 6 88 1" />
      <path class="smoke sm2" d="M93 13 C90 8 96 5 93 1" opacity=".6" />

      <!-- 庄园 -->
      <path class="mfill" d="M46 68 V42 H94 V68 Z" />
      <path class="sfill" d="M40 42 L70 22 L100 42 Z" />
      <circle class="gold glow" cx="70" cy="33" r="2.6" />
      <path class="line" d="M65 68 V61 A5 5 0 0 1 75 61 V68" />
      <rect class="gold win fw1" x="50" y="49" width="4" height="6" rx="1" />
      <rect class="gold win fw2" x="83" y="49" width="4" height="6" rx="1" />

      <!-- 葡萄园 -->
      <g class="vines">
        <path d="M4 71 C16 67 28 69 42 65" />
        <path d="M4 77 C18 73 32 75 46 71" />
        <path d="M98 69 C106 67 112 67 117 65" />
      </g>
      <g fill="var(--accent-2)" opacity=".75">
        <circle cx="12" cy="69.4" r="1.2" />
        <circle cx="20" cy="68" r="1.1" />
        <circle cx="28" cy="67.8" r="1" />
        <circle cx="15" cy="75.4" r="1.1" />
        <circle cx="24" cy="74.4" r="1" />
      </g>

      <path class="ground" d="M0 68 H120" />

      <g class="birds" stroke="currentColor" opacity=".55">
        <path d="M98 16 C100 14 102 14 104 16 C106 14 108 14 110 16" />
        <path d="M86 9 C88 7 90 7 92 9 C94 7 96 7 98 9" />
      </g>
    </template>

    <!-- 兜底：简单圆点（不应出现） -->
    <template v-else>
      <circle cx="60" cy="42" r="16" />
    </template>
  </svg>
</template>

<style scoped>
.ic {
  display: block;
  width: 136px;
  height: 95px;
  color: var(--accent);
  overflow: visible;
}

/* 通用配色 */
.sfill {
  fill: currentColor;
  stroke: none;
}
.mfill {
  fill: color-mix(in srgb, currentColor 16%, #0c161d);
  stroke: currentColor;
  stroke-width: 1.3;
}
.gold {
  fill: var(--accent-2);
  stroke: none;
}
.line {
  stroke: currentColor;
  fill: none;
}
.line2 {
  stroke: currentColor;
  fill: none;
  opacity: 0.75;
}
.ground {
  stroke: currentColor;
  opacity: 0.5;
}

/* 风车 */
.blades {
  transform-box: fill-box;
  transform-origin: center;
  animation: ic-spin 13s linear infinite;
}
.sail {
  fill: color-mix(in srgb, currentColor 32%, transparent);
  stroke: currentColor;
  stroke-width: 1;
}
.spar {
  stroke: currentColor;
  stroke-width: 1.1;
}
.hub {
  fill: #0b141b;
  stroke: currentColor;
  stroke-width: 1.1;
}
@keyframes ic-spin {
  to {
    transform: rotate(360deg);
  }
}

/* 风线 */
.wind {
  stroke: currentColor;
  stroke-width: 1.2;
  stroke-dasharray: 5 9 18 14;
  opacity: 0.5;
  animation: ic-dash 6s linear infinite;
}
.w2 {
  animation-duration: 8s;
  animation-delay: -3s;
  opacity: 0.35;
}
@keyframes ic-dash {
  to {
    stroke-dashoffset: -46;
  }
}

/* 窗灯 / 光晕 */
.glow {
  animation: ic-glow 3.4s ease-in-out infinite;
}
.win {
  opacity: 0.78;
  animation: ic-flicker 4.6s ease-in-out infinite;
}
.fw2 {
  animation-delay: -1.7s;
}
.fw3 {
  animation-delay: -2.6s;
}
@keyframes ic-glow {
  0%,
  100% {
    opacity: 0.72;
  }
  50% {
    opacity: 1;
  }
}
@keyframes ic-flicker {
  0%,
  100% {
    opacity: 0.62;
  }
  50% {
    opacity: 0.95;
  }
}

/* 水波 / 倒影 / 船 */
.wave {
  stroke: currentColor;
  stroke-width: 1.4;
  stroke-dasharray: 22 8;
  opacity: 0.72;
  animation: ic-wave 5s linear infinite;
}
.wv2 {
  animation-duration: 6.4s;
  animation-delay: -1.5s;
  opacity: 0.5;
}
.wv3 {
  animation-duration: 7.4s;
  animation-delay: -3s;
  opacity: 0.35;
}
@keyframes ic-wave {
  to {
    stroke-dashoffset: -60;
  }
}
.ripple {
  stroke: currentColor;
  stroke-width: 1.2;
  stroke-dasharray: 14 8;
  opacity: 0.45;
  animation: ic-wave 6s linear infinite;
}
.refl line {
  stroke-width: 1.6;
  stroke-linecap: round;
  animation: ic-shimmer 3.6s ease-in-out infinite;
}
.refl line:nth-child(2) {
  animation-delay: -1s;
}
.refl line:nth-child(3) {
  animation-delay: -2s;
}
.refl line:nth-child(4) {
  animation-delay: -2.8s;
}
@keyframes ic-shimmer {
  0%,
  100% {
    opacity: 0.35;
  }
  50% {
    opacity: 0.85;
  }
}
.halo {
  transform-box: fill-box;
  transform-origin: center;
  animation: ic-halo 5.5s ease-in-out infinite;
}
.sun {
  transform-box: fill-box;
  transform-origin: center;
  animation: ic-sun 5.5s ease-in-out infinite;
}
@keyframes ic-halo {
  0%,
  100% {
    transform: scale(1);
    opacity: 0.16;
  }
  50% {
    transform: scale(1.18);
    opacity: 0.3;
  }
}
@keyframes ic-sun {
  0%,
  100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.06);
  }
}
.boat {
  transform-box: fill-box;
  transform-origin: center;
  animation: ic-boat 4.6s ease-in-out infinite;
}
@keyframes ic-boat {
  0%,
  100% {
    transform: translateY(0) rotate(-2deg);
  }
  50% {
    transform: translateY(-1.8px) rotate(2deg);
  }
}

/* 云 */
.cloud {
  animation: ic-cloud 22s ease-in-out infinite alternate;
}
.c2 {
  animation-duration: 30s;
  animation-delay: -8s;
}
@keyframes ic-cloud {
  from {
    transform: translateX(-7px);
  }
  to {
    transform: translateX(9px);
  }
}

/* 树 / 摇动 */
.sway {
  transform-box: fill-box;
  transform-origin: 50% 100%;
  animation: ic-sway 6.2s ease-in-out infinite alternate;
}
.s2 {
  animation-duration: 7.4s;
  animation-delay: -2.6s;
}
.s3 {
  animation-duration: 5.8s;
  animation-delay: -4s;
}
@keyframes ic-sway {
  from {
    transform: rotate(-1.4deg);
  }
  to {
    transform: rotate(1.4deg);
  }
}
.canopy {
  fill: color-mix(in srgb, currentColor 22%, #0c161d);
  stroke: currentColor;
  stroke-width: 1.5;
}
.leaf {
  stroke: currentColor;
  fill: none;
  stroke-width: 1.1;
}
.grass {
  stroke: currentColor;
  stroke-width: 1.2;
  opacity: 0.65;
}

/* 飘絮 */
.puff {
  animation: ic-puff 6.5s ease-in-out infinite;
}
.p2 {
  animation-delay: -2.2s;
}
.p3 {
  animation-delay: -4.1s;
}
@keyframes ic-puff {
  0% {
    transform: translate(0, 0);
    opacity: 0;
  }
  20% {
    opacity: 0.9;
  }
  70% {
    opacity: 0.7;
  }
  100% {
    transform: translate(16px, -14px);
    opacity: 0;
  }
}

/* 旗帜 */
.flag {
  transform-box: fill-box;
  transform-origin: left center;
  animation: ic-flag 2.8s ease-in-out infinite;
}
@keyframes ic-flag {
  0%,
  100% {
    transform: skewY(0deg) scaleX(1);
  }
  50% {
    transform: skewY(-4deg) scaleX(0.93);
  }
}

/* 迷雾 / 萤火虫 */
.mist {
  stroke: color-mix(in srgb, currentColor 60%, transparent);
  stroke-width: 1.3;
  stroke-dasharray: 10 14;
  opacity: 0.45;
  animation: ic-dash 8s linear infinite;
}
.m2 {
  animation-delay: -3.5s;
  opacity: 0.3;
}
.fly {
  animation: ic-fly 4.8s ease-in-out infinite;
}
.f2 {
  animation-delay: -1.5s;
  animation-duration: 5.6s;
}
.f3 {
  animation-delay: -2.7s;
  animation-duration: 4.2s;
}
.f4 {
  animation-delay: -3.6s;
  animation-duration: 6.2s;
}
@keyframes ic-fly {
  0%,
  100% {
    transform: translate(0, 0);
    opacity: 0.25;
  }
  50% {
    transform: translate(3px, -4px);
    opacity: 1;
  }
}

/* 炊烟 / 晨光 */
.smoke {
  stroke: currentColor;
  stroke-width: 1.3;
  stroke-dasharray: 5 9;
  opacity: 0.55;
  animation: ic-smoke 4.4s ease-in-out infinite;
}
.sm2 {
  animation-delay: -1.6s;
  opacity: 0.35;
}
@keyframes ic-smoke {
  0% {
    transform: translate(0, 1px);
    opacity: 0;
  }
  30% {
    opacity: 0.6;
  }
  100% {
    transform: translate(3px, -6px);
    opacity: 0;
  }
}
.rays {
  transform-box: fill-box;
  transform-origin: center;
  animation: ic-ray 26s linear infinite;
}
@keyframes ic-ray {
  to {
    transform: rotate(360deg);
  }
}
.vines path {
  stroke: currentColor;
  stroke-width: 1.2;
  opacity: 0.55;
  fill: none;
}

@media (prefers-reduced-motion: reduce) {
  .ic * {
    animation: none !important;
  }
}
/* 旧内核没有 color-mix：currentColor 混色改用 fill-opacity / stroke-opacity 近似。
   这些声明不含 var()，旧内核在解析期就丢弃原规则，这里的实色才会生效；新内核不命中。 */
@supports not (color: color-mix(in srgb, #ffffff 50%, #000000)) {
  .mfill {
    fill: currentColor;
    fill-opacity: 0.16;
  }
  .sail {
    fill: currentColor;
    fill-opacity: 0.32;
  }
  .canopy {
    fill: currentColor;
    fill-opacity: 0.22;
  }
  .mist {
    stroke: currentColor;
    stroke-opacity: 0.6;
  }
}
</style>
