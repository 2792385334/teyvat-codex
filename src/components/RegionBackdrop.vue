<script setup>
import { computed } from 'vue'
import { tones } from '../utils/tones.js'

const props = defineProps({
  slug: { type: String, default: 'mondstadt' },
  element: { type: String, default: '风' },
  accent: { type: String, default: '#4fd1a5' },
})

const isMondstadt = computed(() => props.slug === 'mondstadt')
// 冰元素的环境粒子改为下落（雪），其余元素向上漂浮
const fall = computed(() => props.element === '冰')

// 七国背景插画：取自官网世界展示页的官方城景图（桌面横图 / 窄屏竖图），
// 与「世界巡礼」同源，画风统一（见 CREDITS.md）。背景层固定在视口，滚动时像一扇望向城景的窗。
const sceneLand = computed(() => `/assets/world/${props.slug}.webp`)
const scenePortrait = computed(() => `/assets/world/${props.slug}-m.webp`)

// 其它六国：元素光点（伪随机固定种子，保证每次渲染位置一致）
function seeded(seed) {
  let s = seed
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296
    return s / 4294967296
  }
}
const rnd = seeded(props.slug.length * 977 + props.element.charCodeAt(0))
const ambient = Array.from({ length: 22 }, () => ({
  l: +(rnd() * 100).toFixed(2),
  t: +(rnd() * 100).toFixed(2),
  s: +(2 + rnd() * 4.5).toFixed(2),
  o: +(0.22 + rnd() * 0.36).toFixed(2),
  dur: +(12 + rnd() * 18).toFixed(1),
  d: +(rnd() * 20).toFixed(1),
  dx: +((rnd() - 0.5) * 80).toFixed(0),
  dy: +(-(90 + rnd() * 190)).toFixed(0),
}))
function ambStyle(a) {
  return {
    left: a.l + '%',
    top: a.t + '%',
    width: a.s + 'px',
    height: a.s + 'px',
    '--o': a.o,
    '--dx': a.dx + 'px',
    '--dy': a.dy + 'px',
    animationDuration: a.dur + 's',
    animationDelay: '-' + a.d + 's',
  }
}

// 蒲公英絮：位置(%)、尺寸(px)、最大不透明度、漂移距离(px)、周期(s)、延迟(s)、初始角度
const seeds = [
  { l: 6, t: 16, s: 17, o: 0.4, dx: 240, dy: -120, dur: 32, d: 2, rot: -24 },
  { l: 14, t: 74, s: 13, o: 0.34, dx: 200, dy: -170, dur: 28, d: 9, rot: 30 },
  { l: 25, t: 36, s: 20, o: 0.44, dx: 280, dy: -140, dur: 36, d: 15, rot: -8 },
  { l: 33, t: 84, s: 12, o: 0.3, dx: 180, dy: -190, dur: 26, d: 4, rot: 40 },
  { l: 42, t: 10, s: 15, o: 0.38, dx: 250, dy: -100, dur: 33, d: 20, rot: -30 },
  { l: 50, t: 58, s: 18, o: 0.36, dx: 300, dy: -160, dur: 38, d: 7, rot: 12 },
  { l: 58, t: 28, s: 12, o: 0.3, dx: 220, dy: -130, dur: 27, d: 12, rot: -36 },
  { l: 66, t: 80, s: 16, o: 0.42, dx: 260, dy: -180, dur: 31, d: 18, rot: 22 },
  { l: 73, t: 14, s: 14, o: 0.34, dx: 210, dy: -110, dur: 29, d: 5, rot: 44 },
  { l: 80, t: 46, s: 19, o: 0.4, dx: 290, dy: -150, dur: 35, d: 22, rot: -14 },
  { l: 88, t: 70, s: 13, o: 0.32, dx: 200, dy: -170, dur: 25, d: 13, rot: 28 },
  { l: 94, t: 24, s: 16, o: 0.38, dx: 230, dy: -120, dur: 30, d: 8, rot: -40 },
  { l: 18, t: 50, s: 11, o: 0.26, dx: 170, dy: -150, dur: 24, d: 16, rot: 18 },
  { l: 46, t: 90, s: 10, o: 0.24, dx: 160, dy: -160, dur: 23, d: 1, rot: -22 },
  { l: 62, t: 42, s: 11, o: 0.28, dx: 190, dy: -140, dur: 24, d: 10, rot: 34 },
  { l: 2, t: 92, s: 14, o: 0.32, dx: 210, dy: -170, dur: 29, d: 19, rot: 6 },
]

