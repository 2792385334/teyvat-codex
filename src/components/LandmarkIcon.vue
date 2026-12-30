<script setup>
defineProps({
  symbol: { type: String, required: true },
})
</script>

<template>
  <svg
    class="icon"
    viewBox="0 0 120 84"
    fill="none"
    stroke="currentColor"
    stroke-width="1.6"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <!-- 蒙德 -->
    <template v-if="symbol === 'city'">
      <path d="M14 68 H106" />
      <path d="M28 68 V44 H42 V68" />
      <path d="M25 44 L35 32 L45 44" />
      <path d="M60 68 V24 H76 V68" />
      <path d="M57 24 L68 8 L79 24" />
      <path d="M68 8 V2" />
      <path d="M86 68 V50 H98 V68" />
      <path d="M83 50 L92 40 L101 50" />
      <path d="M50 68 V56 H60 V68" />
      <path d="M12 75 C32 71 46 75 60 75 C78 75 92 71 108 75" stroke-dasharray="3 6" opacity="0.6" />
    </template>

    <template v-else-if="symbol === 'lake'">
      <path d="M12 42 H108" />
      <path d="M30 42 V30 L38 20 L46 30 V42" />
      <path d="M54 42 V26 L60 18 L66 26 V42" />
      <path d="M86 42 V34 H94 V42" />
      <circle cx="98" cy="18" r="7" />
      <path d="M12 54 C28 48 42 48 58 54 S88 60 108 54" />
      <path d="M12 66 C28 60 42 60 58 66 S88 72 108 66" />
    </template>

    <template v-else-if="symbol === 'tree'">
      <path d="M60 76 V46" />
      <path d="M60 56 C46 54 40 44 44 34" />
      <path d="M60 50 C74 48 80 38 76 28" />
      <path
        d="M60 44 C48 42 40 32 46 22 C42 12 52 4 60 10 C68 4 78 12 74 22 C80 32 72 42 60 44 Z"
      />
      <path d="M18 78 C34 72 46 78 60 78 C74 78 86 72 102 78" stroke-dasharray="3 6" opacity="0.6" />
    </template>

    <template v-else-if="symbol === 'mountain'">
      <path d="M8 70 L40 30 L56 48 L72 20 L112 70 Z" />
      <path d="M72 20 L66 32 L78 32" />
      <path d="M40 30 L36 38 L46 38" />
      <path d="M76 20 V10 L90 14 L76 18" />
      <path d="M14 76 C30 72 42 76 58 76 C74 76 86 72 102 76" stroke-dasharray="3 6" opacity="0.6" />
    </template>

    <template v-else-if="symbol === 'forest'">
      <path d="M26 68 V56" />
      <path d="M14 56 L26 24 L38 56 Z" />
      <path d="M26 44 L14 30 H38" opacity="0.6" />
      <path d="M56 70 V60" />
      <path d="M46 60 L56 34 L66 60 Z" />
      <path d="M84 68 V56" />
      <path d="M73 56 L84 28 L95 56 Z" />
      <path d="M10 76 C28 70 44 76 60 76 C78 76 94 70 110 76" stroke-dasharray="3 6" opacity="0.6" />
    </template>

    <template v-else-if="symbol === 'winery'">
      <circle cx="98" cy="18" r="7" />
      <path d="M14 66 H92" />
      <path d="M30 66 V40 H64 V66" />
      <path d="M24 40 L47 22 L70 40 Z" />
      <path d="M47 22 V14" />
      <path d="M41 66 V52 H51 V66" />
      <path d="M10 74 C22 68 34 70 44 74" />
      <path d="M20 79 C34 73 48 75 60 79" opacity="0.6" />
    </template>

    <!-- 璃月 -->
    <template v-else-if="symbol === 'harbor'">
      <path d="M30 58 H74 L66 66 H38 Z" />
      <path d="M52 58 V22" />
      <path d="M52 26 C68 30 72 40 70 50 H52 Z" />
      <path d="M48 32 C38 36 34 42 36 50 H48 Z" />
      <path d="M36 58 V46 M68 58 V48" opacity="0.6" />
      <path d="M12 74 C28 68 40 74 54 74 S82 80 108 74" stroke-dasharray="3 6" opacity="0.6" />
    </template>

    <template v-else-if="symbol === 'pavilion'">
      <path d="M28 56 V72 M92 56 V72" />
      <path d="M22 56 H98" />
      <path d="M30 56 V44 H90 V56" />
      <path d="M24 44 L40 30 H80 L96 44 Z" />
      <path d="M42 30 L48 20 H72 L78 30" />
      <path d="M60 20 V10" />
      <path d="M38 74 C46 70 52 74 58 74 M66 74 C74 70 80 72 86 76" opacity="0.6" />
      <path d="M18 78 C34 74 46 78 60 78 S88 74 102 78" stroke-dasharray="3 6" opacity="0.6" />
    </template>

    <template v-else-if="symbol === 'peak'">
      <path d="M16 72 V40 L24 32 L32 40 V72" />
      <path d="M42 72 V22 L51 12 L60 22 V72" />
      <path d="M70 72 V44 L78 34 L86 44 V72" />
      <path d="M8 46 C16 42 22 44 28 46 M94 50 C100 46 106 48 112 50" opacity="0.5" />
      <path d="M10 78 C28 74 44 78 60 78 S92 74 110 78" stroke-dasharray="3 6" opacity="0.6" />
    </template>

    <template v-else-if="symbol === 'inn'">
      <path d="M30 74 H90" />
      <path d="M40 74 V44 H80 V74" />
      <path d="M32 44 L44 28 H76 L88 44 Z" />
      <path d="M42 28 L48 16 H72 L78 28 Z" />
      <path d="M60 16 V8" />
      <path d="M44 74 V58 M56 74 V58 M64 74 V58 M76 74 V58" opacity="0.7" />
      <path d="M52 52 H68 V60 H52 Z" />
      <path d="M14 76 C24 72 34 76 42 78 M78 78 C86 74 96 70 106 74" opacity="0.6" />
    </template>

    <template v-else-if="symbol === 'chasm'">
      <path d="M10 74 L28 30 L46 74" />
      <path d="M110 74 L92 32 L74 74" />
      <path d="M60 74 C52 68 54 60 60 58 C66 60 68 68 60 74 Z" />
      <path d="M60 58 C54 54 56 46 60 44 C64 46 66 54 60 58 Z" opacity="0.7" />
      <path d="M60 44 V28 M60 30 L74 34" />
      <path d="M36 80 C46 76 54 80 60 80 S74 76 84 80" stroke-dasharray="3 6" opacity="0.6" />
    </template>

    <template v-else-if="symbol === 'ruins'">
      <path d="M18 72 V46 H30 V72" />
      <path d="M16 46 L24 38 L32 46" />
      <path d="M44 72 V30 H56 V72" />
      <path d="M42 30 L50 22 L58 30" />
      <path d="M70 72 V50 H82 V72" />
      <path d="M68 50 L76 42 L84 50" />
      <path d="M34 62 H44" />
      <path d="M12 80 C28 76 42 80 58 80 S90 76 108 80" stroke-dasharray="3 6" opacity="0.6" />
    </template>

    <!-- 稻妻 -->
    <template v-else-if="symbol === 'castle'">
      <path d="M20 72 H100" />
      <path d="M34 72 V56 H86 V72" />
      <path d="M26 56 Q40 54 44 44 H76 Q80 54 94 56 Z" />
      <path d="M42 44 V36 H78 V44" />
      <path d="M34 36 Q46 34 52 22 H68 Q74 34 86 36 Z" />
      <path d="M60 22 V12" />
      <path d="M52 64 V58 H68 V64" />
      <path d="M18 78 C34 74 46 78 60 78 S88 74 102 78" stroke-dasharray="3 6" opacity="0.6" />
    </template>

    <template v-else-if="symbol === 'shrine'">
      <path d="M24 74 V40 M96 74 V40" />
      <path d="M12 36 Q60 26 108 36 L106 44 Q60 34 14 44 Z" />
      <path d="M22 54 H98" />
      <path d="M60 32 V54" />
      <path d="M14 78 C30 74 44 78 60 78 S90 74 106 78" stroke-dasharray="3 6" opacity="0.6" />
    </template>

    <template v-else-if="symbol === 'port'">
      <path d="M16 66 H58" />
      <path d="M26 66 V36 H34 V66" />
      <path d="M30 36 L82 26" />
      <path d="M82 26 V40" />
      <path d="M72 40 H92 V52 H72 Z" />
      <path d="M76 40 V52 M82 40 V52 M88 40 V52" opacity="0.5" />
      <path d="M64 70 H104 L96 80 H72 Z" />
      <path d="M12 80 C28 76 42 80 56 80" opacity="0.6" />
    </template>

    <template v-else-if="symbol === 'gorge'">
      <path d="M12 72 L34 26 L44 44 L50 72" />
      <path d="M108 72 L86 26 L76 44 L70 72" />
      <path d="M60 14 L55 30 L64 34 L57 50 L63 66" />
      <path d="M34 78 C46 74 54 78 60 78 S78 74 90 78" stroke-dasharray="3 6" opacity="0.6" />
    </template>

    <template v-else-if="symbol === 'coral'">
      <path d="M16 72 C30 60 46 58 60 60 C76 57 92 60 104 72" />
      <path d="M44 60 V40" />
      <path d="M44 52 C36 48 34 42 36 36 M44 50 C52 46 54 40 52 34" />
      <path d="M76 60 V44" />
      <path d="M76 54 C68 50 66 44 68 38 M76 52 C84 48 86 42 84 36" />
      <path d="M12 80 C28 76 44 80 60 80 S92 76 108 80" stroke-dasharray="3 6" opacity="0.6" />
    </template>

    <template v-else-if="symbol === 'storm'">
      <path
        d="M30 40 C30 28 44 22 54 28 C62 18 82 22 84 36 C96 36 100 48 90 52 H34 C22 52 20 40 30 40 Z"
      />
      <path d="M60 54 L52 66 L62 68 L54 80" />
      <path d="M10 64 H32 M88 64 H110" opacity="0.5" />
      <path d="M18 74 H36 M84 74 H102" opacity="0.4" />
    </template>

    <!-- 须弥 -->
    <template v-else-if="symbol === 'treecity'">
      <path d="M54 74 V48 M66 74 V48" />
      <path
        d="M60 48 C42 48 32 36 38 24 C42 12 56 8 66 12 C82 8 92 20 88 30 C92 42 78 50 60 48 Z"
      />
      <path d="M40 74 V60 H48 V74 M38 60 L44 54 L50 60" />
      <path d="M70 74 V58 H78 V74 M68 58 L74 52 L80 58" />
      <path d="M14 78 C30 74 44 78 60 78 S90 74 106 78" stroke-dasharray="3 6" opacity="0.6" />
    </template>

    <template v-else-if="symbol === 'hut'">
      <path d="M40 74 V48 H78 V74" />
      <path d="M34 48 L59 28 L84 48 Z" />
      <path d="M52 74 V60 H64 V74" />
      <path d="M78 62 H98" />
      <path d="M92 62 C98 54 108 54 112 60 C106 60 100 64 96 68 Z" />
      <path d="M16 78 C32 74 46 78 58 78" stroke-dasharray="3 6" opacity="0.6" />
    </template>

    <template v-else-if="symbol === 'dream'">
      <path d="M60 76 V48" />
      <path d="M60 48 C38 48 30 32 46 22 C52 10 70 10 76 22 C94 32 84 48 60 48 Z" />
      <path d="M52 76 C44 70 48 62 54 62" />
      <circle cx="22" cy="24" r="3" />
      <circle cx="100" cy="34" r="2.5" />
      <circle cx="94" cy="12" r="2" />
      <circle cx="18" cy="48" r="2" />
      <path d="M14 80 C30 76 44 80 60 80 S90 76 106 80" stroke-dasharray="3 6" opacity="0.6" />
    </template>

    <template v-else-if="symbol === 'pyramid'">
      <path d="M16 72 H104" />
      <path d="M22 72 V56 H38 V44 H52 V32 H68 V44 H82 V56 H98 V72" />
      <path d="M56 72 V62 H64 V72" />
      <circle cx="60" cy="18" r="6" />
      <path d="M60 26 V32" opacity="0.6" />
    </template>

    <template v-else-if="symbol === 'sail'">
      <path d="M22 60 H88 L78 72 H34 Z" />
      <path d="M58 60 V18" />
      <path d="M58 20 C76 30 82 46 78 56 H58 Z" />
      <path d="M52 34 C42 38 38 46 40 54 H52 Z" opacity="0.7" />
      <path d="M10 78 C26 74 42 78 58 78 S90 74 108 78" stroke-dasharray="3 6" opacity="0.6" />
    </template>

    <template v-else-if="symbol === 'dunes'">
      <circle cx="92" cy="20" r="7" />
      <path d="M8 72 C28 54 50 50 68 62 C82 70 98 62 112 66" />
      <path d="M30 70 V62 H42 V70" />
      <path d="M28 62 L36 54 L44 62" />
      <path d="M70 70 V64 H80 V70" />
      <path d="M12 78 C30 74 46 78 60 78 S90 74 108 78" stroke-dasharray="3 6" opacity="0.6" />
    </template>

    <!-- 枫丹 -->
    <template v-else-if="symbol === 'palace'">
      <path d="M14 72 H106" />
      <path d="M30 72 V42 H90 V72" />
      <path d="M40 42 V34 H80 V42" />
      <path d="M42 34 C46 20 74 20 78 34" />
      <path d="M60 22 V14" />
      <path d="M38 72 V52 M50 72 V52 M70 72 V52 M82 72 V52" opacity="0.7" />
      <path d="M10 78 C28 74 44 78 60 78 S92 74 110 78" stroke-dasharray="3 6" opacity="0.6" />
    </template>

    <template v-else-if="symbol === 'opera'">
      <path d="M22 72 V28 Q60 8 98 28 V72" />
      <path d="M22 28 C38 30 46 44 46 58 V72 H22 Z" />
      <path d="M98 28 C82 30 74 44 74 58 V72 H98 Z" />
      <path d="M44 72 V52 M60 72 V46 M76 72 V52" />
      <circle cx="60" cy="24" r="4" />
      <path d="M56 24 L60 20 L64 24" opacity="0.6" />
      <path d="M14 78 C30 74 44 78 60 78 S90 74 106 78" stroke-dasharray="3 6" opacity="0.6" />
    </template>

    <template v-else-if="symbol === 'fountain'">
      <path d="M20 72 H100" />
      <path d="M40 72 V58 H80 V72" />
      <path d="M52 58 V46 H68 V58" />
      <path d="M44 46 C42 34 52 24 60 22 C68 24 78 34 76 46 Z" />
      <path d="M60 22 V14" />
      <path d="M38 34 C30 38 28 46 32 50 M82 34 C90 38 92 46 88 50" opacity="0.7" />
      <path d="M50 28 C44 30 42 36 44 40 M70 28 C76 30 78 36 76 40" opacity="0.7" />
      <path d="M14 80 C30 76 44 80 60 80 S90 76 106 80" stroke-dasharray="3 6" opacity="0.6" />
    </template>

    <template v-else-if="symbol === 'fortress'">
      <path d="M14 74 H106" />
      <path d="M24 74 V42 H72 V74" />
      <path d="M18 42 H78 L72 30 H24 Z" />
      <circle cx="86" cy="48" r="13" />
      <circle cx="86" cy="48" r="4" />
      <path d="M86 31 V26 M86 65 V70 M69 48 H64 M103 48 H108" />
      <path d="M74 36 L70 32 M98 60 L102 64 M98 36 L102 32 M74 60 L70 64" />
      <path d="M40 74 V60 H54 V74" />
      <path d="M10 80 C28 76 44 80 58 80" opacity="0.6" />
    </template>

    <template v-else-if="symbol === 'gear'">
      <circle cx="50" cy="42" r="16" />
      <circle cx="50" cy="42" r="6" />
      <path d="M50 18 V12 M50 72 V66 M26 42 H20 M80 42 H74 M34 26 L30 22 M66 58 L70 62 M66 26 L70 22 M34 58 L30 62" />
      <path d="M86 72 V32 H96 V72" />
      <path d="M96 34 L106 40 L96 46" />
      <path d="M12 80 C30 76 46 80 60 80 S88 76 106 80" stroke-dasharray="3 6" opacity="0.6" />
    </template>

    <template v-else-if="symbol === 'lift'">
      <path d="M20 76 H100" />
      <path d="M38 76 V20 H82 V76" />
      <path d="M38 20 L60 10 L82 20" />
      <path d="M50 38 V54 M50 38 L44 44 M50 38 L56 44" />
      <path d="M70 54 V38 M70 54 L64 48 M70 54 L76 48" />
      <path d="M12 82 C28 78 44 82 60 82 S88 78 108 82" stroke-dasharray="3 6" opacity="0.6" />
    </template>

    <!-- 纳塔 -->
    <template v-else-if="symbol === 'arena'">
      <path d="M14 72 H106" />
      <path d="M24 72 V54 C24 40 40 32 60 32 C80 32 96 40 96 54 V72" />
      <path d="M34 72 V58 C34 48 46 42 60 42 C74 42 86 48 86 58 V72" opacity="0.6" />
      <path d="M60 30 C56 24 58 16 60 10 C64 16 68 20 66 26 C70 24 72 18 72 14 C78 22 78 30 72 32 Z" />
      <path d="M36 72 V62 M48 72 V66 M72 72 V66 M84 72 V62" opacity="0.5" />
    </template>

    <template v-else-if="symbol === 'cliff'">
      <path d="M10 72 V40 L30 32 V72" />
      <path d="M110 72 V34 L90 40 V72" />
      <path d="M30 38 C44 46 76 46 90 38" />
      <path d="M30 46 C44 56 76 56 90 46" />
      <path d="M40 44 V52 M50 47 V56 M60 48 V58 M70 47 V56 M80 44 V52" />
      <path d="M52 30 V14 M52 20 L64 16" opacity="0.7" />
      <path d="M16 78 C36 74 48 78 60 78 S88 74 106 78" stroke-dasharray="3 6" opacity="0.6" />
    </template>

    <template v-else-if="symbol === 'spring'">
      <path d="M16 66 C28 58 44 58 60 60 C78 58 92 60 104 66 C92 74 30 74 16 66 Z" />
      <path d="M38 50 C32 44 42 40 36 32 M60 52 C54 44 66 40 60 30 M82 50 C76 44 86 40 80 32" />
      <path d="M20 80 C34 76 48 80 60 80 S86 76 100 80" stroke-dasharray="3 6" opacity="0.6" />
    </template>

    <template v-else-if="symbol === 'crystal'">
      <path d="M10 74 C24 64 36 66 46 70 L60 62 L76 70 C88 64 100 66 110 74 Z" />
      <path d="M48 70 V30 L60 16 L72 30 V70" />
      <path d="M60 16 V70 M48 38 L60 48 L72 38" />
      <path d="M30 72 V50 L37 42 L44 50 V72" />
      <path d="M76 72 V52 L83 44 L90 52 V72" />
    </template>

    <template v-else-if="symbol === 'smoke'">
      <path d="M34 72 H86" />
      <path d="M44 72 V58 H76 V72" />
      <path d="M40 58 H80 L74 48 H46 Z" />
      <path d="M54 44 C46 36 62 32 54 22 C48 14 60 10 58 4" />
      <path d="M68 44 C62 36 76 32 70 22 C66 16 76 12 74 8" opacity="0.6" />
      <path d="M16 78 C32 74 46 78 60 78 S88 74 106 78" stroke-dasharray="3 6" opacity="0.6" />
    </template>

    <template v-else-if="symbol === 'wing'">
      <path
        d="M16 70 C32 42 58 24 102 18 C88 34 76 42 62 46 C72 48 82 46 92 40 C80 56 64 64 46 66 C38 74 24 76 16 70 Z"
      />
      <path d="M32 60 L82 32 M36 52 L70 30 M44 64 L62 52" opacity="0.6" />
    </template>

    <!-- 至冬 -->
    <template v-else-if="symbol === 'icepalace'">
      <path d="M14 72 H106" />
      <path d="M34 72 V48 H86 V72" />
      <path d="M52 48 V30 L60 14 L68 30 V48" />
      <path d="M34 48 L28 38 L22 48" />
      <path d="M86 48 L92 38 L98 48" />
      <path d="M60 14 V6" />
      <path d="M54 72 V60 H66 V72" />
      <path d="M18 80 C32 76 46 80 60 80 S88 76 102 80" stroke-dasharray="3 6" opacity="0.6" />
    </template>

    <template v-else-if="symbol === 'tundra'">
      <path d="M30 70 V56 M16 56 L30 28 L44 56 Z M22 46 H38" />
      <path d="M58 72 V60 M46 60 L58 38 L70 60 Z M51 52 H65" />
      <path d="M86 68 V58 M76 58 L86 40 L96 58 Z" />
      <circle cx="76" cy="16" r="4" opacity="0.5" />
      <circle cx="96" cy="28" r="2.5" opacity="0.5" />
      <circle cx="58" cy="22" r="2" opacity="0.5" />
      <path d="M10 78 C28 74 44 78 60 78 S90 74 110 78" stroke-dasharray="3 6" opacity="0.6" />
    </template>

    <template v-else-if="symbol === 'tower'">
      <path d="M18 74 H102" />
      <path d="M42 74 V26 L60 10 L78 26 V74" />
      <path d="M52 52 H68 V62 H52 Z" />
      <path d="M42 34 L26 28 L42 42 M78 34 L94 28 L78 42" />
      <path d="M54 74 V64 H66 V74" />
      <path d="M12 80 C28 76 44 80 60 80 S90 76 106 80" stroke-dasharray="3 6" opacity="0.6" />
    </template>

    <template v-else-if="symbol === 'ship'">
      <path d="M22 58 H94 L84 70 H34 Z" />
      <path d="M40 58 V26 M62 58 V32" />
      <path d="M40 28 L58 38 L40 48 Z" />
      <path d="M62 34 L78 42 L62 50 Z" opacity="0.8" />
      <path d="M8 76 L24 70 L40 76 L58 72 L76 78 L96 72 L112 76" opacity="0.7" />
    </template>

    <template v-else-if="symbol === 'train'">
      <path d="M12 72 H108" />
      <path d="M24 46 H78 V62 H24 Z" />
      <path d="M24 36 H42 V46 H24 Z" />
      <path d="M62 34 H70 V46 H62 Z" />
      <circle cx="34" cy="64" r="6" />
      <circle cx="60" cy="66" r="6" />
      <circle cx="82" cy="66" r="4" />
      <path d="M80 58 H96 V66 H80" />
      <circle cx="66" cy="24" r="4" opacity="0.6" />
      <circle cx="62" cy="14" r="3" opacity="0.45" />
      <path d="M12 80 H108" stroke-dasharray="6 4" opacity="0.5" />
    </template>

    <template v-else-if="symbol === 'icelake'">
      <path d="M12 50 L34 24 L50 44 L64 30 L88 50" />
      <path d="M34 24 L41 34 L34 38 L28 34 Z" opacity="0.6" />
      <circle cx="94" cy="20" r="7" opacity="0.7" />
      <path d="M8 60 C28 54 44 58 60 58 S90 54 112 60" />
      <path d="M20 68 L44 64 L62 70 L86 66 L100 72" opacity="0.6" />
      <path d="M44 64 L52 60 M62 70 L72 74" opacity="0.5" />
    </template>
  </svg>
</template>

<style scoped>
.icon {
  display: block;
  width: 120px;
  height: 84px;
  color: var(--accent);
}
</style>
