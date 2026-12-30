<script setup>
defineProps({
  scene: { type: [Object, Function], required: true },
  kicker: { type: String, default: '' },
  tagline: { type: String, default: '' },
  desc: { type: String, default: '' },
  stamp: { type: String, default: '' },
})
</script>

<template>
  <section class="hero" :aria-label="`${stamp} 主视觉`">
    <component :is="scene" />
    <div class="hero-copy">
      <p v-if="kicker" class="hero-kicker">{{ kicker }}</p>
      <p class="hero-line">{{ tagline }}</p>
      <p v-if="desc" class="hero-desc">{{ desc }}</p>
    </div>
    <span v-if="stamp" class="hero-stamp" aria-hidden="true">{{ stamp }}</span>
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
  background: #0d1620;
  isolation: isolate;
}
.hero::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 1;
  background: linear-gradient(180deg, rgba(5, 10, 15, 0) 40%, rgba(5, 10, 15, 0.78) 100%);
  pointer-events: none;
}
.scene {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
}

.hero-copy {
  position: absolute;
  z-index: 2;
  left: clamp(20px, 4vw, 44px);
  bottom: clamp(20px, 3.2vw, 36px);
  max-width: min(74%, 640px);
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.hero-kicker {
  margin: 0;
  font-family: var(--font-latin);
  font-size: 10px;
  letter-spacing: 0.3em;
  color: color-mix(in srgb, var(--accent) 55%, #fff6e2);
}
.hero-line {
  margin: 0;
  font-family: var(--font-serif);
  font-size: clamp(24px, 3.4vw, 38px);
  font-weight: 600;
  letter-spacing: 0.14em;
  line-height: 1.2;
  color: #fff8ec;
  text-shadow: 0 4px 24px rgba(4, 10, 14, 0.7);
}
.hero-desc {
  margin: 0;
  font-size: 12px;
  letter-spacing: 0.14em;
  color: rgba(255, 246, 228, 0.74);
  text-shadow: 0 2px 12px rgba(4, 10, 14, 0.7);
}
.hero-stamp {
  position: absolute;
  z-index: 2;
  top: 22px;
  right: 26px;
  writing-mode: vertical-rl;
  font-family: var(--font-latin);
  font-size: 10px;
  letter-spacing: 0.42em;
  color: rgba(255, 246, 228, 0.62);
  text-shadow: 0 1px 10px rgba(4, 10, 14, 0.6);
}

@media (max-width: 640px) {
  .hero {
    height: clamp(280px, 72vw, 380px);
    border-radius: 14px;
  }
  .hero-copy {
    max-width: 92%;
  }
  .hero-line {
    letter-spacing: 0.1em;
  }
  .hero-stamp {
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
