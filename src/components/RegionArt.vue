<script setup>
defineProps({
  symbol: { type: String, required: true },
})
</script>

<template>
  <svg
    class="ra"
    viewBox="0 0 120 84"
    fill="none"
    stroke="currentColor"
    stroke-width="1.4"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <!-- ══════════ 璃月 ══════════ -->
    <template v-if="symbol === 'harbor'">
      <path class="sf2" d="M0 48 L14 36 L26 44 L40 30 L54 44 L68 36 L82 46 L96 34 L120 46 L120 56 L0 56 Z" />
      <g class="drift"><path class="sf" d="M6 22 C6 16 14 14 19 18 C24 12 34 14 35 21 C42 21 44 27 37 29 H10 C2 29 0 23 6 22 Z" /></g>
      <g class="drift2"><path class="sf" d="M74 18 C74 13 80 12 84 15 C88 10 96 12 96 18 C102 18 104 24 98 25 H78 C71 25 69 20 74 18 Z" /></g>
      <g>
        <path class="mf" d="M26 66 V52 H42 V66 Z" />
        <path class="mf" d="M30 52 V40 H52 V52 Z" />
        <path class="mf" d="M36 40 V28 H58 V40 Z" />
        <path class="mf2" d="M24 60 V52 H40 V60 Z" />
        <path class="mf" d="M64 66 V54 H82 V66 Z" />
        <path class="mf" d="M68 54 V42 H86 V54 Z" />
        <path class="tfill" d="M22 52 C30 48 38 46 41 42 C44 46 52 48 60 52 C50 54 32 54 22 52 Z" />
        <path class="tfill" d="M26 40 C33 37 39 35 41 31 C43 35 49 37 56 40 C48 42 34 42 26 40 Z" />
        <path class="tfill" d="M32 28 C39 26 44 24 47 19 C50 24 55 26 62 28 C54 30 40 30 32 28 Z" />
        <path class="tfill" d="M60 54 C67 51 73 49 75 45 C77 49 83 51 90 54 C82 56 68 56 60 54 Z" />
        <path class="tfill" d="M64 42 C70 40 75 38 77 34 C79 38 84 40 90 42 C83 44 71 44 64 42 Z" />
        <g class="goldg">
          <rect class="flick" x="33" y="55" width="3" height="5" rx=".8" />
          <rect class="flick2" x="40" y="55" width="3" height="5" rx=".8" />
          <rect class="flick3" x="46" y="57" width="3" height="4" rx=".8" />
          <rect class="flick" x="44" y="43" width="3" height="5" rx=".8" />
          <rect class="flick2" x="70" y="46" width="3" height="4" rx=".8" />
          <rect class="flick3" x="76" y="57" width="3" height="4" rx=".8" />
        </g>
        <path class="ln" d="M47 19 V12" />
        <circle class="glow flick2" cx="47" cy="11" r="1.6" />
      </g>
      <g>
        <path class="ln2" d="M8 66 V54 H22 V66 M12 66 V58 H18 V66" />
        <g class="goldg">
          <circle class="flick" cx="12" cy="51" r="2.2" />
          <circle class="flick3" cx="20" cy="51" r="2.2" />
        </g>
      </g>
      <path class="gr" d="M0 68 H120" />
      <g>
        <path class="wave" d="M2 72 C12 69 22 75 32 72 S52 69 62 72 S82 75 92 72 S112 69 122 72" />
        <path class="wave wave2" d="M0 78 C10 75 20 81 30 78 S50 75 60 78 S80 81 90 78 S110 75 120 78" />
      </g>
      <g class="goldg">
        <rect class="flick2" x="44" y="70" width="12" height="1.2" rx=".6" opacity=".7" />
      </g>
      <g class="bob">
        <path class="mf" d="M88 66 H110 L105 72 H92 Z" />
        <path class="ln2" d="M99 66 V48" />
        <path class="tfill" d="M100 50 C108 54 111 61 109 65 H100 Z" />
        <path class="tfill" d="M97 55 C91 58 89 62 90 65 H97 Z" opacity=".8" />
      </g>
      <circle class="glow flick" cx="68" cy="66" r="1.4" />
    </template>

    <template v-else-if="symbol === 'pavilion'">
      <g class="goldg">
        <circle class="flick" cx="14" cy="14" r=".8" />
        <circle class="flick2" cx="102" cy="12" r=".9" />
        <circle class="flick3" cx="88" cy="30" r=".7" />
        <circle class="flick" cx="24" cy="34" r=".7" />
      </g>
      <g class="drift3"><path class="sf" d="M-6 70 C6 60 20 62 28 66 C38 58 56 60 64 68 C76 62 94 64 104 68 C114 62 124 66 126 72 L-6 84 Z" /></g>
      <g class="drift"><path class="sf2" d="M6 62 C16 54 30 56 38 60 C48 52 66 54 74 62 C86 56 100 58 110 62 L120 70 H0 Z" /></g>
      <g class="bob">
        <circle class="halo" cx="60" cy="40" r="26" />
        <path class="mf" d="M34 44 C40 40 80 40 86 44 L76 54 C70 60 50 60 44 54 Z" />
        <path class="mf" d="M44 42 V32 H76 V42 Z" />
        <path class="mf" d="M52 32 V24 H68 V32 Z" />
        <path class="tfill" d="M38 32 C46 29 55 27 60 22 C65 27 74 29 82 32 C72 35 48 35 38 32 Z" />
        <path class="tfill" d="M46 24 C52 22 58 20 60 15 C62 20 68 22 74 24 C66 26 54 26 46 24 Z" />
        <path class="tfill" d="M32 42 C42 40 52 39 60 36 C68 39 78 40 88 42 C76 45 44 45 32 42 Z" />
        <path class="ln2" d="M60 15 V8" />
        <g class="goldg">
          <circle class="flick" cx="60" cy="7" r="1.6" />
          <rect class="flick" x="48" y="34" width="3" height="5" rx=".8" />
          <rect class="flick2" x="57" y="34" width="3" height="5" rx=".8" />
          <rect class="flick3" x="66" y="34" width="3" height="5" rx=".8" />
          <rect class="flick2" x="55" y="25" width="3" height="4" rx=".8" />
          <rect class="flick" x="62" y="25" width="3" height="4" rx=".8" />
        </g>
        <path class="glowline" d="M40 44 C44 50 48 50 50 46 M80 44 C76 50 72 50 70 46" />
      </g>
      <g class="bob2">
        <path class="mf" d="M22 52 L28 48 L33 52 L29 57 Z" />
        <path class="mf" d="M88 56 L93 52 L98 57 L94 61 Z" />
      </g>
      <g class="ln2">
        <path class="fly" d="M20 24 C22 22 24 22 26 24 C28 22 30 22 32 24" />
        <path class="fly2" d="M92 20 C94 18 96 18 98 20 C100 18 102 18 104 20" />
      </g>
      <g class="drift2"><path class="sf" d="M-8 78 C8 68 26 70 36 76 C48 68 68 70 78 78 C90 72 108 74 120 80 L126 86 L-8 86 Z" /></g>
    </template>

    <template v-else-if="symbol === 'peak'">
      <g class="drift"><path class="sf2" d="M-4 42 C10 36 24 38 34 42 C46 36 62 38 74 42 C88 36 104 38 124 42 L124 50 C104 46 88 48 74 52 C62 48 46 46 34 50 C24 46 10 44 -4 50 Z" /></g>
      <path class="sf2" d="M0 62 L12 34 L22 46 L34 28 L46 52 L58 40 L70 56 L82 32 L96 50 L108 36 L120 58 L120 70 L0 70 Z" />
      <g>
        <path class="mf" d="M22 70 C20 58 22 46 24 36 C26 28 30 24 32 24 C34 26 36 32 36 40 C38 50 38 60 36 70 Z" />
        <path class="mf2" d="M50 70 C47 54 49 38 52 26 C54 16 58 12 60 12 C62 16 66 20 66 34 C68 46 68 60 66 70 Z" />
        <path class="mf" d="M80 70 C80 60 82 50 84 42 C86 34 88 30 90 30 C92 32 94 38 94 46 C96 54 96 62 94 70 Z" />
        <path class="ln2" d="M28 40 C30 48 28 58 30 66 M56 24 C58 38 56 52 58 66 M86 44 C88 50 86 58 88 64" opacity=".5" />
        <g class="sway">
          <path class="tfill" d="M58 13 L52 21 H64 Z M60 7 L53 16 H67 Z" />
          <path class="ln2" d="M60 13 V5" />
        </g>
        <g class="sway sway2"><path class="tfill" d="M31 25 L26 31 H36 Z" /></g>
        <g class="sway sway3"><path class="tfill" d="M90 31 L86 36 H94 Z" /></g>
      </g>
      <g class="drift2"><path class="sf" d="M0 58 C10 52 22 54 30 58 C40 52 54 54 62 60 C74 54 88 56 98 60 C108 54 118 56 124 62 L124 68 C110 62 98 64 86 70 C72 64 58 64 46 70 C32 64 18 64 4 70 Z" /></g>
      <g class="drift3"><path class="sf2" d="M10 74 C22 68 36 70 46 74 C58 68 72 70 84 76 C96 70 108 72 118 76 L118 82 L6 82 Z" /></g>
      <g class="goldg">
        <circle class="fly" cx="44" cy="22" r="1" />
        <circle class="fly2" cx="74" cy="18" r=".9" />
        <circle class="fly3" cx="102" cy="26" r=".8" />
      </g>
    </template>

    <template v-else-if="symbol === 'inn'">
      <circle class="halo" cx="24" cy="20" r="15" />
      <circle class="glow" cx="24" cy="20" r="7" />
      <g class="drift"><path class="sf" d="M70 18 C70 13 77 11 82 15 C87 9 97 11 98 18 C105 18 108 24 101 26 H74 C66 26 64 20 70 18 Z" /></g>
      <path class="sf2" d="M0 64 L16 46 L30 58 L46 48 L62 60 L78 50 L94 60 L110 48 L120 58 L120 70 L0 70 Z" />
      <g>
        <path class="mf2" d="M40 70 V48 M50 70 V48 M64 70 V48 M74 70 V48 M84 70 V48" />
        <path class="ln2" d="M40 58 L84 64 M40 64 L84 58" opacity=".5" />
        <path class="mf" d="M36 48 H88 V52 H36 Z" />
        <path class="mf" d="M42 48 V36 H82 V48 Z" />
        <path class="mf" d="M48 36 V26 H76 V36 Z" />
        <path class="tfill" d="M32 36 C44 33 54 31 62 24 C70 31 80 33 92 36 C78 39 46 39 32 36 Z" />
        <path class="tfill" d="M42 26 C50 24 58 22 62 16 C66 22 74 24 82 26 C72 28 52 28 42 26 Z" />
        <path class="ln2" d="M62 16 V9" />
        <g class="goldg">
          <circle class="flick" cx="62" cy="5.5" r="2" />
          <rect class="flick" x="46" y="39" width="3" height="5" rx=".8" />
          <rect class="flick2" x="53" y="39" width="3" height="5" rx=".8" />
          <rect class="flick3" x="66" y="39" width="3" height="5" rx=".8" />
          <rect class="flick" x="73" y="39" width="3" height="5" rx=".8" />
          <rect class="flick2" x="52" y="29" width="3" height="4" rx=".8" />
          <rect class="flick3" x="64" y="29" width="3" height="4" rx=".8" />
        </g>
        <path class="glowline" d="M36 48 V58 M36 58 H40" />
      </g>
      <g class="sway">
        <path class="ln2" d="M14 72 C16 64 14 58 12 52 M18 72 C20 66 22 62 26 58 M24 72 C24 66 22 62 20 58" />
        <path class="tfill" d="M12 52 C10 48 12 45 15 44 C14 48 14 50 12 52 Z M26 58 C26 54 29 52 32 52 C30 55 28 56 26 58 Z" />
      </g>
      <g class="sway sway2">
        <path class="ln2" d="M98 72 C98 66 100 62 102 56 M104 72 C106 66 108 62 112 60" />
        <path class="tfill" d="M102 56 C102 52 105 50 108 50 C106 53 104 54 102 56 Z" />
      </g>
      <path class="gr" d="M0 72 H120" />
      <g>
        <path class="wave" d="M2 76 C12 73 22 79 32 76 S52 73 62 76 S82 79 92 76 S112 73 122 76" />
        <path class="wave wave2" d="M0 81 C10 78 20 83 30 81 S50 78 60 81 S80 83 90 81 S110 78 120 81" />
      </g>
      <g class="goldg">
        <rect class="flick2" x="44" y="74" width="3" height="1.2" rx=".6" opacity=".65" />
        <rect class="flick" x="56" y="76" width="12" height="1.2" rx=".6" opacity=".65" />
        <rect class="flick3" x="72" y="74" width="3" height="1.2" rx=".6" opacity=".65" />
      </g>
      <g class="drift2"><path class="sf" d="M84 64 C90 60 98 62 104 66 L104 70 H82 Z" /></g>
    </template>

    <template v-else-if="symbol === 'chasm'">
      <path class="sf2" d="M0 34 H120 V74 H0 Z" />
      <g>
        <path class="mf" d="M0 74 V30 C8 28 16 34 20 42 C24 50 22 60 28 66 C34 72 44 70 52 74 Z" />
        <path class="mf" d="M120 74 V28 C112 26 104 34 100 42 C96 50 98 60 92 66 C86 72 76 70 68 74 Z" />
        <path class="ln2" d="M4 40 C10 40 14 46 18 52 M4 50 C10 50 14 56 18 62 M116 38 C110 40 106 46 102 52 M116 48 C110 50 106 56 102 62" opacity=".55" />
        <path class="mf2" d="M22 74 C26 62 34 54 44 54 C50 54 54 60 56 68 L58 74 Z" />
        <path class="mf2" d="M98 74 C94 60 86 52 76 52 C70 52 66 58 64 66 L62 74 Z" />
        <path class="filldark" d="M46 74 C48 62 54 58 60 58 C66 58 72 62 74 74 Z" />
      </g>
      <circle class="halo" cx="60" cy="68" r="18" />
      <g class="pulse">
        <path class="glow" d="M54 72 L60 52 L66 72 Z" />
        <path class="hot" d="M58 72 L56 60 L60 64 Z M62 72 L64 60 L60 64 Z" />
      </g>
      <g>
        <path class="ln2" d="M76 44 V26 M92 44 V26 M74 30 H94 M84 24 V44" />
        <path class="mf2" d="M78 44 H90 V54 H78 Z" />
        <circle class="glow flick" cx="84" cy="28" r="2" />
      </g>
      <g>
        <path class="wave" d="M6 58 C18 52 30 58 40 62" />
        <path class="wave wave2" d="M80 62 C92 58 102 52 114 56" />
        <path class="wave wave3" d="M14 70 C24 66 34 70 42 72" />
      </g>
      <g class="goldg">
        <circle class="fly" cx="30" cy="46" r="1" />
        <circle class="fly2" cx="90" cy="40" r="1" />
        <circle class="fly3" cx="46" cy="36" r=".8" />
        <circle class="fly4" cx="72" cy="48" r=".8" />
      </g>
    </template>

    <template v-else-if="symbol === 'ruins'">
      <circle class="halo" cx="92" cy="24" r="16" />
      <circle class="glow" cx="92" cy="24" r="8" />
      <g class="drift"><path class="sf" d="M8 24 C8 18 16 16 21 20 C26 14 36 16 37 23 C44 23 46 29 39 31 H12 C4 31 2 25 8 24 Z" /></g>
      <path class="sf2" d="M0 64 L18 46 L34 58 L50 44 L68 58 L84 50 L104 60 L120 50 L120 72 L0 72 Z" />
      <g>
        <path class="mf" d="M20 70 V44 H30 V70 Z" />
        <path class="mf2" d="M17 44 L25 36 L33 44 Z" />
        <path class="mf" d="M42 70 V32 H52 V70 Z" />
        <path class="mf2" d="M39 32 L47 22 L55 32 Z" />
        <path class="mf" d="M50 44 C62 34 74 36 82 46 L82 54 C74 44 62 42 50 52 Z" opacity=".9" />
        <path class="mf2" d="M84 70 L96 62 L100 66 L88 72 Z" />
        <path class="mf2" d="M66 70 V56 H74 V70 Z" />
        <path class="mf2" d="M63 56 L70 48 L77 56 Z" />
        <path class="ln2" d="M25 50 L28 54 L25 60 M47 40 L44 44 L47 48 M47 56 L50 60" opacity=".6" />
        <path class="ln2" d="M21 50 C24 56 22 62 26 68 M52 44 C56 50 52 58 56 66" opacity=".7" />
      </g>
      <g class="sway">
        <path class="ln2" d="M8 72 L10 64 M13 73 L14 67 M102 72 L100 64 M108 73 L106 66 M34 73 L36 67" />
      </g>
      <path class="gr" d="M0 72 H120" />
      <g class="ln2">
        <path class="fly" d="M66 20 C68 18 70 18 72 20 C74 18 76 18 78 20" />
        <path class="fly2" d="M58 14 C60 12 62 12 64 14 C66 12 68 12 70 14" />
        <path class="fly3" d="M78 10 C80 8 82 8 84 10 C86 8 88 8 90 10" />
      </g>
      <path class="dash" d="M4 38 C16 34 28 38 40 35" />
      <path class="dash" style="animation-delay: -3s" d="M74 58 C86 54 98 58 110 55" />
    </template>

    <!-- ══════════ 稻妻 ══════════ -->
    <template v-else-if="symbol === 'castle'">
      <path class="sf2" d="M0 60 L14 44 L28 56 L44 46 L60 58 L78 46 L94 58 L110 48 L120 58 L120 70 L0 70 Z" />
      <g class="drift"><path class="sf" d="M10 20 C10 14 18 12 23 16 C28 10 38 12 39 19 C46 19 48 25 41 27 H14 C6 27 4 21 10 20 Z" /></g>
      <g class="drift2"><path class="sf" d="M78 14 C78 10 84 9 88 12 C92 8 99 10 99 15 C104 15 106 20 100 21 H82 C76 21 74 16 78 14 Z" /></g>
      <path class="bolt glowline" d="M96 26 L90 36 L96 36 L88 48" />
      <g>
        <path class="mf" d="M26 70 C32 60 42 56 60 56 C78 56 88 60 94 70 Z" />
        <path class="mf" d="M38 56 V46 H82 V56 Z" />
        <path class="mf" d="M46 46 V36 H74 V46 Z" />
        <path class="mf" d="M52 36 V27 H68 V36 Z" />
        <path class="tfill" d="M30 46 C42 44 52 42 60 38 C68 42 78 44 90 46 C78 49 42 49 30 46 Z" />
        <path class="tfill" d="M40 36 C48 35 55 33 60 29 C65 33 72 35 80 36 C70 39 50 39 40 36 Z" />
        <path class="tfill" d="M46 27 C52 26 57 24 60 20 C63 24 68 26 74 27 C66 29 54 29 46 27 Z" />
        <g class="goldg">
          <path class="flick" d="M54 20 C56 17 58 17 60 20 C62 17 64 17 66 20 L64 21 H56 Z" />
          <path d="M60 20 V16" />
        </g>
        <g class="goldg">
          <rect class="flick" x="44" y="48" width="3.5" height="5" rx=".8" />
          <rect class="flick2" x="52" y="48" width="3.5" height="5" rx=".8" />
          <rect class="flick3" x="64" y="48" width="3.5" height="5" rx=".8" />
          <rect class="flick" x="72" y="48" width="3.5" height="5" rx=".8" />
          <rect class="flick2" x="50" y="38" width="3" height="4" rx=".7" />
          <rect class="flick3" x="57" y="38" width="3" height="4" rx=".7" />
          <rect class="flick" x="67" y="38" width="3" height="4" rx=".7" />
          <rect class="flick2" x="58" y="29" width="3.5" height="4" rx=".7" />
        </g>
        <path class="filldark" d="M54 70 V62 C54 58 66 58 66 62 V70 Z" />
        <path class="glowline" d="M54 70 V62 C54 58 66 58 66 62 V70" />
      </g>
      <g class="sway">
        <path class="mf2" d="M14 70 V58 H18 V70 Z" />
        <path class="tfill" d="M16 58 C6 58 2 48 8 42 C8 34 20 32 22 38 C30 36 34 46 28 52 C30 58 22 60 16 58 Z" />
      </g>
      <g class="goldg">
        <circle class="fly" cx="14" cy="46" r="1.1" />
        <circle class="fly2" cx="26" cy="42" r="1" />
        <circle class="fly3" cx="22" cy="54" r=".9" />
        <circle class="fly4" cx="36" cy="30" r=".9" />
      </g>
      <g>
        <path class="wave" d="M2 76 C14 72 24 78 36 76 S58 72 70 76 S92 78 104 76 S116 74 122 76" />
        <path class="wave wave2" d="M0 81 C10 78 20 82 30 81 S50 78 60 81 S80 83 90 81 S110 79 120 81" />
      </g>
    </template>

    <template v-else-if="symbol === 'shrine'">
      <path class="sf2" d="M0 56 L16 40 L32 52 L50 36 L70 50 L90 38 L108 52 L120 44 L120 68 L0 68 Z" />
      <g>
        <path class="mf" d="M46 40 V28 H74 V40 Z" />
        <path class="tfill" d="M36 28 C48 26 56 24 60 18 C64 24 72 26 84 28 C72 31 48 31 36 28 Z" />
        <path class="tfill" d="M44 20 C52 19 57 17 60 13 C63 17 68 19 76 20 C68 22 52 22 44 20 Z" />
        <path class="ln2" d="M60 13 V7" />
        <path class="glowline" d="M34 29 C42 29 46 32 50 34 M86 29 C78 29 74 32 70 34" />
        <g class="tfill">
          <path d="M54 38 V44 H66 V38 H64 V42 H56 V38 Z M52 37 H68 V39 H52 Z" />
          <path d="M48 42 V52 H72 V42 H69 V49 H51 V42 Z M45 41 H75 V43.5 H45 Z" />
          <path d="M42 48 V60 H78 V48 H74 V57 H46 V48 Z M38 46.5 H82 V49.5 H38 Z" />
        </g>
        <g class="goldg">
          <rect class="flick" x="51" y="30" width="3" height="4" rx=".8" />
          <rect class="flick2" x="66" y="30" width="3" height="4" rx=".8" />
        </g>
      </g>
      <g class="sway">
        <path class="mf" d="M12 72 C14 62 12 54 10 46 H16 C16 54 18 62 20 72 Z" />
        <path class="mf2" d="M15 54 C10 50 6 48 4 44 M15 52 C20 48 24 46 28 44" />
        <path class="tfill" d="M14 48 C2 48 -2 36 6 30 C4 20 18 16 24 24 C34 20 40 32 32 40 C34 48 24 52 14 48 Z" />
        <path class="tfill" d="M28 46 C20 46 18 38 24 34 C24 28 34 28 36 34 C44 34 44 44 36 46 Z" opacity=".85" />
      </g>
      <path class="gr" d="M44 70 H84 M48 64 H80" opacity=".35" />
      <g class="goldg">
        <path class="petal" d="M40 40 C42 41 42 43 41 44 C39 43 39 41 40 40 Z" />
        <path class="petal petal2" d="M70 46 C72 47 72 49 71 50 C69 49 69 47 70 46 Z" />
        <path class="petal petal3" d="M52 34 C54 35 54 37 53 38 C51 37 51 35 52 34 Z" />
        <path class="petal petal2" d="M26 44 C28 45 28 47 27 48 C25 47 25 45 26 44 Z" />
        <path class="petal" d="M84 40 C86 41 86 43 85 44 C83 43 83 41 84 40 Z" />
      </g>
      <g>
        <path class="mf2" d="M96 72 V62 H104 V72 Z" />
        <path class="mf2" d="M98 62 V58 H102 V62 Z" />
        <path class="tfill" d="M94 58 L100 53 L106 58 Z" />
        <rect class="glow flick2" x="98.5" y="60" width="3" height="3" rx=".6" />
        <path class="mf2" d="M24 72 V64 H30 V72 Z" />
        <path class="tfill" d="M22 64 L27 59 L32 64 Z" />
      </g>
      <path class="gr" d="M0 72 H120" />
      <g class="drift3"><path class="sf" d="M0 76 C14 72 28 76 40 78 C56 74 72 76 84 80 C98 76 110 76 120 80 L120 86 L0 86 Z" /></g>
    </template>

    <template v-else-if="symbol === 'port'">
      <circle class="halo" cx="22" cy="18" r="13" />
      <circle class="glow" cx="22" cy="18" r="6" />
      <g class="drift"><path class="sf" d="M68 16 C68 11 75 9 80 13 C85 7 95 9 96 16 C103 16 105 22 99 23 H72 C64 23 62 17 68 16 Z" /></g>
      <path class="sf2" d="M0 52 L18 36 L34 48 L52 34 L70 48 L88 38 L106 50 L120 40 L120 64 L0 64 Z" />
      <path class="mf" d="M6 64 H70 V68 H6 Z" />
      <path class="mf2" d="M10 68 V74 M22 68 V74 M36 68 V74 M50 68 V74 M64 68 V74" />
      <g>
        <path class="mf" d="M26 64 V34 H32 V64 Z" />
        <path class="ln2" d="M29 36 L74 26 M29 36 L12 50 M29 36 L36 52" />
        <circle class="glow flick" cx="29" cy="35" r="2" />
        <path class="ln2" d="M70 27 V42" />
        <path class="mf2" d="M64 42 H76 V48 H64 Z" />
      </g>
      <g>
        <path class="mf" d="M34 64 V48 H66 V64 Z" />
        <path class="tfill" d="M30 48 L50 36 L70 48 Z" />
        <path class="glowline" d="M46 64 V56 H54 V64" />
        <g class="goldg">
          <rect class="flick" x="38" y="52" width="3.5" height="4" rx=".8" />
          <rect class="flick2" x="58" y="52" width="3.5" height="4" rx=".8" />
        </g>
      </g>
      <g class="bob">
        <path class="mf" d="M74 66 H114 L108 74 H80 Z" />
        <path class="mf2" d="M88 66 V48 H104 V66 Z" />
        <path class="tfill" d="M86 48 L96 40 L106 48 Z" />
        <path class="ln2" d="M76 66 V54 M84 64 V56" />
        <g class="goldg">
          <circle class="flick" cx="92" cy="54" r="1.4" />
          <circle class="flick2" cx="99" cy="54" r="1.4" />
          <circle class="flick3" cx="79" cy="58" r="1.8" />
        </g>
      </g>
      <g>
        <path class="wave" d="M0 70 C12 67 24 73 36 70 S60 67 72 70 S96 73 108 70 S120 68 126 70" />
        <path class="wave wave2" d="M-2 77 C10 74 22 80 34 77 S58 74 70 77 S94 80 106 77 S118 75 124 77" />
        <path class="wave wave3" d="M0 82 C12 79 24 84 36 82 S60 79 72 82 S96 84 108 82" />
      </g>
      <g class="ln2">
        <path class="fly" d="M84 30 C86 28 88 28 90 30 C92 28 94 28 96 30" />
        <path class="fly2" d="M104 24 C106 22 108 22 110 24 C112 22 114 22 116 24" />
      </g>
    </template>

    <template v-else-if="symbol === 'gorge'">
      <g class="drift"><path class="sf" d="M8 18 C8 12 16 10 21 14 C26 8 36 10 37 17 C44 17 46 23 39 25 H12 C4 25 2 19 8 18 Z" /></g>
      <path class="mf" d="M0 74 V18 L16 22 L22 34 L18 46 L28 56 L34 74 Z" />
      <path class="mf" d="M120 74 V14 L104 20 L96 34 L100 48 L90 58 L84 74 Z" />
      <path class="mf2" d="M16 22 L22 34 L18 46 L26 54 L22 64 L16 56 L12 44 L16 34 Z" opacity=".7" />
      <path class="mf2" d="M104 20 L96 34 L100 48 L92 58 L98 64 L106 54 L106 42 L102 32 Z" opacity=".7" />
      <path class="ln2" d="M6 30 L14 40 L8 52 M6 58 L16 64 M114 28 L106 40 L112 52 M114 58 L104 66" opacity=".6" />
      <circle class="halo" cx="60" cy="42" r="24" />
      <g class="bolt">
        <path class="glow" d="M60 8 L52 26 L60 28 L50 46 L62 46 L52 66 L70 42 L60 42 L68 24 L60 24 Z" />
      </g>
      <g>
        <path class="wave" d="M36 52 C42 48 48 52 52 56" />
        <path class="wave wave2" d="M84 52 C78 48 72 52 68 56" />
        <path class="wave wave3" d="M40 64 C46 60 52 64 56 68" />
        <path class="wave wave2" d="M80 64 C74 60 68 64 64 68" />
      </g>
      <g>
        <path class="wave" d="M42 74 C48 71 54 77 60 74 S72 71 78 74" />
        <path class="wave wave2" d="M46 80 C51 77 56 82 60 80 S70 77 74 80" />
      </g>
      <g class="bob">
        <path class="mf" d="M56 60 L62 56 L66 62 L60 66 Z" />
      </g>
      <g class="goldg">
        <circle class="fly" cx="40" cy="30" r=".9" />
        <circle class="fly2" cx="80" cy="26" r=".9" />
        <circle class="fly3" cx="70" cy="70" r=".8" />
      </g>
    </template>

    <template v-else-if="symbol === 'coral'">
      <circle class="halo" cx="92" cy="16" r="13" />
      <g class="drift"><path class="sf" d="M8 20 C8 15 15 13 20 17 C25 11 35 13 36 20 C43 20 45 26 38 27 H12 C4 27 2 21 8 20 Z" /></g>
      <g>
        <path class="mf" d="M26 68 C34 58 46 54 60 54 C74 54 86 58 94 68 Z" />
        <path class="mf" d="M44 56 V44 H76 V56 Z" />
        <path class="tfill" d="M38 44 C44 38 52 34 60 30 C68 34 76 38 82 44 C72 47 48 47 38 44 Z" />
        <path class="ln2" d="M46 44 C50 39 56 37 60 36 M74 44 C70 39 64 37 60 36 M52 46 C55 41 58 39 60 38 M68 46 C65 41 62 40 60 39" opacity=".75" />
        <path class="ln2" d="M60 30 V22" />
        <circle class="glow pulse" cx="60" cy="21" r="2.4" />
        <path class="glowline" d="M54 56 V50 C54 47 66 47 66 50 V56" />
        <g class="goldg">
          <rect class="flick" x="46" y="48" width="3" height="4" rx=".7" />
          <rect class="flick2" x="71" y="48" width="3" height="4" rx=".7" />
        </g>
      </g>
      <g class="sway">
        <path class="tfill" d="M22 68 C20 58 16 52 10 48 C14 48 18 50 20 54 C20 48 22 42 26 38 C26 44 26 50 26 56 C30 52 34 50 38 50 C34 54 30 58 28 64 C28 66 28 68 28 70 Z" />
      </g>
      <g class="sway sway2">
        <path class="tfill" d="M98 68 C100 60 104 54 110 50 C106 50 102 52 100 56 C100 50 98 44 94 40 C94 46 94 52 94 58 C90 54 86 52 82 52 C86 56 90 60 92 66 Z" />
      </g>
      <path class="gr" d="M0 68 H120" />
      <g>
        <path class="wave" d="M0 72 C10 69 20 75 30 72 S50 69 60 72 S80 75 90 72 S110 69 122 72" />
        <path class="wave wave2" d="M0 78 C10 75 20 81 30 78 S50 75 60 78 S80 81 90 78 S110 75 120 78" />
        <path class="wave wave3" d="M0 84 C12 81 22 86 34 84 S54 81 66 84 S88 86 100 84" />
      </g>
      <g class="goldg">
        <circle class="bob" cx="34" cy="52" r="1.4" />
        <circle class="bob2" cx="80" cy="46" r="1.2" />
        <circle class="fly" cx="48" cy="42" r=".9" />
        <circle class="fly2" cx="70" cy="38" r=".9" />
        <circle class="fly3" cx="22" cy="38" r=".8" />
        <circle class="fly4" cx="102" cy="42" r=".8" />
      </g>
      <g class="ln2">
        <path class="fly" d="M36 22 C38 20 40 20 42 22 C44 20 46 20 48 22" />
      </g>
    </template>

    <template v-else-if="symbol === 'storm'">
      <g class="drift">
        <path class="sf" d="M6 26 C6 16 18 12 26 18 C34 8 52 10 56 22 C68 14 86 18 88 28 C102 22 116 30 112 40 H10 C-2 40 -4 30 6 26 Z" />
      </g>
      <g class="drift2">
        <path class="sf" d="M50 36 C54 28 66 26 72 32 C82 26 96 30 98 38 C108 36 116 42 112 48 H52 C42 48 42 40 50 36 Z" />
      </g>
      <path class="bolt glowline" d="M68 42 L60 54 L68 54 L58 68" />
      <path class="bolt glowline" style="animation-delay: -1.8s" d="M86 46 L80 54 L86 54 L80 62" />
      <path class="mf" d="M18 72 C26 60 40 56 56 58 C72 56 88 60 98 72 Z" />
      <path class="mf2" d="M48 58 V44 M66 58 V44 M42 44 H72 V47 H42 Z M44 42 H70 V44 H44 Z" />
      <path class="tfill" d="M40 42 C48 40 54 39 57 36 C60 39 66 40 74 42 C64 43 50 43 40 42 Z" />
      <path class="ln2" d="M30 62 V50" />
      <path class="flag tfill" d="M30 50 L40 52 L30 55 Z" />
      <g class="ln2" opacity=".7">
        <path class="dash" d="M12 46 L6 62" />
        <path class="dash" style="animation-delay: -1.5s" d="M24 48 L18 64" />
        <path class="dash" style="animation-delay: -3s" d="M88 44 L82 60" />
        <path class="dash" style="animation-delay: -4.2s" d="M102 48 L96 64" />
        <path class="dash" style="animation-delay: -2.4s" d="M76 58 L70 72" />
      </g>
      <g>
        <path class="wave" d="M0 72 C10 69 20 75 30 72 S50 69 60 72 S80 75 90 72 S110 69 122 72" />
        <path class="wave wave2" d="M0 78 C10 75 20 81 30 78 S50 75 60 78 S80 81 90 78 S110 75 120 78" />
        <path class="wave wave3" d="M0 84 C12 81 22 86 34 84 S54 81 66 84 S88 86 100 84" />
      </g>
      <g class="goldg">
        <circle class="flick" cx="60" cy="14" r=".9" />
        <circle class="flick2" cx="34" cy="30" r=".8" />
      </g>
    </template>

    <!-- ══════════ 须弥 ══════════ -->
    <template v-else-if="symbol === 'treecity'">
      <circle class="halo" cx="94" cy="16" r="14" />
      <g class="drift"><path class="sf" d="M6 20 C6 15 13 13 18 17 C23 11 33 13 34 20 C41 20 43 26 36 27 H10 C2 27 0 21 6 20 Z" /></g>
      <path class="mf" d="M44 74 C48 62 50 50 50 38 H70 C70 50 72 62 76 74 Z" />
      <path class="mf2" d="M44 74 C38 72 32 70 26 72 C32 68 40 68 46 70 Z M76 74 C82 72 88 70 94 72 C88 68 80 68 74 70 Z" />
      <path class="ln2" d="M54 40 C53 50 53 60 50 72 M64 40 C65 50 65 60 68 72 M58 46 C58 54 58 62 57 70" opacity=".55" />
      <g class="sway">
        <path class="tfill" d="M60 38 C36 40 22 26 30 14 C34 2 54 0 60 8 C68 0 88 4 88 16 C98 24 88 38 60 38 Z" />
        <path class="ln2" d="M40 24 C46 18 52 16 58 16 M66 14 C74 14 80 20 82 26 M46 32 C54 34 64 32 72 30" opacity=".65" />
        <path class="tfill" d="M22 30 C16 28 14 22 20 18 C18 12 26 10 30 16 C36 12 42 18 38 24 C42 30 34 36 28 32 Z" opacity=".8" />
        <path class="tfill" d="M82 34 C76 32 74 26 80 22 C78 16 86 14 90 20 C96 16 102 22 98 28 C102 34 94 40 88 36 Z" opacity=".8" />
      </g>
      <g>
        <path class="mf" d="M36 44 V32 H46 V44 Z" />
        <path class="tfill" d="M33 32 L41 24 L49 32 Z" />
        <path class="mf" d="M72 40 V28 H82 V40 Z" />
        <path class="tfill" d="M69 28 L77 20 L85 28 Z" />
        <path class="mf2" d="M54 36 V24 H66 V36 Z" />
        <path class="tfill" d="M50 24 C56 22 58 18 60 14 C62 18 64 22 70 24 C64 26 56 26 50 24 Z" />
        <path class="ln2" d="M60 14 V7" />
        <circle class="glow flick" cx="60" cy="6" r="1.6" />
        <g class="goldg">
          <rect class="flick" x="39" y="34" width="3" height="5" rx=".8" />
          <rect class="flick2" x="43" y="36" width="2.5" height="4" rx=".6" />
          <rect class="flick3" x="75" y="30" width="3" height="5" rx=".8" />
          <rect class="flick" x="80" y="32" width="2.5" height="4" rx=".6" />
          <rect class="flick2" x="57" y="27" width="3" height="5" rx=".8" />
          <rect class="flick3" x="63" y="27" width="3" height="5" rx=".8" />
        </g>
        <path class="ln2" d="M46 38 C50 42 52 42 54 38 M66 38 C68 42 70 42 72 36" />
      </g>
      <path class="gr" d="M0 74 H120" />
      <g class="sway">
        <path class="ln2" d="M10 74 L12 64 M16 75 L17 67 M100 74 L98 65 M108 75 L106 67 M28 75 L30 68" />
        <path class="tfill" d="M84 74 C86 68 90 66 94 68 C92 70 90 72 90 74 Z" />
      </g>
      <path class="wave" d="M0 79 C12 76 24 82 36 79 S60 76 72 79 S96 82 120 78" />
      <g class="goldg">
        <path class="petal" d="M38 46 C40 45 42 47 41 49 C39 49 37 48 38 46 Z" />
        <path class="petal petal2" d="M78 44 C80 43 82 45 81 47 C79 47 77 46 78 44 Z" />
        <path class="petal petal3" d="M50 28 C52 27 54 29 53 31 C51 31 49 30 50 28 Z" />
      </g>
    </template>

    <template v-else-if="symbol === 'hut'">
      <path class="sf2" d="M0 58 L16 44 L32 54 L50 40 L70 54 L90 42 L108 54 L120 46 L120 70 L0 70 Z" />
      <g class="sway">
        <path class="mf" d="M56 74 C58 62 60 52 58 42 H68 C66 52 68 62 70 74 Z" />
        <path class="tfill" d="M60 46 C30 46 16 30 26 16 C34 4 56 2 64 10 C74 2 96 8 94 22 C106 32 92 46 60 46 Z" />
        <path class="tfill" d="M24 36 C14 36 10 26 18 20 C18 12 30 10 34 18 C42 16 46 26 38 32 Z" opacity=".85" />
        <path class="tfill" d="M88 34 C80 34 78 26 84 22 C84 16 94 14 98 20 C106 18 110 28 102 32 Z" opacity=".85" />
      </g>
      <g>
        <path class="mf" d="M52 50 V38 H68 V50 Z" />
        <path class="tfill" d="M46 38 L60 28 L74 38 Z" />
        <path class="mf" d="M22 48 V36 H38 V48 Z" />
        <path class="tfill" d="M18 36 L30 26 L42 36 Z" />
        <path class="ln2" d="M30 48 V54 M38 44 L52 44" />
        <path class="mf" d="M82 44 V32 H98 V44 Z" />
        <path class="tfill" d="M78 32 L90 22 L102 32 Z" />
        <path class="ln2" d="M90 44 V52 M68 40 L82 40" />
        <path class="ln2" d="M38 44 C44 48 48 48 52 44 M68 40 C74 44 78 44 82 40" />
        <path class="ln2" d="M46 74 L52 52 M49 74 L55 52 M47 66 H54 M48 60 H53 M49 55 H53" opacity=".75" />
        <g class="goldg">
          <rect class="flick" x="27" y="39" width="3" height="4" rx=".7" />
          <rect class="flick2" x="56" y="40" width="3" height="4" rx=".7" />
          <rect class="flick3" x="61" y="40" width="3" height="4" rx=".7" />
          <rect class="flick" x="87" y="35" width="3" height="4" rx=".7" />
          <rect class="flick2" x="92" y="35" width="3" height="4" rx=".7" />
          <circle class="flick3" cx="60" cy="25" r="1.5" />
        </g>
      </g>
      <g class="sway">
        <path class="tfill" d="M12 74 C12 68 18 68 18 74 Z M8 69 C10 64 20 64 22 69 Z" />
        <path class="tfill" d="M102 74 C102 70 106 70 106 74 Z M99 71 C101 67 107 67 109 71 Z" />
        <path class="ln2" d="M8 76 L10 70 M22 76 L24 70 M98 76 L100 72 M110 76 L112 70" />
      </g>
      <path class="gr" d="M0 74 H120" />
      <g class="drift3"><path class="sf" d="M0 78 C14 74 28 78 40 80 C54 76 68 78 82 82 C96 78 108 78 120 82 L120 86 L0 86 Z" /></g>
      <g class="goldg">
        <circle class="fly" cx="20" cy="40" r="1" />
        <circle class="fly2" cx="76" cy="32" r=".9" />
        <circle class="fly3" cx="44" cy="30" r=".9" />
      </g>
    </template>

    <template v-else-if="symbol === 'dream'">
      <g class="goldg">
        <circle class="flick" cx="12" cy="12" r=".9" />
        <circle class="flick2" cx="28" cy="24" r=".7" />
        <circle class="flick3" cx="100" cy="12" r=".9" />
        <circle class="flick" cx="108" cy="30" r=".7" />
        <circle class="flick2" cx="86" cy="26" r=".7" />
      </g>
      <g class="sway">
        <path class="mf" d="M56 74 C58 64 58 54 56 46 C52 42 50 36 52 32 C54 38 56 40 58 42 C58 36 60 30 60 24 C62 30 62 36 62 42 C64 40 68 38 70 32 C72 36 70 42 66 46 C64 54 64 64 66 74 Z" />
        <path class="tfill" d="M60 20 C44 24 34 38 40 50 C48 46 56 44 60 40 C66 44 74 46 82 50 C88 38 78 24 60 20 Z" />
        <path class="tfill" d="M60 28 C52 32 48 40 50 46 C54 44 58 42 60 40 C62 42 66 44 70 46 C72 40 68 32 60 28 Z" opacity=".8" />
        <path class="ln2" d="M44 30 C48 36 54 40 60 42 M76 30 C72 36 66 40 60 42" opacity=".7" />
      </g>
      <circle class="halo" cx="60" cy="36" r="16" />
      <circle class="glow flick" cx="60" cy="36" r="3.2" />
      <g class="ln2">
        <path class="dash" d="M18 70 C24 60 30 60 30 66 C30 70 26 70 26 66" />
        <path class="dash" style="animation-delay: -2.5s" d="M100 70 C94 60 88 60 88 66 C88 70 92 70 92 66" />
        <path d="M40 72 C42 64 38 58 42 52" />
        <path d="M80 72 C78 64 82 58 78 52" />
      </g>
      <g class="bob">
        <path class="tfill" d="M24 56 C20 56 18 50 22 48 C24 44 30 46 30 50 C34 52 32 56 28 56 Z" />
        <circle class="glow flick2" cx="26" cy="52" r="1.4" />
      </g>
      <g class="bob2">
        <path class="tfill" d="M94 50 C90 50 88 44 92 42 C94 38 100 40 100 44 C104 46 102 50 98 50 Z" />
        <circle class="glow flick3" cx="96" cy="46" r="1.4" />
      </g>
      <g fill="none">
        <circle class="bob" cx="38" cy="28" r="4.5" stroke="currentColor" stroke-width="1" opacity=".55" />
        <circle class="bob2" cx="82" cy="22" r="3.4" stroke="currentColor" stroke-width="1" opacity=".55" />
        <circle class="bob" cx="16" cy="36" r="2.6" stroke="currentColor" stroke-width="1" opacity=".45" />
        <circle class="bob2" cx="104" cy="34" r="2.2" stroke="currentColor" stroke-width="1" opacity=".45" />
      </g>
      <path class="tfill" d="M0 74 C16 68 32 72 46 74 C60 70 74 72 88 75 C100 70 112 72 120 75 L120 84 L0 84 Z" opacity=".7" />
      <g class="goldg">
        <circle class="fly" cx="34" cy="40" r="1" />
        <circle class="fly2" cx="86" cy="38" r="1" />
        <circle class="fly3" cx="70" cy="20" r=".8" />
        <circle class="fly4" cx="48" cy="18" r=".8" />
      </g>
    </template>

    <template v-else-if="symbol === 'pyramid'">
      <circle class="halo" cx="24" cy="20" r="15" />
      <circle class="glow" cx="24" cy="20" r="8" />
      <path class="sf2" d="M0 66 C14 54 30 56 44 64 C58 54 76 56 90 64 C102 56 114 58 120 62 L120 74 L0 74 Z" />
      <g>
        <path class="mf" d="M20 70 V62 H100 V70 Z" />
        <path class="mf" d="M28 62 V54 H92 V62 Z" />
        <path class="mf" d="M36 54 V46 H84 V54 Z" />
        <path class="mf" d="M44 46 V38 H76 V46 Z" />
        <path class="mf" d="M52 38 V30 H68 V38 Z" />
        <path class="ln2" d="M20 62 H100 M28 54 H92 M36 46 H84 M44 38 H76 M52 30 H68" opacity=".6" />
        <path class="filldark" d="M54 70 V58 C54 52 66 52 66 58 V70 Z" />
        <path class="glowline" d="M54 70 V58 C54 52 66 52 66 58 V70" />
        <g class="goldg">
          <rect class="flick" x="58" y="58" width="4" height="6" rx="1" opacity=".8" />
          <rect class="flick2" x="34" y="55" width="3" height="4" rx=".7" />
          <rect class="flick3" x="83" y="55" width="3" height="4" rx=".7" />
        </g>
        <circle class="glow pulse" cx="60" cy="23" r="4.2" />
        <path class="glowline" d="M60 18 V11 M54 14 L48 10 M66 14 L72 10" />
      </g>
      <path class="mf2" d="M12 70 V48 L16 42 L20 48 V70 Z" />
      <path class="mf2" d="M104 70 V52 L108 46 L112 52 V70 Z" />
      <g>
        <path class="wave" d="M0 72 C14 69 28 75 42 72 S70 69 84 72 S108 75 122 72" />
        <path class="wave wave2" d="M0 78 C12 75 24 81 36 78 S60 75 72 78 S96 81 108 78" />
      </g>
      <g class="goldg">
        <circle class="fly" cx="30" cy="44" r="1" />
        <circle class="fly2" cx="92" cy="40" r=".9" />
        <circle class="fly3" cx="46" cy="34" r=".8" />
        <circle class="fly4" cx="76" cy="30" r=".8" />
      </g>
    </template>

    <template v-else-if="symbol === 'sail'">
      <circle class="halo" cx="92" cy="18" r="14" />
      <circle class="glow" cx="92" cy="18" r="7" />
      <g class="drift"><path class="sf" d="M8 20 C8 15 15 13 20 17 C25 11 35 13 36 20 C43 20 45 26 38 27 H12 C4 27 2 21 8 20 Z" /></g>
      <path class="sf2" d="M0 60 C12 46 28 44 40 54 C50 42 68 44 78 54 C90 46 106 48 120 58 L120 70 L0 70 Z" />
      <g>
        <path class="mf" d="M66 64 H104 V68 H66 Z" />
        <path class="mf" d="M72 64 V50 H96 V64 Z" />
        <path class="tfill" d="M68 50 L84 40 L100 50 Z" />
        <path class="glowline" d="M80 64 V57 C80 54 88 54 88 57 V64" />
        <g class="goldg">
          <rect class="flick" x="75" y="54" width="3" height="4" rx=".7" />
          <rect class="flick2" x="90" y="54" width="3" height="4" rx=".7" />
        </g>
        <path class="mf2" d="M72 68 V76 M80 68 V76 M90 68 V76 M100 68 V76" />
      </g>
      <g class="bob">
        <path class="mf" d="M10 64 H64 L56 72 H18 Z" />
        <path class="ln2" d="M34 64 V22 M24 64 V30 M46 64 V30" />
        <path class="tfill" d="M36 26 C54 34 58 50 54 60 H36 Z" />
        <path class="tfill" d="M31 34 C20 40 16 50 18 58 H31 Z" opacity=".9" />
        <path class="tfill" d="M50 36 C58 42 62 50 60 58 H50 Z" opacity=".75" />
        <path class="glowline" d="M34 22 V14" />
        <path class="flag tfill" d="M34 14 L44 16 L34 19 Z" />
        <g class="goldg">
          <circle class="flick" cx="26" cy="44" r="1.4" />
          <circle class="flick2" cx="44" cy="52" r="1.4" />
        </g>
      </g>
      <path class="gr" d="M0 68 H120" />
      <g>
        <path class="wave" d="M0 72 C10 69 20 75 30 72 S50 69 60 72 S80 75 90 72 S110 69 122 72" />
        <path class="wave wave2" d="M0 78 C10 75 20 81 30 78 S50 75 60 78 S80 81 90 78 S110 75 120 78" />
        <path class="wave wave3" d="M0 84 C12 81 22 86 34 84 S54 81 66 84 S88 86 100 84" />
      </g>
      <g class="ln2">
        <path class="fly" d="M66 26 C68 24 70 24 72 26 C74 24 76 24 78 26" />
        <path class="fly2" d="M86 32 C88 30 90 30 92 32 C94 30 96 30 98 32" />
      </g>
      <g class="sway">
        <path class="ln2" d="M108 70 C110 60 110 52 108 46" />
        <path class="tfill" d="M108 46 C100 42 94 44 90 48 C96 46 102 48 106 50 C100 52 96 56 94 60 C100 56 106 54 108 54 C112 54 116 58 118 62 C118 56 114 50 110 48 C114 46 118 46 122 48 C118 42 112 42 108 46 Z" />
      </g>
    </template>

    <template v-else-if="symbol === 'dunes'">
      <circle class="halo" cx="24" cy="20" r="15" />
      <circle class="glow" cx="24" cy="20" r="8" />
      <path class="sf2" d="M0 58 C18 44 42 44 60 56 C76 46 100 46 120 58 L120 72 L0 72 Z" />
      <path class="mf" d="M12 70 L18 46 H96 L104 70 Z" />
      <path class="mf" d="M26 46 V36 H66 V46 Z" />
      <path class="mf2" d="M60 46 V40 H84 V46 Z" />
      <path class="ln2" d="M18 52 H98 M14 62 H102" opacity=".55" />
      <path class="filldark" d="M44 70 V60 C44 55 58 55 58 60 V70 Z" />
      <path class="glowline" d="M44 70 V60 C44 55 58 55 58 60 V70" />
      <g class="goldg">
        <rect class="flick" x="31" y="39" width="3.5" height="4.5" rx=".8" />
        <rect class="flick2" x="38" y="39" width="3.5" height="4.5" rx=".8" />
        <rect class="flick3" x="52" y="39" width="3.5" height="4.5" rx=".8" />
        <rect class="flick" x="60" y="42" width="3" height="4" rx=".7" />
        <rect class="flick2" x="47" y="60" width="4" height="6" rx=".8" opacity=".8" />
      </g>
      <g class="sway">
        <path class="ln2" d="M18 46 C18 38 20 32 22 26" />
        <path class="tfill" d="M22 26 C14 24 8 26 4 30 C10 28 16 29 20 30 C14 34 12 38 12 42 C16 38 20 34 23 33 C26 36 30 40 34 42 C32 36 28 32 24 30 C28 28 32 28 36 30 C32 24 26 23 22 26 Z" />
      </g>
      <g class="sway sway2">
        <path class="ln2" d="M94 46 C94 40 92 34 90 30" />
        <path class="tfill" d="M90 30 C84 28 78 30 76 34 C80 32 86 33 89 34 C84 38 82 42 82 46 C86 42 88 38 91 37 C94 40 98 42 102 44 C100 38 96 34 92 34 C96 32 100 32 104 34 C100 28 94 28 90 30 Z" />
      </g>
      <g>
        <path class="wave" d="M0 74 C14 71 28 77 42 74 S70 71 84 74 S108 77 122 74" />
        <path class="wave wave2" d="M0 80 C12 77 24 83 36 80 S60 77 72 80" />
      </g>
      <g class="ln2">
        <path class="fly" d="M66 24 C68 22 70 22 72 24 C74 22 76 22 78 24" />
        <path class="fly2" d="M84 18 C86 16 88 16 90 18 C92 16 94 16 96 18" />
      </g>
      <g class="goldg">
        <circle class="fly3" cx="36" cy="30" r=".9" />
        <circle class="fly4" cx="76" cy="40" r=".8" />
      </g>
    </template>

    <!-- ══════════ 枫丹 ══════════ -->
    <template v-else-if="symbol === 'palace'">
      <g class="drift"><path class="sf" d="M8 18 C8 12 16 10 21 14 C26 8 36 10 37 17 C44 17 46 23 39 25 H12 C4 25 2 19 8 18 Z" /></g>
      <g>
        <path class="sf2" d="M0 48 H120 V62 H0 Z" />
        <path class="tfill" d="M0 42 H120 V48 H0 Z" />
        <path class="filldark" d="M4 62 V54 A5 5 0 0 1 14 54 V62 Z" />
        <path class="filldark" d="M20 62 V54 A5 5 0 0 1 30 54 V62 Z" />
        <path class="filldark" d="M90 62 V54 A5 5 0 0 1 100 54 V62 Z" />
        <path class="filldark" d="M106 62 V54 A5 5 0 0 1 116 54 V62 Z" />
      </g>
      <g>
        <path class="mf" d="M22 70 V46 H36 V70 Z" />
        <path class="mf" d="M84 70 V46 H98 V70 Z" />
        <path class="mf" d="M36 70 V38 H84 V70 Z" />
        <path class="tfill" d="M34 38 H86 V42 H34 Z" />
        <path class="mf" d="M46 38 V32 C50 24 70 24 74 32 V38 Z" />
        <path class="tfill" d="M44 32 C50 24 70 24 76 32 C68 34 52 34 44 32 Z" />
        <path class="ln2" d="M60 24 V16" />
        <circle class="glow pulse" cx="60" cy="15" r="2.2" />
        <path class="mf2" d="M24 46 V36 H34 V46 Z M86 46 V36 H96 V46 Z" />
        <path class="tfill" d="M21 36 L29 27 L37 36 Z M83 36 L91 27 L99 36 Z" />
        <path class="ln2" d="M44 42 V68 M52 42 V68 M68 42 V68 M76 42 V68 M31 50 V68 M89 50 V68" opacity=".6" />
        <path class="filldark" d="M54 70 V60 C54 54 66 54 66 60 V70 Z" />
        <path class="glowline" d="M54 70 V60 C54 54 66 54 66 60 V70" />
        <g class="goldg">
          <rect class="flick" x="40" y="46" width="2.6" height="5" rx=".6" />
          <rect class="flick2" x="48" y="46" width="2.6" height="5" rx=".6" />
          <rect class="flick3" x="69" y="46" width="2.6" height="5" rx=".6" />
          <rect class="flick" x="77" y="46" width="2.6" height="5" rx=".6" />
          <rect class="flick2" x="27" y="39" width="2.4" height="4" rx=".6" />
          <rect class="flick3" x="90" y="39" width="2.4" height="4" rx=".6" />
          <circle class="flick" cx="60" cy="32" r="2" />
        </g>
        <path class="mf2" d="M42 70 H78 V73 H42 Z" />
        <path class="glowline" d="M22 46 V32 M98 46 V32" />
        <path class="flag tfill" d="M22 32 L30 34 L22 37 Z" />
        <path class="flag tfill" d="M98 32 L106 34 L98 37 Z" />
      </g>
      <g>
        <path class="wave" d="M0 76 C12 73 24 79 36 76 S60 73 72 76 S96 79 108 76 S118 74 124 76" />
        <path class="wave wave2" d="M0 81 C12 78 24 84 36 81 S60 78 72 81" />
      </g>
      <g class="goldg">
        <circle class="fly" cx="14" cy="32" r=".9" />
        <circle class="fly2" cx="108" cy="24" r=".9" />
        <circle class="fly3" cx="44" cy="16" r=".8" />
      </g>
    </template>

    <template v-else-if="symbol === 'opera'">
      <g class="drift"><path class="sf" d="M6 18 C6 12 14 10 19 14 C24 8 34 10 35 17 C42 17 44 23 37 25 H10 C2 25 0 19 6 18 Z" /></g>
      <g>
        <path class="sweep beam" d="M60 22 L20 70 H44 Z" />
        <path class="sweep beam" style="animation-delay: -3s" d="M60 22 L76 70 H100 Z" />
      </g>
      <g>
        <path class="mf" d="M14 70 V52 C20 46 30 46 36 52 V70 Z" />
        <path class="mf" d="M84 70 V52 C90 46 100 46 106 52 V70 Z" />
        <path class="mf" d="M34 70 V40 H86 V70 Z" />
        <path class="mf" d="M40 40 C42 22 78 22 80 40 Z" />
        <path class="tfill" d="M42 38 C46 26 74 26 78 38 C68 41 52 41 42 38 Z" />
        <path class="ln2" d="M60 25 C52 29 48 34 46 40 M60 25 C68 29 72 34 74 40 M60 25 V40" opacity=".7" />
        <path class="ln2" d="M60 25 V16" />
        <circle class="glow pulse" cx="60" cy="15" r="2.2" />
        <path class="mf2" d="M18 52 V42 H30 V52 Z M90 52 V42 H102 V52 Z" />
        <path class="tfill" d="M15 42 L24 32 L33 42 Z M87 42 L96 32 L105 42 Z" />
        <path class="ln2" d="M42 44 V68 M50 44 V68 M70 44 V68 M78 44 V68" opacity=".6" />
        <path class="filldark" d="M54 70 V62 C54 57 66 57 66 62 V70 Z" />
        <path class="glowline" d="M54 70 V62 C54 57 66 57 66 62 V70" />
        <g class="goldg">
          <rect class="flick" x="37" y="46" width="2.6" height="5" rx=".6" />
          <rect class="flick2" x="46" y="46" width="2.6" height="5" rx=".6" />
          <rect class="flick3" x="72" y="46" width="2.6" height="5" rx=".6" />
          <rect class="flick" x="81" y="46" width="2.6" height="5" rx=".6" />
          <circle class="flick" cx="24" cy="48" r="1.8" />
          <circle class="flick2" cx="96" cy="48" r="1.8" />
        </g>
        <path class="mf2" d="M26 70 H94 V73 H26 Z" />
      </g>
      <g>
        <path class="wave" d="M0 76 C12 73 24 79 36 76 S60 73 72 76 S96 79 108 76 S118 74 124 76" />
        <path class="wave wave2" d="M0 81 C12 78 24 84 36 81 S60 78 72 81" />
      </g>
      <g class="goldg">
        <circle class="fly" cx="10" cy="32" r=".9" />
        <circle class="fly2" cx="110" cy="30" r=".9" />
        <circle class="fly3" cx="38" cy="18" r=".8" />
        <circle class="fly4" cx="86" cy="18" r=".8" />
      </g>
    </template>

    <template v-else-if="symbol === 'fountain'">
      <g class="goldg">
        <circle class="flick" cx="12" cy="14" r=".9" />
        <circle class="flick2" cx="106" cy="12" r=".9" />
        <circle class="flick3" cx="34" cy="24" r=".7" />
        <circle class="flick" cx="88" cy="22" r=".7" />
      </g>
      <g>
        <path class="sf2" d="M0 54 H120 V70 H0 Z" />
        <path class="tfill" d="M0 46 H120 V54 H0 Z" />
        <path class="tfill" d="M0 46 V38 H120 V46 Z" opacity=".7" />
        <g class="goldg">
          <circle class="flick" cx="16" cy="42" r="1.6" />
          <circle class="flick2" cx="104" cy="42" r="1.6" />
        </g>
      </g>
      <g>
        <path class="mf" d="M22 70 H98 L92 74 H28 Z" />
        <path class="mf" d="M34 70 V60 H86 V70 Z" />
        <path class="tfill" d="M28 60 H92 L86 66 H34 Z" />
        <path class="mf" d="M48 60 V50 H72 V60 Z" />
        <path class="tfill" d="M42 50 H78 L73 55 H47 Z" />
        <path class="mf2" d="M55 50 V40 H65 V50 Z" />
        <path class="tfill" d="M50 40 H70 L66 44 H54 Z" />
        <path class="ln2" d="M60 40 V32" />
        <circle class="glow pulse" cx="60" cy="31" r="2.4" />
        <g>
          <path class="glowline" d="M60 32 C56 24 52 18 48 14 M60 32 C64 24 68 18 72 14" />
          <path class="wave" d="M30 58 C38 52 46 56 54 60" />
          <path class="wave wave2" d="M90 58 C82 52 74 56 66 60" />
          <path class="wave wave3" d="M44 48 C50 44 54 48 58 52" />
          <path class="wave" d="M76 48 C70 44 66 48 62 52" />
          <path class="wave wave2" d="M26 68 C36 64 46 68 54 70" />
          <path class="wave wave3" d="M94 68 C84 64 74 68 66 70" />
        </g>
        <g class="goldg">
          <circle class="fly" cx="42" cy="24" r="1.2" />
          <circle class="fly2" cx="52" cy="14" r="1" />
          <circle class="fly3" cx="68" cy="16" r="1" />
          <circle class="fly4" cx="78" cy="26" r="1.2" />
          <circle class="fly" cx="34" cy="36" r=".9" />
          <circle class="fly2" cx="86" cy="36" r=".9" />
        </g>
      </g>
      <g>
        <path class="wave" d="M0 76 C12 73 24 79 36 76 S60 73 72 76 S96 79 108 76 S118 74 124 76" />
        <path class="wave wave2" d="M0 81 C12 78 24 84 36 81 S60 78 72 81" />
      </g>
      <g class="goldg">
        <rect class="flick2" x="54" y="77" width="12" height="1.2" rx=".6" opacity=".65" />
      </g>
    </template>

    <template v-else-if="symbol === 'fortress'">
      <g>
        <path class="sweep beam" d="M28 0 L10 60 H26 Z" />
        <path class="sweep beam" style="animation-delay: -2.6s" d="M62 0 L46 60 H62 Z" />
        <path class="sweep beam" style="animation-delay: -5s" d="M96 0 L82 60 H98 Z" />
      </g>
      <path class="sf2" d="M0 66 C18 60 36 62 54 66 C72 62 92 62 120 66 L120 80 L0 80 Z" />
      <g>
        <path class="mf" d="M20 72 V54 C20 34 44 24 60 24 C76 24 100 34 100 54 V72 Z" />
        <path class="tfill" d="M20 56 C22 38 44 28 60 28 C76 28 98 38 100 56 C80 50 40 50 20 56 Z" opacity=".7" />
        <path class="ln2" d="M24 54 C28 40 44 32 60 32 M96 54 C92 40 76 32 60 32 M60 24 V72 M34 34 L40 70 M86 34 L80 70" opacity=".55" />
        <path class="ln2" d="M22 58 C42 52 78 52 98 58" opacity=".7" />
        <path class="filldark" d="M48 72 V60 C48 54 72 54 72 60 V72 Z" />
        <path class="glowline" d="M48 72 V60 C48 54 72 54 72 60 V72" />
        <g class="goldg">
          <circle class="flick" cx="34" cy="54" r="3.4" />
          <circle class="flick2" cx="86" cy="54" r="3.4" />
          <circle class="flick3" cx="44" cy="42" r="2.8" />
          <circle class="flick" cx="76" cy="42" r="2.8" />
          <circle class="flick2" cx="60" cy="38" r="3" />
          <rect class="flick" x="54" y="62" width="3" height="4" rx=".6" />
          <rect class="flick2" x="63" y="62" width="3" height="4" rx=".6" />
        </g>
        <g class="spin">
          <circle class="mf2" cx="60" cy="20" r="5" />
          <path class="ln2" d="M60 13 V10 M60 30 V27 M53 20 H50 M70 20 H67 M55 15 L53 13 M65 15 L67 13 M55 25 L53 27 M65 25 L67 27" />
          <circle class="glow" cx="60" cy="20" r="1.8" />
        </g>
        <path class="mf2" d="M16 72 V56 H24 V72 Z M96 72 V56 H104 V72 Z" />
      </g>
      <g class="sway">
        <path class="ln2" d="M10 78 C8 70 12 66 8 60 M14 78 C16 72 12 68 16 64" />
        <path class="ln2" d="M108 78 C110 70 106 66 110 60 M112 78 C114 72 110 68 114 64" />
      </g>
      <g fill="none" stroke="currentColor" stroke-width="1">
        <circle class="bob" cx="22" cy="34" r="2.6" opacity=".6" />
        <circle class="bob2" cx="96" cy="28" r="2" opacity=".6" />
        <circle class="bob" cx="40" cy="18" r="1.6" opacity=".5" />
        <circle class="bob2" cx="78" cy="16" r="2.2" opacity=".5" />
        <circle class="bob" cx="108" cy="40" r="1.4" opacity=".45" />
      </g>
      <path class="gr" d="M0 76 H120" />
      <g class="goldg">
        <circle class="fly" cx="30" cy="66" r=".9" />
        <circle class="fly2" cx="90" cy="66" r=".9" />
      </g>
    </template>

    <template v-else-if="symbol === 'gear'">
      <g class="drift"><path class="sf" d="M8 18 C8 12 16 10 21 14 C26 8 36 10 37 17 C44 17 46 23 39 25 H12 C4 25 2 19 8 18 Z" /></g>
      <g>
        <path class="mf" d="M66 72 V36 L76 28 L86 36 V72 Z" />
        <path class="tfill" d="M64 36 L76 22 L88 36 C82 38 70 38 64 36 Z" />
        <path class="ln2" d="M70 42 V68 M80 42 V68" opacity=".55" />
        <circle class="glow pulse" cx="76" cy="48" r="4.4" />
        <circle class="glow" cx="76" cy="48" r="1.8" />
        <path class="rise" d="M94 34 C90 28 98 24 94 16 C92 12 96 10 94 6" />
        <path class="rise rise2" d="M100 34 C96 28 104 24 100 16" />
        <path class="mf2" d="M52 66 H68 V70 H52 Z M88 60 H100 V70 H88 Z" />
        <path class="ln2" d="M60 66 V60 M94 60 V52" />
      </g>
      <g class="spin" style="animation-duration: 18s">
        <circle class="mf" cx="38" cy="46" r="17" />
        <circle class="filldark2" cx="38" cy="46" r="10" />
        <path class="ln2" d="M38 27 V23 M38 65 V69 M19 46 H15 M57 46 H61 M24.5 32.5 L21.6 29.6 M51.5 59.5 L54.4 62.4 M51.5 32.5 L54.4 29.6 M24.5 59.5 L21.6 62.4" />
        <path class="ln2" d="M33 46 H43 M38 41 V51" opacity=".45" />
        <circle class="gold pulse" cx="38" cy="46" r="4" />
      </g>
      <g class="spin-r" style="animation-duration: 10s">
        <circle class="mf2" cx="18" cy="62" r="8" />
        <circle class="filldark2" cx="18" cy="62" r="4.4" />
        <path class="ln2" d="M18 52 V49 M18 72 V75 M8 62 H5 M28 62 H31 M11 55 L9 53 M25 69 L27 71 M25 55 L27 53 M11 69 L9 71" />
      </g>
      <g>
        <path class="wave" d="M0 76 C12 73 24 79 36 76 S60 73 72 76 S96 79 108 76 S118 74 124 76" />
        <path class="wave wave2" d="M0 81 C12 78 24 84 36 81 S60 78 72 81" />
      </g>
      <g class="goldg">
        <circle class="fly" cx="12" cy="34" r=".9" />
        <circle class="fly2" cx="60" cy="18" r=".9" />
        <circle class="fly3" cx="104" cy="26" r=".8" />
      </g>
    </template>

    <template v-else-if="symbol === 'lift'">
      <g class="drift"><path class="sf" d="M6 18 C6 12 14 10 19 14 C24 8 34 10 35 17 C42 17 44 23 37 25 H10 C2 25 0 19 6 18 Z" /></g>
      <g>
        <path class="sf2" d="M0 58 C14 44 30 44 44 58 L44 66 H0 Z" />
        <path class="tfill" d="M0 56 C14 42 30 42 44 56 L44 59 C30 46 14 46 0 59 Z" />
      </g>
      <g>
        <path class="mf" d="M56 72 V26 H76 V72 Z" />
        <path class="tfill" d="M52 26 L66 14 L80 26 Z" />
        <path class="ln2" d="M60 72 V28 M72 72 V28 M56 36 H76 M56 50 H76 M56 62 H76" opacity=".7" />
        <path class="ln2" d="M66 14 V6" />
        <circle class="glow pulse" cx="66" cy="5" r="1.8" />
        <g class="lift">
          <path class="mf2" d="M42 50 H56 V58 H42 Z" />
          <path class="tfill" d="M40 50 L49 44 L58 50 Z" />
          <path class="ln2" d="M42 54 H56" />
          <rect class="glow flick" x="45" y="52" width="3.4" height="3.4" rx=".6" />
          <path class="ln2" d="M66 20 L49 46" opacity=".6" />
        </g>
        <g class="lift-b">
          <path class="mf2" d="M78 40 H84 V48 H78 Z" />
          <path class="ln2" d="M66 20 L82 40" opacity=".6" />
        </g>
        <g class="goldg">
          <rect class="flick" x="62" y="30" width="2.6" height="4" rx=".6" />
          <rect class="flick2" x="68" y="30" width="2.6" height="4" rx=".6" />
          <rect class="flick3" x="62" y="44" width="2.6" height="4" rx=".6" />
          <rect class="flick" x="68" y="44" width="2.6" height="4" rx=".6" />
        </g>
      </g>
      <path class="mf" d="M18 68 H102 V72 H18 Z" />
      <path class="mf2" d="M24 72 V78 M40 72 V78 M60 72 V78 M82 72 V78 M98 72 V78" />
      <path class="glowline" d="M24 68 V58 M34 68 V60 M92 68 V58" />
      <g>
        <path class="wave" d="M0 80 C12 77 24 82 36 80 S60 77 72 80 S96 82 108 80" />
        <path class="wave wave2" d="M0 85 C12 82 24 86 36 85 S60 82 72 85" />
      </g>
      <g class="ln2">
        <path class="fly" d="M26 34 C28 32 30 32 32 34 C34 32 36 32 38 34" />
        <path class="fly2" d="M96 28 C98 26 100 26 102 28 C104 26 106 26 108 28" />
      </g>
      <path class="dash" d="M18 40 C30 34 42 36 54 40" />
    </template>

    <!-- ══════════ 纳塔 ══════════ -->
    <template v-else-if="symbol === 'arena'">
      <g class="drift"><path class="sf" d="M6 18 C6 12 14 10 19 14 C24 8 34 10 35 17 C42 17 44 23 37 25 H10 C2 25 0 19 6 18 Z" /></g>
      <path class="sf2" d="M0 56 L18 36 L30 48 L44 34 L58 50 L74 36 L88 48 L104 38 L120 54 L120 70 L0 70 Z" />
      <path class="tfill" d="M50 30 L58 22 L66 30 Z" opacity=".6" />
      <g>
        <path class="mf" d="M14 72 V52 C14 40 36 34 60 34 C84 34 106 40 106 52 V72 Z" />
        <path class="tfill" d="M20 56 C28 46 44 42 60 42 C76 42 92 46 100 56 C84 50 36 50 20 56 Z" opacity=".75" />
        <path class="ln2" d="M22 58 V66 M30 52 V68 M40 48 V68 M50 46 V68 M70 46 V68 M80 48 V68 M90 52 V68 M98 58 V66" opacity=".6" />
        <path class="mf" d="M48 72 V64 H72 V72 Z" />
        <path class="tfill" d="M44 64 H76 L72 58 H48 Z" />
        <circle class="halo" cx="60" cy="44" r="22" />
        <g class="flame">
          <path class="glow" d="M60 58 C50 54 50 42 56 34 C56 40 60 42 60 34 C66 28 68 22 64 16 C74 24 74 40 68 48 C72 44 74 40 74 36 C78 46 72 56 60 58 Z" />
        </g>
        <g class="flame flame2">
          <path class="hot" d="M60 56 C54 52 54 44 58 38 C58 42 62 44 62 38 C66 34 66 30 64 26 C70 32 70 42 66 48 C68 46 70 42 70 40 C72 46 68 54 60 56 Z" />
        </g>
        <path class="glowline" d="M26 72 V40 M94 72 V40" />
        <path class="flag tfill" d="M26 40 L38 43 L26 47 Z" />
        <path class="flag tfill" d="M94 40 L82 43 L94 47 Z" />
        <g class="goldg">
          <circle class="flick" cx="36" cy="58" r="1.3" />
          <circle class="flick2" cx="84" cy="58" r="1.3" />
        </g>
      </g>
      <path class="gr" d="M0 72 H120" />
      <g class="goldg">
        <circle class="fly" cx="40" cy="30" r="1" />
        <circle class="fly2" cx="80" cy="26" r="1" />
        <circle class="fly3" cx="60" cy="10" r=".9" />
        <circle class="fly4" cx="28" cy="20" r=".8" />
        <circle class="fly" cx="94" cy="18" r=".8" />
      </g>
    </template>

    <template v-else-if="symbol === 'cliff'">
      <path class="sf2" d="M0 62 L16 40 L30 54 L46 36 L62 52 L78 38 L96 54 L110 42 L120 56 L120 72 L0 72 Z" />
      <path class="mf" d="M0 74 V30 L14 26 L22 40 L18 56 L26 74 Z" />
      <path class="mf" d="M120 74 V24 L104 28 L96 42 L102 58 L92 74 Z" />
      <path class="ln2" d="M6 34 L14 44 L8 56 M114 32 L104 44 L112 56" opacity=".55" />
      <g class="sway">
        <path class="mf" d="M52 74 C54 62 54 52 52 42 H64 C62 52 62 62 64 74 Z" />
        <path class="tfill" d="M58 44 C34 44 24 28 34 18 C42 8 58 8 64 14 C74 8 88 16 86 26 C94 36 80 44 58 44 Z" />
      </g>
      <g>
        <path class="mf2" d="M26 46 V36 H42 V46 Z" />
        <path class="tfill" d="M22 36 L34 26 L46 36 Z" />
        <path class="mf2" d="M78 42 V32 H92 V42 Z" />
        <path class="tfill" d="M74 32 L85 22 L96 32 Z" />
        <path class="ln2" d="M30 46 V54 M86 42 V52 M42 40 L52 38 M64 38 L78 38" />
        <path class="ln2" d="M30 30 L88 20 M30 32 L88 22" opacity=".7" />
        <g class="zip">
          <path class="gold" d="M56 25 C60 23 64 25 66 28 C62 30 58 29 56 25 Z" />
          <path class="ln2" d="M60 27 V32" />
        </g>
        <g class="goldg">
          <rect class="flick" x="31" y="39" width="3" height="4" rx=".7" />
          <rect class="flick2" x="83" y="35" width="3" height="4" rx=".7" />
          <circle class="flick3" cx="54" cy="30" r="1.4" />
        </g>
      </g>
      <path class="ln2" d="M46 52 C52 58 64 58 74 50" />
      <path class="dash" d="M12 24 C24 20 34 22 44 26" />
      <g class="drift3"><path class="sf" d="M0 76 C14 70 28 74 40 78 C54 72 72 74 84 80 C96 74 110 74 120 78 L120 86 L0 86 Z" /></g>
    </template>

    <template v-else-if="symbol === 'spring'">
      <circle class="halo" cx="94" cy="18" r="15" />
      <circle class="glow" cx="94" cy="18" r="8" />
      <g class="drift"><path class="sf" d="M8 20 C8 15 15 13 20 17 C25 11 35 13 36 20 C43 20 45 26 38 27 H12 C4 27 2 21 8 20 Z" /></g>
      <path class="sf2" d="M0 48 C22 42 44 44 66 48 C86 44 104 44 120 48 L120 56 L0 56 Z" />
      <path class="gr" d="M0 56 H120" opacity=".35" />
      <g>
        <path class="mf" d="M10 70 C14 62 30 58 48 58 C66 58 82 62 86 70 Z" />
        <path class="tfill" d="M16 64 C24 58 38 56 50 56 C62 56 74 58 80 64 C64 61 32 61 16 64 Z" />
        <path class="mf" d="M24 74 C30 68 44 66 60 66 C76 66 88 68 94 74 Z" />
        <path class="tfill" d="M30 70 C38 66 48 65 60 65 C72 65 80 66 88 70 C74 68 44 68 30 70 Z" />
        <path class="mf2" d="M96 70 V54 H114 V70 Z" />
        <path class="tfill" d="M92 54 L105 44 L118 54 Z" />
        <path class="ln2" d="M100 70 V62 H108 V70" />
        <rect class="glow flick2" x="101" y="57" width="3" height="3.6" rx=".6" />
      </g>
      <g class="sway">
        <path class="ln2" d="M18 70 C18 60 16 52 14 46" />
        <path class="tfill" d="M14 46 C6 44 2 48 0 52 C4 50 9 50 12 52 C8 56 6 60 6 64 C10 60 13 56 16 55 C18 58 22 62 26 64 C24 58 21 54 17 52 C21 50 25 50 28 52 C24 46 18 44 14 46 Z" />
      </g>
      <g>
        <path class="rise" d="M34 54 C30 46 38 42 34 34 C32 30 36 28 34 24" />
        <path class="rise rise2" d="M56 52 C52 44 60 40 56 32 C54 28 58 26 56 22" />
        <path class="rise rise3" d="M74 56 C70 48 78 44 74 36" />
      </g>
      <g>
        <path class="wave" d="M0 60 C12 57 24 63 36 60 S60 57 72 60 S96 63 108 60 S118 58 124 60" />
      </g>
      <g class="goldg">
        <circle class="fly" cx="40" cy="22" r="1" />
        <circle class="fly2" cx="72" cy="16" r=".9" />
        <circle class="fly3" cx="22" cy="14" r=".8" />
      </g>
    </template>

    <template v-else-if="symbol === 'crystal'">
      <path class="sf2" d="M0 40 L16 30 L30 42 L46 34 L60 44 L76 34 L92 42 L106 30 L120 40 L120 74 L0 74 Z" />
      <path class="mf" d="M0 74 V22 L16 26 L22 44 L16 60 L24 74 Z" />
      <path class="mf" d="M120 74 V20 L104 24 L98 42 L104 58 L96 74 Z" />
      <path class="ln2" d="M6 28 L14 40 L8 58 M114 26 L106 40 L112 58" opacity=".55" />
      <path class="glowline" d="M8 36 L14 46 L10 56 M110 34 L104 46 L110 58 M20 64 L26 68" />
      <circle class="halo" cx="62" cy="52" r="26" />
      <g class="pulse">
        <path class="crystal1" d="M52 74 L44 46 L54 28 L62 42 L58 74 Z" />
        <path class="crystal2" d="M58 74 L60 34 L70 16 L78 38 L72 74 Z" />
        <path class="crystal1" d="M72 74 L78 46 L90 36 L92 56 L84 74 Z" />
        <path class="crystal2" d="M38 74 L30 54 L38 44 L46 58 L46 74 Z" />
      </g>
      <path class="ln" d="M60 34 L66 26 L70 36 M54 40 L58 34 M80 48 L88 42" opacity=".8" />
      <g fill="none" stroke="currentColor">
        <circle class="ring r1" cx="62" cy="52" r="18" stroke-width="1.1" />
        <circle class="ring r2" cx="62" cy="52" r="18" stroke-width="1.1" />
        <circle class="ring r3" cx="62" cy="52" r="18" stroke-width="1.1" />
      </g>
      <g class="bob">
        <ellipse class="tfill" cx="24" cy="58" rx="9" ry="3.4" />
        <path class="mf" d="M15 58 C15 68 20 72 24 72 C28 72 33 68 33 58 C28 61 20 61 15 58 Z" />
        <path class="glowline" d="M17 62 C21 64 27 64 31 62" />
      </g>
      <g class="goldg">
        <circle class="fly" cx="38" cy="32" r="1.1" />
        <circle class="fly2" cx="90" cy="24" r="1.1" />
        <circle class="fly3" cx="18" cy="32" r=".9" />
        <circle class="fly4" cx="98" cy="64" r=".9" />
      </g>
      <path class="gr" d="M0 74 H120" />
      <path class="wave" d="M0 78 C14 75 28 80 42 78 S70 75 84 78 S108 80 122 78" />
    </template>

    <template v-else-if="symbol === 'smoke'">
      <g class="goldg">
        <circle class="flick" cx="10" cy="12" r=".9" />
        <circle class="flick2" cx="28" cy="20" r=".7" />
        <circle class="flick3" cx="108" cy="14" r=".9" />
        <circle class="flick" cx="90" cy="10" r=".7" />
      </g>
      <path class="sf2" d="M0 60 L18 40 L34 54 L52 34 L70 52 L88 38 L106 54 L120 44 L120 72 L0 72 Z" />
      <g>
        <path class="mf" d="M14 72 L24 50 L34 72 Z" />
        <path class="ln2" d="M24 50 V42" />
        <path class="flag tfill" d="M24 42 L32 44 L24 47 Z" />
        <path class="mf" d="M78 72 V52 H104 V72 Z" />
        <path class="tfill" d="M74 52 L91 38 L108 52 Z" />
        <path class="glowline" d="M86 72 V62 C86 58 96 58 96 62 V72" />
        <path class="ln2" d="M78 52 V58 M84 54 V60 M98 54 V60 M104 52 V58" />
        <g class="goldg">
          <rect class="flick" x="81" y="56" width="2.4" height="4" rx=".5" />
          <rect class="flick2" x="101" y="56" width="2.4" height="4" rx=".5" />
          <rect class="flick3" x="88" y="64" width="3" height="4" rx=".6" />
        </g>
      </g>
      <g>
        <path class="mf" d="M44 74 V64 H76 V74 Z" />
        <path class="tfill" d="M40 64 H80 L74 58 H46 Z" />
        <circle class="halo" cx="60" cy="50" r="22" />
        <g class="flame">
          <path class="glow" d="M60 58 C52 54 52 44 57 36 C57 41 61 42 61 35 C66 30 67 24 64 19 C73 27 73 42 67 49 C71 45 73 42 73 38 C77 47 71 56 60 58 Z" />
        </g>
        <g class="flame flame2">
          <path class="hot" d="M60 56 C55 52 55 45 59 39 C59 43 63 45 63 39 C67 35 67 31 65 27 C71 33 71 43 67 48 C69 46 71 43 71 41 C73 47 69 54 60 56 Z" />
        </g>
        <path class="rise" d="M56 54 C48 46 58 40 50 30 C46 24 54 18 48 10 C44 4 50 2 48 -2" />
        <path class="rise rise2" d="M62 54 C70 46 60 40 68 30 C72 24 64 18 70 10" />
        <path class="rise rise3" d="M59 52 C55 44 63 38 59 28 C57 22 61 18 59 12" />
      </g>
      <path class="gr" d="M0 72 H120" />
      <g class="sway">
        <path class="ln2" d="M8 72 L10 64 M12 73 L13 67 M108 72 L106 64 M112 73 L110 67 M36 73 L38 67" />
      </g>
      <g class="goldg">
        <circle class="fly" cx="30" cy="34" r=".9" />
        <circle class="fly2" cx="88" cy="28" r=".9" />
        <circle class="fly3" cx="20" cy="46" r=".8" />
      </g>
    </template>

    <template v-else-if="symbol === 'wing'">
      <circle class="halo" cx="94" cy="20" r="15" />
      <circle class="glow" cx="94" cy="20" r="8" />
      <g class="drift"><path class="sf" d="M8 22 C8 17 15 15 20 19 C25 13 35 15 36 22 C43 22 45 28 38 29 H12 C4 29 2 23 8 22 Z" /></g>
      <path class="sf2" d="M0 62 L14 44 L26 54 L38 46 L48 60 L70 58 L82 48 L96 56 L110 46 L120 58 L120 72 L0 72 Z" />
      <g>
        <path class="mf" d="M0 74 V36 L14 30 L28 38 L32 52 L26 74 Z" />
        <path class="mf2" d="M8 44 L20 36 L26 44 L18 50 Z" />
        <path class="tfill" d="M4 36 L14 24 L24 36 Z" />
        <path class="glowline" d="M10 46 L18 42" />
        <path class="ln2" d="M30 44 C42 52 54 52 64 42" />
      </g>
      <g class="sway">
        <path class="tfill" d="M34 60 C48 40 72 28 106 24 C96 34 86 40 76 44 C88 44 98 42 108 38 C94 50 80 56 66 58 C74 58 82 58 88 56 C76 66 56 68 34 60 Z" />
        <path class="ln2" d="M40 56 C58 44 78 34 100 28 M46 60 C62 52 78 46 96 42 M50 64 C62 58 74 54 84 52" opacity=".65" />
        <path class="glowline" d="M34 60 C46 48 62 38 82 30" />
      </g>
      <g class="goldg">
        <path class="petal" d="M46 34 C50 32 52 36 50 39 C46 40 44 37 46 34 Z" />
        <path class="petal petal2" d="M72 26 C76 25 78 28 76 31 C72 32 70 29 72 26 Z" />
        <path class="petal petal3" d="M86 58 C90 56 92 60 90 63 C86 64 84 61 86 58 Z" />
        <path class="petal" d="M32 26 C36 25 38 28 36 31 C32 32 30 29 32 26 Z" />
      </g>
      <g class="bob">
        <path class="tfill" d="M74 52 C70 44 78 36 86 38 C94 38 96 48 90 52 Z" />
        <path class="ln2" d="M80 52 V58 H88 V52" />
        <path class="glow flick2" d="M84 54 V57" />
      </g>
      <path class="gr" d="M0 74 H120" />
      <g class="sway">
        <path class="ln2" d="M36 74 L38 66 M42 75 L43 68 M100 74 L98 66 M106 75 L104 68" />
      </g>
      <g class="ln2">
        <path class="fly" d="M54 22 C56 20 58 20 60 22 C62 20 64 20 66 22" />
        <path class="fly2" d="M16 20 C18 18 20 18 22 20 C24 18 26 18 28 20" />
      </g>
    </template>

    <!-- ══════════ 至冬 ══════════ -->
    <template v-else-if="symbol === 'icepalace'">
      <g>
        <path class="aurora a1" d="M0 18 C20 8 40 14 60 10 C80 6 100 14 120 8" />
        <path class="aurora a2" d="M0 26 C24 18 44 24 66 18 C86 14 102 22 120 16" />
      </g>
      <g class="sf2">
        <path d="M10 64 V48 L16 42 L22 48 V64 Z M96 64 V46 L102 40 L108 46 V64 Z" />
      </g>
      <g>
        <path class="mf" d="M18 70 V58 H102 V70 Z" />
        <path class="mf" d="M26 58 V46 H42 V58 Z M78 58 V46 H94 V58 Z" />
        <path class="tfill" d="M24 46 C26 38 40 38 42 46 Z M76 46 C78 38 92 38 94 46 Z" />
        <path class="ln2" d="M34 40 V34 M84 40 V34" />
        <path class="mf" d="M44 58 V38 H76 V58 Z" />
        <path class="tfill" d="M42 38 C44 26 76 26 78 38 Z" />
        <path class="mf" d="M52 26 C52 14 68 14 68 26 Z" />
        <path class="tfill" d="M54 22 C54 12 66 12 66 22 C62 20 58 20 54 22 Z" />
        <path class="ln2" d="M60 12 V4" />
        <circle class="glow pulse" cx="60" cy="4" r="2.4" />
        <path class="tfill" d="M50 38 L54 24 L58 38 Z M62 38 L66 24 L70 38 Z" opacity=".85" />
        <g class="goldg">
          <rect class="flick" x="30" y="49" width="3" height="4.4" rx=".7" />
          <rect class="flick2" x="36" y="49" width="3" height="4.4" rx=".7" />
          <rect class="flick3" x="81" y="49" width="3" height="4.4" rx=".7" />
          <rect class="flick" x="87" y="49" width="3" height="4.4" rx=".7" />
          <rect class="flick2" x="47" y="43" width="3" height="5" rx=".7" />
          <rect class="flick3" x="54" y="43" width="3" height="5" rx=".7" />
          <rect class="flick" x="63" y="43" width="3" height="5" rx=".7" />
          <rect class="flick2" x="70" y="43" width="3" height="5" rx=".7" />
          <path class="flick3" d="M56 70 V62 C56 58 64 58 64 62 V70 Z" />
        </g>
        <path class="glowline" d="M56 70 V62 C56 58 64 58 64 62 V70" />
        <path class="mf2" d="M36 70 H84 V74 H36 Z" />
      </g>
      <path class="wave wave3" d="M0 78 C14 75 28 81 42 78 S70 75 84 78 S108 81 122 78" />
      <g class="goldg">
        <circle class="snow s1" cx="20" cy="10" r="1.2" />
        <circle class="snow s2" cx="44" cy="6" r="1" />
        <circle class="snow s3" cx="76" cy="10" r="1.2" />
        <circle class="snow s4" cx="100" cy="16" r="1" />
        <circle class="snow s1" cx="88" cy="30" r=".9" />
        <circle class="snow s2" cx="12" cy="34" r=".9" />
        <circle class="snow s3" cx="108" cy="40" r="1" />
        <circle class="snow s4" cx="30" cy="24" r=".8" />
      </g>
    </template>

    <template v-else-if="symbol === 'tundra'">
      <g>
        <path class="aurora a1" d="M0 16 C22 8 44 14 66 10 C86 6 104 12 120 8" />
        <path class="aurora a2" d="M0 24 C24 18 46 22 68 18 C88 14 104 20 120 16" />
      </g>
      <circle class="halo" cx="94" cy="20" r="12" />
      <circle class="glow" cx="94" cy="20" r="5.5" />
      <path class="sf2" d="M0 54 L18 36 L32 48 L48 30 L64 48 L80 34 L98 50 L110 40 L120 52 L120 70 L0 70 Z" />
      <path class="filldark" d="M0 64 C22 58 44 62 66 60 C88 58 104 60 120 64 L120 78 L0 78 Z" />
      <path class="gr" d="M0 64 C22 58 44 62 66 60 C88 58 104 60 120 64" opacity=".7" />
      <g class="sway">
        <path class="birch" d="M22 66 C21 56 22 46 21 36" />
        <path class="ln2" d="M22 40 L28 36 M21 46 L15 42 M22 52 L28 48 M21 58 L16 55" opacity=".65" />
        <path class="tfill" d="M21 36 C12 34 8 26 14 20 C16 12 28 12 30 20 C36 26 32 34 21 36 Z" opacity=".75" />
      </g>
      <g class="sway sway2">
        <path class="birch" d="M38 65 C37 56 38 48 37 40" />
        <path class="ln2" d="M37 44 L43 40 M38 50 L32 46 M37 56 L42 53" opacity=".65" />
        <path class="tfill" d="M37 40 C29 38 26 31 31 25 C33 18 43 18 45 25 C50 31 46 38 37 40 Z" opacity=".7" />
      </g>
      <g class="sway sway3">
        <path class="mf" d="M74 66 V50 H78 V66 Z" />
        <path class="tfill" d="M76 24 L64 46 H88 Z M76 36 L62 58 H90 Z M76 48 L60 68 H92 Z" />
        <path class="tfill" d="M98 66 V54 H102 V66 Z M100 34 L90 52 H110 Z M100 44 L88 62 H112 Z" />
        <path class="tfill" d="M52 66 V56 H56 V66 Z M54 42 L46 56 H62 Z M54 50 L44 64 H64 Z" opacity=".9" />
      </g>
      <g>
        <path class="wave" d="M4 72 C16 68 28 74 40 70 S64 68 76 72 S98 70 116 72" />
        <path class="wave wave2" d="M10 78 C24 74 38 80 52 76 S80 74 94 78" />
      </g>
      <g class="goldg">
        <circle class="snow s1" cx="12" cy="16" r="1.1" />
        <circle class="snow s2" cx="34" cy="8" r=".9" />
        <circle class="snow s3" cx="62" cy="14" r="1.1" />
        <circle class="snow s4" cx="84" cy="30" r=".9" />
        <circle class="snow s1" cx="108" cy="30" r="1" />
        <circle class="snow s2" cx="48" cy="24" r=".8" />
        <circle class="snow s3" cx="70" cy="48" r=".9" />
        <circle class="snow s4" cx="16" cy="42" r=".9" />
        <circle class="snow s1" cx="96" cy="42" r=".8" />
      </g>
    </template>

    <template v-else-if="symbol === 'tower'">
      <path class="aurora a1" d="M0 14 C22 8 44 12 66 8 C86 4 104 10 120 6" />
      <g class="drift"><path class="sf" d="M72 20 C72 15 79 13 84 17 C89 11 99 13 100 20 C107 20 110 26 103 28 H76 C68 28 66 22 72 20 Z" /></g>
      <g>
        <path class="mf" d="M28 70 V54 H92 V70 Z" />
        <path class="mf" d="M44 54 V22 L60 6 L76 22 V54 Z" />
        <path class="tfill" d="M44 26 L60 10 L76 26 C68 28 52 28 44 26 Z" />
        <path class="mf2" d="M26 54 V34 L34 24 L42 34 V54 Z M78 54 V34 L86 24 L94 34 V54 Z" />
        <path class="tfill" d="M24 34 L34 22 L44 34 Z M76 34 L86 22 L96 34 Z" />
        <path class="glowline" d="M60 10 V2 M54 8 L50 4 M66 8 L70 4" />
        <circle class="glow pulse" cx="60" cy="4" r="2.2" />
        <circle class="glow flick" cx="60" cy="30" r="4" opacity=".55" />
        <path class="glowline" d="M60 24 L64 30 L60 36 L56 30 Z" />
        <g class="goldg">
          <rect class="flick" x="50" y="40" width="3" height="5" rx=".6" />
          <rect class="flick2" x="67" y="40" width="3" height="5" rx=".6" />
          <rect class="flick3" x="50" y="48" width="3" height="4" rx=".6" />
          <rect class="flick" x="67" y="48" width="3" height="4" rx=".6" />
          <rect class="flick2" x="30" y="40" width="2.6" height="4" rx=".6" />
          <rect class="flick3" x="83" y="40" width="2.6" height="4" rx=".6" />
          <rect class="flick" x="36" y="59" width="3.4" height="5" rx=".7" />
          <rect class="flick2" x="58" y="59" width="4" height="6" rx=".8" />
          <rect class="flick3" x="80" y="59" width="3.4" height="5" rx=".7" />
        </g>
        <path class="ln2" d="M28 54 H92 M28 22 H44 M76 22 H92" opacity=".5" />
        <path class="tfill" d="M44 22 C48 20 54 18 60 12 C66 18 72 20 76 22 C68 24 52 24 44 22 Z" opacity=".5" />
      </g>
      <path class="glowline" d="M26 70 V40" />
      <path class="flag tfill" d="M26 40 L38 43 L26 47 Z" />
      <path class="glowline" d="M94 70 V42" />
      <path class="flag tfill" d="M94 42 L82 45 L94 49 Z" />
      <path class="filldark" d="M0 70 C24 64 44 68 64 66 C86 64 104 66 120 70 L120 80 L0 80 Z" />
      <g class="goldg">
        <circle class="snow s1" cx="14" cy="14" r="1" />
        <circle class="snow s2" cx="36" cy="8" r=".9" />
        <circle class="snow s3" cx="86" cy="16" r="1" />
        <circle class="snow s4" cx="104" cy="26" r=".9" />
        <circle class="snow s1" cx="22" cy="36" r=".9" />
        <circle class="snow s2" cx="70" cy="44" r=".8" />
        <circle class="snow s3" cx="96" cy="56" r=".9" />
      </g>
    </template>

    <template v-else-if="symbol === 'ship'">
      <path class="aurora a2" d="M0 14 C22 8 44 12 66 8 C86 4 104 10 120 6" />
      <g class="drift"><path class="sf" d="M6 20 C6 15 13 13 18 17 C23 11 33 13 34 20 C41 20 43 26 36 27 H10 C2 27 0 21 6 20 Z" /></g>
      <g class="sf2">
        <path d="M0 58 V34 H4 V58 Z M4 34 L28 26 L28 30 L4 38 Z M26 30 V46 M22 46 H30 V52 H22 Z" />
      </g>
      <g class="bob">
        <path class="mf" d="M24 62 H100 L92 74 H30 Z" />
        <path class="tfill" d="M24 62 H100 L98 65 H26 Z" />
        <path class="mf" d="M52 62 V46 H78 V62 Z" />
        <path class="mf2" d="M78 62 V52 H90 V62 Z" />
        <path class="tfill" d="M50 46 H80 V49 H50 Z" />
        <path class="mf2" d="M60 46 V34 H70 V46 Z" />
        <path class="tfill" d="M58 34 H72 V37 H58 Z" />
        <path class="ln2" d="M44 62 V40 M40 44 L48 44 M72 34 V28" />
        <circle class="glow flick" cx="72" cy="27" r="1.4" />
        <g class="goldg">
          <rect class="flick" x="56" y="50" width="3" height="3.6" rx=".6" />
          <rect class="flick2" x="63" y="50" width="3" height="3.6" rx=".6" />
          <rect class="flick3" x="70" y="50" width="3" height="3.6" rx=".6" />
          <circle class="flick" cx="82" cy="56" r="1.6" />
        </g>
        <path class="rise" d="M65 32 C60 26 68 22 64 14 C62 10 66 8 64 4" />
        <path class="rise rise2" d="M70 32 C68 26 74 22 72 16" />
        <path class="tfill" d="M92 74 L104 68 L110 74 Z" />
      </g>
      <path class="filldark" d="M0 74 H120 V84 H0 Z" />
      <g>
        <path class="gr" d="M0 74 H120" />
        <path class="filldark2" d="M6 74 L12 68 L20 74 Z M42 76 L48 70 L56 76 Z M100 76 L106 70 L114 76 Z" />
        <path class="ln2" d="M6 74 L12 68 L20 74 M42 76 L48 70 L56 76 M100 76 L106 70 L114 76" opacity=".6" />
        <path class="wave" d="M0 79 C12 76 24 82 36 79 S60 76 72 79 S96 82 108 79" />
      </g>
      <path class="glowline" d="M20 74 V54 M20 54 H26" />
      <circle class="glow flick2" cx="27" cy="55" r="2.2" />
      <g class="goldg">
        <circle class="snow s1" cx="14" cy="12" r="1" />
        <circle class="snow s2" cx="40" cy="10" r=".9" />
        <circle class="snow s3" cx="88" cy="18" r="1" />
        <circle class="snow s4" cx="108" cy="30" r=".9" />
        <circle class="snow s1" cx="30" cy="34" r=".9" />
        <circle class="snow s2" cx="98" cy="44" r=".8" />
      </g>
    </template>

    <template v-else-if="symbol === 'train'">
      <path class="aurora a1" d="M0 14 C20 8 42 12 64 8 C86 4 104 10 120 6" />
      <path class="sf2" d="M0 52 L18 32 L32 46 L48 28 L64 46 L82 32 L98 48 L110 38 L120 50 L120 68 L0 68 Z" />
      <path class="tfill" d="M12 64 V52 H16 V64 Z M14 34 L6 50 H22 Z M14 42 L4 58 H24 Z" opacity=".85" />
      <path class="tfill" d="M104 64 V52 H108 V64 Z M106 36 L98 52 H114 Z M106 44 L96 60 H116 Z" opacity=".85" />
      <path class="gr" d="M0 72 H120" />
      <path class="ln2" d="M0 76 H120 M0 80 H120" opacity=".6" />
      <path class="ln2" d="M6 72 V82 M16 72 V82 M26 72 V82 M36 72 V82 M46 72 V82 M56 72 V82 M66 72 V82 M76 72 V82 M86 72 V82 M96 72 V82 M106 72 V82 M116 72 V82" opacity=".35" />
      <g class="bob">
        <path class="mf" d="M22 58 H36 V70 H22 Z" />
        <path class="mf" d="M36 52 H64 V70 H36 Z" />
        <path class="mf" d="M64 58 H86 V70 H64 Z" />
        <path class="mf2" d="M86 60 H100 V70 H86 Z" />
        <path class="tfill" d="M84 56 H100 V60 H84 Z" />
        <path class="glowline" d="M100 64 H104" />
        <circle class="glow flick" cx="102" cy="65" r="1.8" />
        <path class="mf" d="M44 52 V40 H52 V52 Z" />
        <path class="mf2" d="M50 52 V34 H62 V52 Z" />
        <path class="tfill" d="M48 34 H64 V37 H48 Z" />
        <path class="mf2" d="M70 58 V48 H82 V58 Z" />
        <path class="tfill" d="M68 48 H84 V51 H68 Z" />
        <g>
          <circle class="wheel" cx="32" cy="70" r="5" />
          <circle class="wheel" cx="48" cy="70" r="5" />
          <circle class="wheel" cx="66" cy="70" r="5" />
          <circle class="wheel" cx="82" cy="71" r="4" />
          <circle class="wheel" cx="94" cy="71" r="3.4" />
          <circle class="filldark2" cx="32" cy="70" r="1.6" />
          <circle class="filldark2" cx="48" cy="70" r="1.6" />
          <circle class="filldark2" cx="66" cy="70" r="1.6" />
        </g>
        <path class="ln2" d="M32 70 H66 M32 73 H66" />
        <g class="goldg">
          <rect class="flick" x="54" y="44" width="3" height="4" rx=".6" />
          <rect class="flick2" x="73" y="52" width="3" height="4" rx=".6" />
          <rect class="flick3" x="78" y="52" width="3" height="4" rx=".6" />
          <rect class="flick" x="40" y="57" width="3" height="4" rx=".6" />
          <rect class="flick2" x="56" y="60" width="3" height="4" rx=".6" />
        </g>
        <path class="rise" d="M47 38 C42 32 50 28 46 20 C44 16 48 14 46 10" />
        <path class="rise rise2" d="M52 38 C50 32 58 28 54 20 C52 16 56 14 54 8" />
        <path class="rise rise3" d="M42 38 C38 34 42 30 40 26" />
      </g>
      <path class="filldark" d="M0 72 H120 V84 L0 84 Z" opacity=".65" />
      <g class="goldg">
        <circle class="snow s1" cx="10" cy="16" r="1" />
        <circle class="snow s2" cx="34" cy="10" r=".9" />
        <circle class="snow s3" cx="72" cy="14" r="1" />
        <circle class="snow s4" cx="100" cy="20" r=".9" />
        <circle class="snow s1" cx="22" cy="42" r=".9" />
        <circle class="snow s2" cx="90" cy="36" r=".8" />
        <circle class="snow s3" cx="112" cy="46" r=".9" />
      </g>
    </template>

    <template v-else-if="symbol === 'icelake'">
      <g>
        <path class="aurora a1" d="M0 14 C20 6 42 12 64 8 C86 4 104 12 120 6" />
        <path class="aurora a2" d="M0 24 C24 16 44 22 66 16 C86 12 102 20 120 14" />
      </g>
      <g class="goldg">
        <circle class="flick" cx="14" cy="30" r=".8" />
        <circle class="flick2" cx="34" cy="20" r=".7" />
        <circle class="flick3" cx="86" cy="22" r=".8" />
        <circle class="flick" cx="108" cy="32" r=".7" />
      </g>
      <path class="sf2" d="M0 46 L16 30 L28 40 L44 22 L58 38 L74 26 L90 40 L106 28 L120 42 L120 56 L0 56 Z" />
      <path class="tfill" d="M44 22 L38 30 L46 30 L52 32 L56 30 L48 28 Z M74 26 L68 34 L76 34 L82 34 Z" opacity=".8" />
      <g>
        <path class="tfill" d="M8 52 L2 58 H14 Z M8 46 L3 53 H13 Z M20 52 L14 58 H26 Z M20 46 L15 53 H25 Z" opacity=".9" />
        <path class="tfill" d="M100 52 L94 58 H106 Z M100 46 L95 53 H105 Z M112 52 L107 58 H117 Z M112 46 L108 53 H116 Z" opacity=".9" />
      </g>
      <path class="gr" d="M0 56 H120" />
      <path class="filldark" d="M0 56 H120 V80 H0 Z" />
      <path class="ice-sheen" d="M0 56 H120 V64 C90 60 30 60 0 64 Z" />
      <g opacity=".55">
        <path class="aurora a2" d="M10 70 C30 66 50 70 70 67 C90 64 104 68 116 66" />
      </g>
      <g class="ln2" opacity=".65">
        <path class="crack c1" d="M22 68 L36 64 L46 68 L60 63 L74 67 L88 63 L98 66" />
        <path class="crack c2" d="M36 64 L40 58 M60 63 L58 74 M74 67 L80 73 M88 63 L92 58 M46 68 L44 76" />
        <path class="crack c3" d="M8 76 L24 73 L38 78 L54 75 L70 79 L86 76 L104 80" />
      </g>
      <g class="goldg">
        <circle class="flick" cx="30" cy="66" r=".9" />
        <circle class="flick2" cx="66" cy="64" r=".8" />
        <circle class="flick3" cx="92" cy="68" r=".9" />
        <circle class="flick" cx="50" cy="72" r=".8" />
        <circle class="flick2" cx="80" cy="78" r=".8" />
      </g>
      <g class="goldg">
        <circle class="snow s1" cx="16" cy="10" r="1" />
        <circle class="snow s2" cx="50" cy="12" r=".9" />
        <circle class="snow s3" cx="82" cy="8" r="1" />
        <circle class="snow s4" cx="104" cy="16" r=".9" />
        <circle class="snow s1" cx="66" cy="34" r=".9" />
        <circle class="snow s2" cx="26" cy="42" r=".8" />
        <circle class="snow s3" cx="110" cy="44" r=".9" />
      </g>
    </template>

    <template v-else>
      <circle cx="60" cy="42" r="14" />
    </template>
  </svg>
