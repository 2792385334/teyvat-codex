import { createRouter, createWebHistory } from 'vue-router'
import RegionView from '../views/RegionView.vue'

export default createRouter({
  history: createWebHistory(),
  routes: [
    // 站点首页即「世界巡礼」总览层，专题页在 /:slug
    { path: '/', redirect: '/world' },
    { path: '/world', name: 'world', component: () => import('../views/WorldView.vue') },
    { path: '/:slug', name: 'region', component: RegionView },
  ],
  // 国家间切换、从世界巡礼进入某国时都回到页首。
  // 例外：档案详情层的 hash 深链（#spot-city / #culture-knights / #character-jean）由档案层自己接管，
  // 打开、逐层返回、关闭时都不滚动页面——这样才能回到原来的滚动位置。
  scrollBehavior: (to, from) => {
    const isArchiveHash = (hash) => /^#(spot|culture|character)-/.test(hash || '')
    if (isArchiveHash(to.hash)) return false
    if (from && isArchiveHash(from.hash) && to.path === from.path && !to.hash) return false
    return { top: 0 }
  },
})