// 暖金浮尘：位置(%)、直径(px)、最大不透明度、漂移(px)、周期(s)、延迟(s)
const motes = [
  { l: 8, t: 62, s: 4, o: 0.5, dur: 20, d: 2, dx: 40, dy: -260 },
  { l: 18, t: 84, s: 3, o: 0.4, dur: 26, d: 9, dx: -30, dy: -300 },
  { l: 30, t: 46, s: 2.5, o: 0.35, dur: 18, d: 5, dx: 30, dy: -200 },
  { l: 46, t: 70, s: 4.5, o: 0.45, dur: 24, d: 12, dx: -40, dy: -280 },
  { l: 58, t: 38, s: 2, o: 0.3, dur: 16, d: 1, dx: 26, dy: -170 },
  { l: 72, t: 80, s: 3.5, o: 0.42, dur: 22, d: 7, dx: -32, dy: -240 },
  { l: 86, t: 52, s: 5, o: 0.38, dur: 27, d: 15, dx: 36, dy: -300 },
  { l: 94, t: 74, s: 2.5, o: 0.36, dur: 19, d: 4, dx: -24, dy: -210 },
  { l: 12, t: 30, s: 2, o: 0.3, dur: 17, d: 11, dx: 24, dy: -160 },
  { l: 64, t: 92, s: 4, o: 0.44, dur: 25, d: 6, dx: 30, dy: -280 },
  { l: 80, t: 26, s: 2.2, o: 0.28, dur: 21, d: 3, dx: -26, dy: -180 },
  { l: 40, t: 96, s: 3, o: 0.4, dur: 23, d: 14, dx: 28, dy: -260 },
]

function moteStyle(m) {
  return {
    left: m.l + '%',
    top: m.t + '%',
    width: m.s + 'px',
    height: m.s + 'px',
    '--o': m.o,
    '--dx': m.dx + 'px',
    '--dy': m.dy + 'px',
    animationDuration: m.dur + 's',
    animationDelay: '-' + m.d + 's',
  }
}

function seedStyle(s) {
  return {
    left: s.l + '%',
    top: s.t + '%',
    width: s.s + 'px',
    height: s.s + 'px',
    '--o': s.o,
    '--dx': s.dx + 'px',
    '--dy': s.dy + 'px',
    '--rot': s.rot + 'deg',
    animationDuration: s.dur + 's',
    animationDelay: '-' + s.d + 's',
  }
}
</script>

<template>
  <div class="backdrop" :style="tones({ '--accent': accent })" aria-hidden="true">
    <!-- 国别城景插画（官方世界展示页原图）：桌面横图、窄屏竖图 -->
    <div :key="slug" class="scene">
      <picture>
        <source media="(max-width: 820px)" :srcset="scenePortrait" />
        <img :src="sceneLand" alt="" decoding="async" />
      </picture>
    </div>
    <div class="wash"></div>
    <!-- 桌面端左缘横向压暗：侧栏改为透明浮层后，用它给栏内文字托底 -->
    <div class="side-wash"></div>

    <template v-if="isMondstadt">
      <!-- 风带：沿气流方向缓慢流动的细线，带卷曲收尾 -->
      <svg class="gusts" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        <path
          class="gust g1"
          d="M-40 240 C200 190 330 280 520 232 C640 202 690 150 650 126 C612 104 578 144 622 172 C700 220 860 188 1010 150 C1130 120 1260 140 1380 112"
        />
        <path
          class="gust g2"
          d="M-60 520 C180 470 300 560 470 512 C590 478 640 430 604 406 C570 384 538 422 580 450 C660 500 840 470 980 430 C1120 392 1260 420 1470 380"
        />
        <path
          class="gust g3"
          d="M120 760 C280 730 380 790 520 760 C610 740 660 700 630 682 C600 664 574 696 610 718 C690 760 840 730 960 700 C1060 676 1150 686 1240 660"
        />
      </svg>

      <!-- 蒲公英絮 -->
      <div class="seeds">
        <span v-for="(s, i) in seeds" :key="i" class="seed" :style="seedStyle(s)">
          <svg viewBox="0 0 32 32">
            <g fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round">
              <line x1="16" y1="23" x2="16" y2="12" />
              <line x1="16" y1="12" x2="16" y2="4" />
              <line x1="16" y1="12" x2="10.5" y2="5.5" />
              <line x1="16" y1="12" x2="21.5" y2="5.5" />
              <line x1="16" y1="12" x2="6.5" y2="8.5" />
              <line x1="16" y1="12" x2="25.5" y2="8.5" />
              <line x1="16" y1="12" x2="4.5" y2="12.5" />
              <line x1="16" y1="12" x2="27.5" y2="12.5" />
            </g>
            <circle cx="16" cy="24.2" r="1.3" fill="currentColor" />
          </svg>
        </span>
      </div>

      <!-- 暖金浮尘 -->
      <div class="motes">
        <span v-for="(m, i) in motes" :key="`mote-${i}`" class="mote" :style="moteStyle(m)"></span>
      </div>
    </template>

    <template v-else>
      <!-- 其它六国：元素氛围层（光晕 + 浮尘 / 落雪） -->
      <div class="halo" :class="{ 'is-fall': fall }"></div>
      <div class="ambient" :class="{ 'is-fall': fall }">
        <span v-for="(a, i) in ambient" :key="`amb-${i}`" class="amb" :style="ambStyle(a)"></span>
      </div>
    </template>
  </div>
