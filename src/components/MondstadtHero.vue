<script setup>
import { ref } from 'vue'

defineProps({
  tagline: { type: String, default: '风与蒲公英的城邦' },
  crest: { type: String, default: '' },
})

const heroEl = ref(null)
let rafId = 0

function onPointerMove(e) {
  const el = heroEl.value
  if (!el) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const r = el.getBoundingClientRect()
  const px = ((e.clientX - r.left) / r.width - 0.5) * 2
  const py = ((e.clientY - r.top) / r.height - 0.5) * 2
  cancelAnimationFrame(rafId)
  rafId = requestAnimationFrame(() => {
    el.style.setProperty('--px', px.toFixed(3))
    el.style.setProperty('--py', py.toFixed(3))
  })
}
function onPointerLeave() {
  const el = heroEl.value
  if (!el) return
  el.style.setProperty('--px', '0')
  el.style.setProperty('--py', '0')
}

const seeds = [
  { x: 140, y: 430, s: 0.9, o: 0.72, dx: 260, dy: -220, dur: 30, d: 2, rot: -18 },
  { x: 300, y: 350, s: 0.7, o: 0.55, dx: 300, dy: -180, dur: 26, d: 10, rot: 22 },
  { x: 500, y: 450, s: 1, o: 0.68, dx: 230, dy: -250, dur: 34, d: 16, rot: -8 },
  { x: 680, y: 400, s: 0.8, o: 0.58, dx: 280, dy: -200, dur: 29, d: 6, rot: 30 },
  { x: 840, y: 460, s: 0.9, o: 0.66, dx: 250, dy: -230, dur: 32, d: 20, rot: -26 },
  { x: 1000, y: 370, s: 0.7, o: 0.52, dx: 310, dy: -190, dur: 27, d: 13, rot: 14 },
  { x: 1130, y: 450, s: 1, o: 0.7, dx: 220, dy: -260, dur: 36, d: 4, rot: -34 },
  { x: 1250, y: 340, s: 0.75, o: 0.56, dx: 280, dy: -200, dur: 31, d: 22, rot: 26 },
  { x: 420, y: 240, s: 0.6, o: 0.46, dx: 320, dy: -160, dur: 25, d: 9, rot: -12 },
  { x: 960, y: 230, s: 0.65, o: 0.48, dx: 290, dy: -170, dur: 28, d: 18, rot: 36 },
]

function seedStyle(s) {
  return {
    animationDuration: s.dur + 's',
    animationDelay: '-' + s.d + 's',
    '--o': s.o,
    '--dx': s.dx + 'px',
    '--dy': s.dy + 'px',
    '--rot': s.rot + 'deg',
  }
}
</script>

<template>
  <section
    ref="heroEl"
    class="hero"
    aria-label="蒙德主视觉"
    @pointermove="onPointerMove"
    @pointerleave="onPointerLeave"
  >
    <img
      class="hero-img"
      src="/assets/regions/mondstadt.webp"
      alt="蒙德 · 风神与风龙的祝福"
      width="1600"
      height="900"
    />
    <span class="hero-shade" aria-hidden="true"></span>

    <svg class="fx" viewBox="0 0 1440 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <g id="ms-puff" fill="none" stroke="currentColor" stroke-width="0.9" stroke-linecap="round">
          <path d="M0 5 V-1" />
          <path d="M0 -1 L-6 -7 M0 -1 L0 -9 M0 -1 L6 -7 M0 -1 L-9 -2 M0 -1 L9 -2" />
          <circle cx="0" cy="5.6" r="0.9" fill="currentColor" stroke="none" />
        </g>
      </defs>

      <g class="ms-gusts" fill="none" stroke="#ffe6b0" stroke-linecap="round">
        <path
          class="ms-gust g1"
          d="M-40 250 C200 210 380 260 560 220 C700 190 760 150 720 120 C690 96 660 130 700 152 C780 198 960 170 1120 140 C1260 114 1360 124 1480 100"
        />
        <path
          class="ms-gust g2"
          d="M-60 380 C180 340 340 380 520 340 C650 312 700 280 668 258 C640 238 610 268 646 292 C730 344 900 320 1050 292 C1200 264 1320 280 1480 252"
        />
      </g>

      <g class="ms-seeds">
        <g v-for="(s, i) in seeds" :key="i" :transform="`translate(${s.x} ${s.y})`">
          <g class="ms-seed" :style="seedStyle(s)">
            <use href="#ms-puff" :transform="`scale(${s.s})`" />
          </g>
        </g>
      </g>
    </svg>

    <div class="hero-copy">
      <p class="hero-kicker">自由之都 · CITY OF FREEDOM</p>
      <p class="hero-line">{{ tagline }}</p>
      <p class="hero-desc">被风眷顾的国度 · 西风骑士团守护之地</p>
    </div>
    <span v-if="crest" class="hero-crest" :style="{ '--crest': `url(${crest})` }" aria-hidden="true"></span>
    <span class="hero-stamp" aria-hidden="true">MONDSTADT</span>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  margin-top: 28px;
  height: clamp(340px, 44vw, 500px);
  overflow: hidden;
  border: 1px solid color-mix(in srgb, var(--accent) 34%, transparent);
  border-radius: 18px;
  background: #0a1512;
  isolation: isolate;
}
.hero-img {
  position: absolute;
  inset: 0;
  z-index: 0;
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
  object-position: 0% 16%;
  translate: calc(var(--px, 0) * -10px) calc(var(--py, 0) * -6px);
  transition: translate 0.45s ease-out;
  animation: hero-drift 26s ease-in-out infinite alternate;
  will-change: scale, translate;
}
@keyframes hero-drift {
  from {
    scale: 1;
  }
  to {
    scale: 1.04;
  }
}
.hero-shade {
  position: absolute;
  inset: 0;
  z-index: 1;
  background:
    linear-gradient(
      90deg,
      rgba(5, 11, 13, 0.9) 0%,
      rgba(5, 11, 13, 0.62) 26%,
      rgba(5, 11, 13, 0.16) 48%,
      transparent 64%
    ),
    linear-gradient(180deg, rgba(5, 11, 13, 0.34) 0%, transparent 22%, transparent 56%, rgba(5, 10, 12, 0.9) 100%);
  pointer-events: none;
}
.fx {
  position: absolute;
  inset: 0;
  z-index: 2;
  width: 100%;
  height: 100%;
  display: block;
  pointer-events: none;
  translate: calc(var(--px, 0) * -22px) calc(var(--py, 0) * -12px);
  transition: translate 0.55s ease-out;
}

