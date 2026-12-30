<script setup>
defineProps({
  glyph: { type: String, required: true },
})

const ticks = Array.from({ length: 24 }, (_, i) => i * 15)
const major = [0, 90, 180, 270]
</script>

<template>
  <svg class="dial" viewBox="0 0 360 360" aria-hidden="true">
    <circle
      cx="180" cy="180" r="150"
      fill="none" stroke="currentColor" stroke-opacity="0.28" stroke-width="1"
      stroke-dasharray="2 6"
    />
    <circle cx="180" cy="180" r="122" fill="none" stroke="currentColor" stroke-opacity="0.42" stroke-width="1" />
    <circle cx="180" cy="180" r="96" fill="none" stroke="currentColor" stroke-opacity="0.16" stroke-width="1" />

    <g stroke="currentColor" stroke-opacity="0.3" stroke-width="1">
      <line
        v-for="a in ticks" :key="`t${a}`"
        x1="180" y1="14" x2="180" y2="24"
        :transform="`rotate(${a} 180 180)`"
      />
    </g>
    <g stroke="currentColor" stroke-opacity="0.55" stroke-width="1">
      <line
        v-for="a in major" :key="`m${a}`"
        x1="180" y1="8" x2="180" y2="28"
        :transform="`rotate(${a} 180 180)`"
      />
    </g>

    <g fill="currentColor" fill-opacity="0.6">
      <path d="M180 44 L189 58 L180 72 L171 58 Z" />
      <path d="M180 288 L189 302 L180 316 L171 302 Z" />
      <path d="M58 166 L67 180 L58 194 L49 180 Z" />
      <path d="M302 166 L311 180 L302 194 L293 180 Z" />
    </g>

    <text class="glyph" x="180" y="180" text-anchor="middle" dominant-baseline="central">{{ glyph }}</text>
  </svg>
</template>

<style scoped>
.dial {
  display: block;
  width: 100%;
  max-width: 310px;
  height: auto;
  color: var(--accent);
}
.glyph {
  font-family: var(--font-serif);
  font-size: 112px;
  font-weight: 500;
  fill: currentColor;
  fill-opacity: 0.92;
}
</style>
