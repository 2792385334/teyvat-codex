<script setup>
// 地区入场转场层：由 App.vue 在进入某国专题页时挂载（数据来自 data/regionArrival.js，样式在 styles/region-arrival.css）。
// 纯装饰层：pointer-events: none、aria-hidden，不拦截点击、不阻塞路由与页面挂载。
import { tones } from '../utils/tones.js'

defineProps({
  fx: { type: Object, required: true },
})
</script>

<template>
  <div
    class="arr"
    :class="[`arr--${fx.theme}`]"
    :style="tones({ '--a': fx.accent, '--b': fx.accent2, '--dur': fx.duration + 'ms' })"
    :data-theme="fx.theme"
    :data-slug="fx.slug"
    aria-hidden="true"
  >
    <!-- 通用底幕：一帧内铺满主题底色，保证任何主题在起手/换页瞬间都不露白、不闪黑 -->
    <span class="arr__tint"></span>

    <!-- 主题幕布（各主题的推拉 / 开合 / 涌动都在 .arr--<theme> .arr__veil 上） -->
    <div class="arr__veil"></div>

    <!-- 主题附加层 -->
    <template v-if="fx.theme === 'wind'">
      <!-- 阵风带：几道被拉长的柔光气流横掠画面 -->
      <i class="arr__gust arr__gust--1"></i>
      <i class="arr__gust arr__gust--2"></i>
      <i class="arr__gust arr__gust--3"></i>
    </template>

    <template v-else-if="fx.theme === 'geo'">
      <!-- 岩门中缝：合拢时的一道金线 -->
      <i class="arr__seam"></i>
    </template>

    <template v-else-if="fx.theme === 'electro'">
      <!-- 落雷：两道折线电弧 + 频闪 -->
      <svg class="arr__bolts" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        <path
          class="arr__bolt arr__bolt--1"
          d="M936 -20 860 168 924 182 792 388 866 402 690 700 748 706 646 920"
        />
        <path
          class="arr__bolt arr__bolt--2"
          d="M468 -10 520 120 470 132 562 296 512 306 606 506"
        />
      </svg>
      <i class="arr__flash"></i>
    </template>

    <template v-else-if="fx.theme === 'dendro'">
      <!-- 智慧花绽：两圈扩散光环 -->
      <i class="arr__ring arr__ring--1"></i>
      <i class="arr__ring arr__ring--2"></i>
    </template>

    <template v-else-if="fx.theme === 'hydro'">
      <!-- 浪峰：两道浅色水弧随潮水进退 -->
      <i class="arr__wave arr__wave--1"></i>
      <i class="arr__wave arr__wave--2"></i>
    </template>

    <template v-else-if="fx.theme === 'pyro'">
      <!-- 火舌：五簇自下而上的焰团 -->
      <i class="arr__flame arr__flame--1"></i>
      <i class="arr__flame arr__flame--2"></i>
      <i class="arr__flame arr__flame--3"></i>
      <i class="arr__flame arr__flame--4"></i>
      <i class="arr__flame arr__flame--5"></i>
    </template>

    <template v-else-if="fx.theme === 'cryo'">
      <!-- 霜角：四角结霜压暗 -->
      <i class="arr__frost"></i>
    </template>

    <!-- 主题粒子（种子随机，位置/漂移/大小/时延全部走 CSS 变量） -->
    <div class="arr__bits">
      <svg
        v-for="(p, i) in fx.particles"
        :key="i"
        class="arr__p"
        :class="`arr__p--${p.kind}`"
        :style="p.style"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <!-- 蒲公英絮 -->
        <template v-if="p.kind === 'seed'">
          <circle cx="12" cy="7.6" r="4" fill="currentColor" opacity=".9" />
          <path
            d="M12 7.6 4.8 3.6M12 7.6l7.2-4M12 7.6V1.2M8.8 6.4 4 8.8M15.2 6.4 20 8.8"
            fill="none"
            stroke="currentColor"
            stroke-width=".9"
            stroke-linecap="round"
            opacity=".6"
          />
          <path d="M12 11.6c.3 4-.5 7.6-2.4 10.6" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" />
        </template>
        <!-- 绯樱花瓣 -->
        <template v-else-if="p.kind === 'petal'">
          <path d="M12 1.6c4.3 3.7 6.1 9.3 2.7 15.7L12 14.6l-2.7 2.7C6 10.9 7.7 5.3 12 1.6Z" fill="currentColor" />
          <path d="M12 5v7" stroke="#fff" stroke-opacity=".35" stroke-width=".8" stroke-linecap="round" />
        </template>
        <!-- 草叶 -->
        <template v-else-if="p.kind === 'leaf'">
          <path d="M12 1.4c6.7 4.1 8.2 11.6.6 21.2C4.2 18 5 10.6 12 1.4Z" fill="currentColor" />
          <path d="M12 5v16M12 10.4l4.2-3.6M12 14l-4-3.2" fill="none" stroke="#fff" stroke-opacity=".32" stroke-width=".8" stroke-linecap="round" />
        </template>
        <!-- 岩晶 -->
        <template v-else-if="p.kind === 'shard'">
          <path d="M12 .8 19.4 12 12 23.2.6 12Z" fill="currentColor" />
          <path d="M12 .8 16 12l-4 11.2M12 .8 8 12l4 11.2" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width=".8" />
        </template>
        <!-- 余烬 -->
        <template v-else-if="p.kind === 'ember'">
          <circle cx="12" cy="12" r="9" fill="currentColor" opacity=".22" />
          <circle cx="12" cy="12" r="5.4" fill="currentColor" />
          <circle cx="12" cy="12" r="2.4" fill="#fff" opacity=".55" />
        </template>
        <!-- 水泡 -->
        <template v-else-if="p.kind === 'bubble'">
          <circle cx="12" cy="12" r="8.8" fill="currentColor" opacity=".16" />
          <circle cx="12" cy="12" r="8.8" fill="none" stroke="currentColor" stroke-width="1.5" opacity=".9" />
          <circle cx="8.8" cy="8.6" r="2" fill="#fff" opacity=".8" />
        </template>
        <!-- 雪花 -->
        <template v-else-if="p.kind === 'snow'">
          <g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
            <path d="M12 2v20M3.3 7l17.4 10M20.7 7 3.3 17" />
          </g>
          <g fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" opacity=".75">
            <path d="M9.4 3.5 12 5l2.6-1.5M9.4 20.5 12 19l2.6 1.5M4 9.4 5.5 12l-1.5 2.6M20 9.4 18.5 12l1.5 2.6" />
          </g>
          <circle cx="12" cy="12" r="1.6" fill="currentColor" />
        </template>
        <!-- 四芒星（通用星幕） -->
        <template v-else-if="p.kind === 'star'">
          <path
            d="M12 1.4c.8 6.3 3.9 9.4 10.2 10.2-6.3.8-9.4 3.9-10.2 10.2-.8-6.3-3.9-9.4-10.2-10.2C8.1 10.8 11.2 7.7 12 1.4Z"
            fill="currentColor"
          />
        </template>
        <!-- 光点 / 风尘 -->
        <template v-else>
          <circle cx="12" cy="12" r="6" fill="currentColor" />
        </template>
      </svg>
    </div>

    <!-- 居中标徽：纹章 + 国名 + 题记（所有主题共用同一节奏） -->
    <div class="arr__mark">
      <span v-if="fx.crest" class="arr__crest" :style="{ '--crest': `url(${fx.crest})` }"></span>
      <div class="arr__titles">
        <span class="arr__en" style="--i: 0">{{ fx.en }}</span>
        <strong class="arr__name" style="--i: 1">{{ fx.name }}</strong>
        <i class="arr__rule" style="--i: 2" aria-hidden="true"></i>
        <span class="arr__motto" style="--i: 3">{{ fx.motto }}</span>
      </div>
    </div>
  </div>
</template>