.hero-copy {
  position: absolute;
  z-index: 3;
  left: clamp(20px, 4vw, 44px);
  bottom: clamp(20px, 3.2vw, 36px);
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.hero-kicker {
  margin: 0;
  font-family: var(--font-latin);
  font-size: 10px;
  letter-spacing: 0.3em;
  color: var(--accent-2, #f0d28a);
}
.hero-line {
  margin: 0;
  font-family: var(--font-serif);
  font-size: clamp(26px, 3.5vw, 40px);
  font-weight: 600;
  letter-spacing: 0.12em;
  line-height: 1.2;
  color: #fff8e8;
  text-shadow: 0 4px 24px rgba(4, 10, 12, 0.85);
}
.hero-desc {
  margin: 0;
  font-size: 12px;
  letter-spacing: 0.14em;
  color: rgba(255, 244, 220, 0.78);
}
.hero-stamp {
  position: absolute;
  z-index: 3;
  top: 22px;
  right: 26px;
  writing-mode: vertical-rl;
  font-family: var(--font-latin);
  font-size: 10px;
  letter-spacing: 0.42em;
  color: rgba(255, 240, 205, 0.7);
  text-shadow: 0 1px 10px rgba(4, 10, 12, 0.8);
}
/* 国徽印章：位于竖排英文左侧，随主视觉轻轻呼吸 */
.hero-crest {
  position: absolute;
  z-index: 3;
  top: 19px;
  right: 52px;
  width: 56px;
  height: 56px;
  background: linear-gradient(
    180deg,
    rgba(255, 250, 238, 0.97) 10%,
    color-mix(in srgb, var(--accent) 30%, #fffbf0) 100%
  );
  -webkit-mask: var(--crest) center / contain no-repeat;
  mask: var(--crest) center / contain no-repeat;
  filter: drop-shadow(0 2px 10px rgba(4, 10, 12, 0.7))
    drop-shadow(0 0 16px color-mix(in srgb, var(--accent) 55%, transparent));
  opacity: 0.92;
  animation: crest-breathe 8s ease-in-out infinite;
  pointer-events: none;
}
@keyframes crest-breathe {
  0%,
  100% {
    translate: 0 0;
    opacity: 0.86;
  }
  50% {
    translate: 0 -4px;
    opacity: 1;
  }
}

/* 风带 */
.ms-gust {
  stroke-width: 1.5;
  stroke-dasharray: 260 1700;
  opacity: 0.26;
  animation: ms-gust 30s linear infinite;
}
.ms-gust.g2 {
  opacity: 0.17;
  stroke-width: 1.2;
  animation-duration: 38s;
  animation-delay: -10s;
}
@keyframes ms-gust {
  from {
    stroke-dashoffset: 260;
  }
  to {
    stroke-dashoffset: -1700;
  }
}

/* 蒲公英絮 */
.ms-seed {
  color: #fff3d4;
  opacity: 0;
  transform-box: fill-box;
  transform-origin: center;
  animation-name: ms-seed-drift;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
  will-change: transform, opacity;
}
@keyframes ms-seed-drift {
  0% {
    transform: translate(0, 0) rotate(var(--rot, 0deg));
    opacity: 0;
  }
  10% {
    opacity: var(--o, 0.6);
  }
  76% {
    opacity: var(--o, 0.6);
  }
  100% {
    transform: translate(var(--dx, 220px), var(--dy, -180px)) rotate(calc(var(--rot, 0deg) + 70deg));
    opacity: 0;
  }
}

@media (max-width: 900px) {
  .hero-img {
    object-position: 72% 38%;
  }
  .hero-shade {
    background:
      linear-gradient(180deg, rgba(5, 11, 13, 0.18) 0%, transparent 26%, rgba(5, 10, 12, 0.88) 100%),
      linear-gradient(90deg, rgba(5, 11, 13, 0.5) 0%, transparent 62%);
  }
}
@media (max-width: 640px) {
  .hero {
    height: clamp(300px, 78vw, 380px);
    border-radius: 14px;
  }
  .hero-line {
    letter-spacing: 0.08em;
  }
  .hero-stamp {
    display: none;
  }
  .hero-crest {
    top: 12px;
    right: 12px;
    width: 40px;
    height: 40px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero-img,
  .ms-gust,
  .ms-seed {
    animation: none;
  }
  .hero-crest {
    animation: none;
    translate: 0 0;
    opacity: 0.92;
  }
  .ms-seed {
    display: none;
  }
}

/* 旧版 WebView 兜底（Chromium < 111，不支持 color-mix）：ZCOOL 展示体只有 400 字重，
   600 会被合成粗体挤成重叠字块，这里退回 400 并用细描边补厚度。 */
@supports not (color: color-mix(in srgb, #ffffff 50%, #000000)) {
  .hero-line {
    font-weight: 400;
    -webkit-text-stroke: 0.035em currentColor;
  }
}
</style>