</template>

<style scoped>
/* 固定在视口内的背景层：铺满整屏（插画一直延伸到左侧栏下方），滚动时城景保持不动 */
.backdrop {
  position: fixed;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  pointer-events: none;
  background: #070b10;
}

.scene {
  position: absolute;
  inset: 0;
  overflow: hidden;
  animation: scene-in 0.8s ease both;
}
@keyframes scene-in {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
.scene picture,
.scene img {
  display: block;
  width: 100%;
  height: 100%;
}
.scene img {
  object-fit: cover;
  object-position: 50% 42%;
  filter: saturate(0.94) contrast(1.02);
  transform-origin: 50% 46%;
  animation: scene-drift 52s ease-in-out infinite alternate;
  will-change: transform;
}
@keyframes scene-drift {
  from {
    transform: scale(1.03) translate3d(0, 0, 0);
  }
  to {
    transform: scale(1.095) translate3d(-1.1%, -0.8%, 0);
  }
}

/* 压暗与着色：页眉区更深，中段让插画透出来；再叠主题色光晕把官方城景统一到本站的暗色体系 */
.wash {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(
      180deg,
      rgba(7, 11, 17, 0.9) 0%,
      rgba(7, 11, 17, 0.68) 9%,
      rgba(7, 11, 17, 0.46) 28%,
      rgba(6, 10, 15, 0.5) 62%,
      rgba(5, 8, 12, 0.78) 100%
    ),
    radial-gradient(
      1300px 860px at 50% 38%,
      transparent 0%,
      rgba(5, 8, 12, 0.2) 58%,
      rgba(4, 7, 11, 0.56) 100%
    ),
    radial-gradient(900px 620px at 82% -6%, color-mix(in srgb, var(--accent) 15%, transparent), transparent 68%),
    radial-gradient(760px 560px at 6% 34%, color-mix(in srgb, var(--accent) 9%, transparent), transparent 70%);
}

/* 左缘压暗：从侧栏内容区向右渐隐，代替原先的实心侧栏底色；不画线，只靠明暗分层 */
.side-wash {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: 520px;
  z-index: 1;
  pointer-events: none;
  background: linear-gradient(
    90deg,
    rgba(6, 10, 16, 0.94) 0px,
    rgba(6, 10, 16, 0.86) 150px,
    rgba(6, 10, 16, 0.66) 230px,
    rgba(6, 10, 16, 0.38) 320px,
    rgba(6, 10, 16, 0.12) 420px,
    rgba(6, 10, 16, 0) 520px
  );
}

/* —— 风带 —— */
.gusts {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
.gust {
  fill: none;
  stroke: var(--accent);
  stroke-width: 1.3;
  stroke-linecap: round;
  stroke-dasharray: 280 1700;
  opacity: 0.28;
  animation: gust 28s linear infinite;
}
.g1 { animation-duration: 30s; }
.g2 { animation-duration: 38s; animation-delay: -9s; opacity: 0.2; stroke-width: 1.1; }
.g3 { animation-duration: 34s; animation-delay: -17s; opacity: 0.18; }

@keyframes gust {
  from { stroke-dashoffset: 280; }
  to { stroke-dashoffset: -1700; }
}

/* —— 蒲公英絮 —— */
.seeds {
  position: absolute;
  inset: 0;
}
.seed {
  position: absolute;
  color: color-mix(in srgb, var(--accent) 42%, #ffe9b4);
  opacity: 0;
  animation-name: seed-drift;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
  will-change: transform, opacity;
}
.seed svg {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
}

@keyframes seed-drift {
  0% {
    transform: translate3d(0, 0, 0) rotate(var(--rot, 0deg));
    opacity: 0;
  }
  10% { opacity: var(--o, 0.4); }
  78% { opacity: var(--o, 0.4); }
  100% {
    transform: translate3d(var(--dx), var(--dy), 0) rotate(calc(var(--rot, 0deg) + 70deg));
    opacity: 0;
  }
}

/* —— 暖金浮尘 —— */
.motes {
  position: absolute;
  inset: 0;
}
.mote {
  position: absolute;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    color-mix(in srgb, var(--accent-2, #e9c46a) 68%, #ffffff) 0%,
    color-mix(in srgb, var(--accent-2, #e9c46a) 55%, transparent) 48%,
    transparent 74%
  );
  box-shadow: 0 0 10px color-mix(in srgb, var(--accent-2, #e9c46a) 70%, transparent);
  opacity: 0;
  animation-name: mote-rise;
  animation-timing-function: ease-in-out;
  animation-iteration-count: infinite;
  will-change: transform, opacity;
}
@keyframes mote-rise {
  0% {
    transform: translate3d(0, 0, 0) scale(0.7);
    opacity: 0;
  }
  14% {
    opacity: var(--o, 0.4);
  }
  62% {
    opacity: calc(var(--o, 0.4) * 0.72);
  }
  100% {
    transform: translate3d(var(--dx, 24px), var(--dy, -220px), 0) scale(1.18);
    opacity: 0;
  }
}

/* —— 其它六国：元素氛围层 —— */
.halo {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(520px 420px at 84% 10%, color-mix(in srgb, var(--accent) 14%, transparent), transparent 70%),
    radial-gradient(460px 380px at 8% 78%, color-mix(in srgb, var(--accent) 8%, transparent), transparent 72%);
  animation: halo-breathe 14s ease-in-out infinite;
}
.halo.is-fall {
  background:
    radial-gradient(620px 480px at 80% 6%, color-mix(in srgb, var(--accent) 18%, transparent), transparent 70%),
    radial-gradient(520px 420px at 10% 72%, color-mix(in srgb, var(--accent) 9%, transparent), transparent 74%);
}
@keyframes halo-breathe {
  0%,
  100% {
    opacity: 0.75;
  }
  50% {
    opacity: 1;
  }
}
.ambient {
  position: absolute;
  inset: 0;
}
.amb {
  position: absolute;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    color-mix(in srgb, var(--accent) 62%, #ffffff) 0%,
    color-mix(in srgb, var(--accent) 52%, transparent) 46%,
    transparent 76%
  );
  box-shadow: 0 0 10px color-mix(in srgb, var(--accent) 62%, transparent);
  opacity: 0;
  animation-name: amb-rise;
  animation-timing-function: ease-in-out;
  animation-iteration-count: infinite;
  will-change: transform, opacity;
}
.ambient.is-fall .amb {
  animation-name: amb-fall;
  border-radius: 1px;
  rotate: 12deg;
}
@keyframes amb-rise {
  0% {
    transform: translate3d(0, 0, 0) scale(0.6);
    opacity: 0;
  }
  14% {
    opacity: var(--o, 0.4);
  }
  64% {
    opacity: calc(var(--o, 0.4) * 0.7);
  }
  100% {
    transform: translate3d(var(--dx, 24px), var(--dy, -200px), 0) scale(1.25);
    opacity: 0;
  }
}
@keyframes amb-fall {
  0% {
    transform: translate3d(0, 0, 0) scale(0.8);
    opacity: 0;
  }
  12% {
    opacity: var(--o, 0.4);
  }
  100% {
    transform: translate3d(calc(var(--dx, 24px) * 0.6), calc(var(--dy, -200px) * -3.2), 0);
    opacity: 0;
  }
}

/* 窄屏：背景铺满整个视口（顶部导航本身有实色底，盖在它上面） */
@media (max-width: 820px) {
  .side-wash {
    display: none;
  }
  .scene img {
    object-position: 50% 34%;
  }
  .wash {
    background:
      linear-gradient(
        180deg,
        rgba(7, 11, 17, 0.82) 0%,
        rgba(7, 11, 17, 0.58) 14%,
        rgba(7, 11, 17, 0.5) 52%,
        rgba(5, 8, 12, 0.8) 100%
      ),
      radial-gradient(
        120% 70% at 50% 38%,
        transparent 0%,
        rgba(5, 8, 12, 0.22) 60%,
        rgba(4, 7, 11, 0.5) 100%
      ),
      radial-gradient(560px 420px at 86% -4%, color-mix(in srgb, var(--accent) 15%, transparent), transparent 70%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .scene,
  .scene img,
  .gust,
  .seed,
  .mote,
  .halo,
  .amb {
    animation: none;
  }
  .seed,
  .mote,
  .amb {
    display: none;
  }
}
</style>