</template>

<style scoped>
.ra {
  display: block;
  width: 132px;
  height: 92px;
  color: var(--accent);
  overflow: visible;
}

/* ── 配色 ── */
.sf {
  fill: currentColor;
  stroke: none;
  opacity: 0.4;
}
.sf2 {
  fill: currentColor;
  stroke: none;
  opacity: 0.2;
}
.mf {
  fill: color-mix(in srgb, currentColor 16%, #0c161d);
  stroke: currentColor;
  stroke-width: 1.3;
}
.mf2 {
  fill: color-mix(in srgb, currentColor 27%, #0c161d);
  stroke: currentColor;
  stroke-width: 1.1;
}
.tfill {
  fill: color-mix(in srgb, currentColor 36%, #0c161d);
  stroke: currentColor;
  stroke-width: 1.1;
}
.filldark {
  fill: #080d13;
  stroke: currentColor;
  stroke-width: 1;
}
.filldark2 {
  fill: #0a1119;
  stroke: currentColor;
  stroke-width: 1;
}
.goldg {
  fill: var(--accent-2);
  stroke: none;
}
.goldg * {
  stroke: none;
}
.gold {
  fill: var(--accent-2);
  stroke: none;
}
.glow {
  fill: var(--accent-2);
  stroke: none;
}
.hot {
  fill: #fff3c4;
  stroke: none;
}
.halo {
  fill: var(--accent-2);
  stroke: none;
  opacity: 0.14;
  transform-box: fill-box;
  transform-origin: center;
  animation: ra-halo 5.6s ease-in-out infinite;
}
.glowline {
  stroke: var(--accent-2);
  fill: none;
  stroke-width: 1.2;
  opacity: 0.7;
  animation: ra-flick 3.6s ease-in-out infinite;
}
.ln {
  stroke: currentColor;
  fill: none;
}
.ln2 {
  stroke: currentColor;
  fill: none;
  opacity: 0.75;
}
.birch {
  stroke: #e8f3f8;
  fill: none;
  stroke-width: 2.2;
  opacity: 0.85;
}
.gr {
  stroke: currentColor;
  fill: none;
  opacity: 0.5;
}
.beam {
  fill: var(--accent-2);
  stroke: none;
  opacity: 0.13;
}
.crystal1 {
  fill: color-mix(in srgb, var(--accent-2) 45%, #101820);
  stroke: var(--accent-2);
  stroke-width: 1.2;
}
.crystal2 {
  fill: color-mix(in srgb, var(--accent-2) 78%, #101820);
  stroke: var(--accent-2);
  stroke-width: 1.2;
}
.aurora {
  fill: none;
  stroke: var(--accent-2);
  stroke-width: 3;
  stroke-linecap: round;
  opacity: 0.3;
  animation: ra-aurora 7s ease-in-out infinite alternate;
}
.aurora.a2 {
  stroke: var(--accent);
  stroke-width: 2;
  opacity: 0.24;
  animation-delay: -3s;
}
.ice-sheen {
  fill: color-mix(in srgb, var(--accent) 26%, #0b1820);
  stroke: none;
  opacity: 0.5;
}
.wheel {
  fill: #0b131c;
  stroke: currentColor;
  stroke-width: 1.4;
}

/* ── 动画 ── */
.spin {
  transform-box: fill-box;
  transform-origin: center;
  animation: ra-spin 16s linear infinite;
}
.spin-r {
  transform-box: fill-box;
  transform-origin: center;
  animation: ra-spin 20s linear infinite reverse;
}
.sway {
  transform-box: fill-box;
  transform-origin: 50% 100%;
  animation: ra-sway 6.4s ease-in-out infinite alternate;
}
.sway2 {
  animation-duration: 7.6s;
  animation-delay: -2.4s;
}
.sway3 {
  animation-duration: 5.6s;
  animation-delay: -4.1s;
}
.bob {
  animation: ra-bob 4.8s ease-in-out infinite;
}
.bob2 {
  animation-duration: 5.8s;
  animation-delay: -1.8s;
}
.drift {
  animation: ra-drift 24s ease-in-out infinite alternate;
}
.drift2 {
  animation-duration: 34s;
  animation-delay: -9s;
}
.drift3 {
  animation-duration: 18s;
  animation-delay: -5s;
}
.lift {
  animation: ra-lift 7s ease-in-out infinite alternate;
}
.lift-b {
  animation: ra-lift-b 7s ease-in-out infinite alternate;
}
.zip {
  animation: ra-zip 9s ease-in-out infinite alternate;
}
.sweep {
  transform-box: fill-box;
  transform-origin: center;
  animation: ra-sweep 9s ease-in-out infinite alternate;
}
.flame {
  transform-box: fill-box;
  transform-origin: 50% 100%;
  animation: ra-flame 1.6s ease-in-out infinite alternate;
}
.flame2 {
  animation-delay: -0.7s;
  animation-duration: 1.9s;
}
.rise {
  stroke: currentColor;
  stroke-width: 1.3;
  fill: none;
  stroke-dasharray: 4 8;
  opacity: 0;
  animation: ra-rise 4.6s ease-in-out infinite;
}
.rise2 {
  animation-delay: -1.6s;
  animation-duration: 5.4s;
}
.rise3 {
  animation-delay: -3s;
  animation-duration: 4s;
}
.wave {
  stroke: currentColor;
  stroke-width: 1.3;
  fill: none;
  stroke-dasharray: 18 8;
  animation: ra-dash 6s linear infinite;
}
.wave2 {
  animation-duration: 8s;
  animation-delay: -2s;
  opacity: 0.55;
}
.wave3 {
  animation-duration: 9.4s;
  animation-delay: -4s;
  opacity: 0.35;
}
.dash {
  stroke-dasharray: 5 9;
  animation: ra-dash 7s linear infinite;
}
.bolt {
  animation: ra-bolt 4.6s steps(1) infinite;
}
.pulse {
  transform-box: fill-box;
  transform-origin: center;
  animation: ra-pulse 4.4s ease-in-out infinite;
}
.flick {
  animation: ra-flick 3.8s ease-in-out infinite;
}
.flick2 {
  animation-delay: -1.3s;
  animation-duration: 4.6s;
}
.flick3 {
  animation-delay: -2.4s;
  animation-duration: 3.2s;
}
.fly {
  animation: ra-fly 5s ease-in-out infinite;
}
.fly2 {
  animation-delay: -1.8s;
  animation-duration: 6.2s;
}
.fly3 {
  animation-delay: -3.1s;
  animation-duration: 4.2s;
}
.fly4 {
  animation-delay: -4s;
  animation-duration: 5.6s;
}
.flag {
  transform-box: fill-box;
  transform-origin: left center;
  animation: ra-flag 2.8s ease-in-out infinite;
}
.petal {
  opacity: 0;
  animation: ra-petal 7s linear infinite;
}
.petal2 {
  animation-delay: -2.3s;
  animation-duration: 8.6s;
}
.petal3 {
  animation-delay: -4.6s;
  animation-duration: 6.2s;
}
.snow {
  fill: #eef9ff;
  opacity: 0;
  animation: ra-snow 6s linear infinite;
}
.s1 {
  animation-delay: -1s;
}
.s2 {
  animation-delay: -2.5s;
}
.s3 {
  animation-delay: -4s;
}
.s4 {
  animation-delay: -5.2s;
}
.ring {
  transform-box: fill-box;
  transform-origin: center;
  opacity: 0;
  animation: ra-ring 4.2s ease-out infinite;
}
.r2 {
  animation-delay: -1.4s;
}
.r3 {
  animation-delay: -2.8s;
}

@keyframes ra-spin {
  to {
    transform: rotate(360deg);
  }
}
@keyframes ra-sway {
  from {
    transform: rotate(-1.6deg);
  }
  to {
    transform: rotate(1.6deg);
  }
}
@keyframes ra-bob {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-2.4px);
  }
}
@keyframes ra-drift {
  from {
    transform: translateX(-6px);
  }
  to {
    transform: translateX(7px);
  }
}
@keyframes ra-dash {
  to {
    stroke-dashoffset: -52;
  }
}
@keyframes ra-rise {
  0% {
    transform: translate(0, 1px);
    opacity: 0;
  }
  30% {
    opacity: 0.65;
  }
  100% {
    transform: translate(3px, -10px);
    opacity: 0;
  }
}
@keyframes ra-flick {
  0%,
  100% {
    opacity: 0.45;
  }
  50% {
    opacity: 1;
  }
}
@keyframes ra-halo {
  0%,
  100% {
    transform: scale(1);
    opacity: 0.12;
  }
  50% {
    transform: scale(1.16);
    opacity: 0.24;
  }
}
@keyframes ra-pulse {
  0%,
  100% {
    transform: scale(1);
    opacity: 0.85;
  }
  50% {
    transform: scale(1.14);
    opacity: 1;
  }
}
@keyframes ra-flame {
  from {
    transform: scale(1) skewX(-2deg);
  }
  to {
    transform: scale(1.07, 0.93) skewX(3deg);
  }
}
@keyframes ra-flag {
  0%,
  100% {
    transform: skewY(0deg) scaleX(1);
  }
  50% {
    transform: skewY(-4deg) scaleX(0.93);
  }
}
@keyframes ra-fly {
  0%,
  100% {
    transform: translate(0, 0);
    opacity: 0.3;
  }
  50% {
    transform: translate(3px, -4px);
    opacity: 1;
  }
}
@keyframes ra-petal {
  0% {
    transform: translate(0, -6px) rotate(0deg);
    opacity: 0;
  }
  12% {
    opacity: 0.9;
  }
  80% {
    opacity: 0.8;
  }
  100% {
    transform: translate(14px, 52px) rotate(220deg);
    opacity: 0;
  }
}
@keyframes ra-snow {
  0% {
    transform: translate(0, -6px);
    opacity: 0;
  }
  18% {
    opacity: 0.85;
  }
  82% {
    opacity: 0.8;
  }
  100% {
    transform: translate(7px, 44px);
    opacity: 0;
  }
}
@keyframes ra-bolt {
  0%,
  84%,
  100% {
    opacity: 0.3;
  }
  86%,
  92% {
    opacity: 1;
  }
  88% {
    opacity: 0.35;
  }
  94% {
    opacity: 0.9;
  }
}
@keyframes ra-aurora {
  from {
    transform: translateX(-4px) scaleY(0.94);
    opacity: 0.16;
  }
  to {
    transform: translateX(4px) scaleY(1.06);
    opacity: 0.4;
  }
}
@keyframes ra-ring {
  0% {
    transform: scale(0.35);
    opacity: 0.7;
  }
  100% {
    transform: scale(2.2);
    opacity: 0;
  }
}
@keyframes ra-lift {
  from {
    transform: translateY(0);
  }
  to {
    transform: translateY(-6px);
  }
}
@keyframes ra-lift-b {
  from {
    transform: translateY(-6px);
  }
  to {
    transform: translateY(0);
  }
}
@keyframes ra-zip {
  from {
    transform: translate(-12px, 4px);
  }
  to {
    transform: translate(12px, -4px);
  }
}
@keyframes ra-sweep {
  from {
    transform: rotate(-12deg);
  }
  to {
    transform: rotate(12deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .ra * {
    animation: none !important;
  }
}
/* 旧内核没有 color-mix：currentColor 与深色底混出的“暗面填充”改用同色低透明度近似。
   这些声明不含 var()，旧内核在解析期就丢弃原规则，这里的实色才会生效；新内核不命中。 */
@supports not (color: color-mix(in srgb, #ffffff 50%, #000000)) {
  .mf {
    fill: currentColor;
    fill-opacity: 0.16;
  }
  .mf2 {
    fill: currentColor;
    fill-opacity: 0.27;
  }
  .tfill {
    fill: currentColor;
    fill-opacity: 0.36;
  }
}
</style>
