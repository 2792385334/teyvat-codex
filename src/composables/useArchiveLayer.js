import { computed, ref } from 'vue'
import {
  characterSlugOf,
  entityIdFromHash,
  findCharacter,
  hashOfEntityId,
  isKnownArchiveId,
  resolveArchiveEntity,
} from '../data/archive.js'
import { holdAutoScroll } from './useAutoScroll.js'

// 档案层的「弹层栈 + 浏览器历史」状态机。
//
// 栈里放统一 id：实体（spot:city / culture:knights）与顶层可叠加的角色（character:jean）。
// 每次打开 / 下钻都 history.pushState 一个带 __archive.stack 的条目，地址栏同步成 #spot-city 这类 hash；
// 浏览器返回（popstate / hashchange）时按 history.state 还原栈，关掉最上层；全部关闭时回到原 URL 与滚动位置。
//
// 与 vue-router 的配合：popstate 会让 vue-router 重新解析当前地址（含 hash），router 的 scrollBehavior
// 对档案 hash 返回 false（不滚动），这里再显式保持原滚动位置。

const HOLD_OPEN = 3600000

function cleanState(state) {
  const next = state && typeof state === 'object' ? { ...state } : {}
  delete next.__archive
  return next
}

export function useArchiveLayer() {
  /** 统一 id 栈：实体… + 可选顶层 character:* */
  const stack = ref([])
  let savedScroll = 0
  let triggerEl = null
  let pendingClose = false
  let attached = false
  let prevScrollRestoration = null
  let deepScrollTimer = 0

  const currentId = computed(() => stack.value[stack.value.length - 1] || '')
  const isOpen = computed(() => stack.value.length > 0)

  /** 顶层是角色时返回 { id, slug, character }，否则 null */
  const currentChar = computed(() => {
    const slug = characterSlugOf(currentId.value)
    if (!slug) return null
    const character = findCharacter(slug)
    return character ? { id: currentId.value, slug, character } : null
  })

  /** 当前实体 = 栈里最后一个非角色 id（角色弹层盖在它上面，实体面板保留在下面） */
  const currentEntity = computed(() => {
    for (let i = stack.value.length - 1; i >= 0; i--) {
      const id = stack.value[i]
      if (!characterSlugOf(id)) return resolveArchiveEntity(id)
    }
    return null
  })

  /** 面包屑用的实体链（从最早打开的根到当前实体） */
  const entityTrail = computed(() =>
    stack.value
      .filter((id) => !characterSlugOf(id))
      .map((id) => resolveArchiveEntity(id))
      .filter(Boolean),
  )

  const baseUrl = () => `${location.pathname}${location.search}`

  function setRestoration(value) {
    try {
      history.scrollRestoration = value
    } catch {
      /* 某些环境只读，忽略 */
    }
  }

  function restoreScroll() {
    const y = savedScroll
    requestAnimationFrame(() => {
      if (Math.abs(window.scrollY - y) > 2) window.scrollTo(0, y)
    })
  }

  /** 锁住当前滚动位置（配合面板的 overflow:hidden），离开时放回原处 */
  function releaseScroll() {
    window.setTimeout(() => {
      restoreScroll()
      holdAutoScroll(1)
    }, 60)
  }

  function applyStack(next, { keepScroll = true } = {}) {
    const wasOpen = stack.value.length > 0
    const clean = next.filter(isKnownArchiveId)
    if (!wasOpen && clean.length) {
      savedScroll = window.scrollY
      holdAutoScroll(HOLD_OPEN)
      setRestoration('manual')
    }
    stack.value = clean
    if (keepScroll && clean.length) restoreScroll()
  }

  function cleanup({ strip = false, restoreFocus = true } = {}) {
    const focusTarget = triggerEl
    if (strip) {
      try {
        history.replaceState(cleanState(history.state), '', baseUrl())
      } catch {
        /* 忽略 replaceState 限制 */
      }
    }
    stack.value = []
    triggerEl = null
    pendingClose = false
    setRestoration(prevScrollRestoration || 'auto')
    releaseScroll()
    if (restoreFocus && focusTarget && focusTarget.isConnected && typeof focusTarget.focus === 'function') {
      focusTarget.focus({ preventScroll: true })
    }
  }

  function push(next) {
    const prev = history.state && typeof history.state === 'object' ? history.state : {}
    const depth = (prev.__archive?.depth || 0) + 1
    const state = { ...prev, __archive: { stack: [...next], depth } }
    history.pushState(state, '', hashOfEntityId(next[next.length - 1]))
    stack.value = [...next]
    restoreScroll()
  }

  /** 打开一个实体（卡片 / 地图节点 / 详情内相关地点或文化都走这里）；不存在或重复打开时安全返回 false */
  function openEntity(id, opts = {}) {
    if (!isKnownArchiveId(id) || characterSlugOf(id)) return false
    if (!resolveArchiveEntity(id)) return false
    const cur = stack.value
    if (cur.length) {
      const top = cur[cur.length - 1]
      if (top === id || characterSlugOf(top)) return false
      push([...cur, id])
      return true
    }
    savedScroll = window.scrollY
    triggerEl = opts.trigger || null
    holdAutoScroll(HOLD_OPEN)
    setRestoration('manual')
    push([id])
    return true
  }

  /** 在实体之上打开角色档案（复用 CharacterDetail）；角色不存在时返回 false */
  function openCharacter(slug) {
    if (!findCharacter(slug) || !stack.value.length) return false
    const id = `character:${slug}`
    if (stack.value[stack.value.length - 1] === id) return false
    push([...stack.value, id])
    return true
  }

  /** 关闭顶层角色弹层（有历史记录就后退一步，否则直接出栈） */
  function closeCharacter() {
    if (!characterSlugOf(currentId.value)) return false
    if ((history.state?.__archive?.depth || 0) > 0) {
      history.back()
      return true
    }
    stack.value = stack.value.slice(0, -1)
    triggerEl = null
    releaseScroll()
    return true
  }

  /** 关闭整个档案层：一次回退到打开前的位置（或清掉深链 hash），并恢复滚动与焦点 */
  function closeAll() {
    if (!stack.value.length) return
    const depth = history.state?.__archive?.depth || 0
    if (depth > 0) {
      pendingClose = true
      history.go(-depth)
      return
    }
    cleanup({ strip: Boolean(entityIdFromHash(location.hash)), restoreFocus: true })
  }

  /** 面包屑 / 「返回 西风骑士团」：回到实体链的第 index 层 */
  function backToEntityIndex(index) {
    const trail = entityTrail.value
    if (index < 0 || index >= trail.length - 1) return
    const steps = stack.value.length - (index + 1)
    if (steps <= 0) return
    history.go(-steps)
  }

  function sync() {
    if (!attached) return
    if (pendingClose) {
      pendingClose = false
      cleanup({ strip: Boolean(entityIdFromHash(location.hash)), restoreFocus: true })
      return
    }
    const st = history.state?.__archive
    const stateStack = Array.isArray(st?.stack) ? st.stack.filter(isKnownArchiveId) : []
    const hashId = entityIdFromHash(location.hash)

    if (stateStack.length) {
      const top = stateStack[stateStack.length - 1]
      if (hashId === top) {
        applyStack(stateStack)
        return
      }
      if (hashId && isKnownArchiveId(hashId)) {
        // 地址栏被手动改成了另一个档案 hash：以 hash 为准，并重置历史深度
        try {
          history.replaceState(cleanState(history.state), '', hashOfEntityId(hashId))
        } catch {
          /* 忽略 */
        }
        applyStack([hashId])
        return
      }
      // 同一历史条目但 hash 被外部清掉：关闭详情层
      cleanup({ strip: false, restoreFocus: true })
      return
    }

    if (hashId && isKnownArchiveId(hashId)) {
      if (!stack.value.length || currentId.value !== hashId) applyStack([hashId])
      else restoreScroll()
      return
    }

    if (stack.value.length) cleanup({ strip: false, restoreFocus: true })
  }

  const onPopState = () => sync()
  const onHashChange = () => sync()

  /**
   * 冷启动深链时还原初始栈：优先用 history.state 里记录的完整栈（刷新时浏览器会保留 state），
   * 否则按地址栏 hash 打开单个实体；`#character-xxx` 没有实体的上下文时不单独打开。
   */
  function initialStackFromLocation() {
    const hashId = entityIdFromHash(location.hash)
    if (!hashId || !isKnownArchiveId(hashId)) return []
    const st = history.state?.__archive
    const stateStack = Array.isArray(st?.stack) ? st.stack.filter(isKnownArchiveId) : []
    if (
      stateStack.length &&
      stateStack[stateStack.length - 1] === hashId &&
      stateStack.some((id) => resolveArchiveEntity(id))
    ) {
      return stateStack
    }
    if (resolveArchiveEntity(hashId)) return [hashId]
    return []
  }

  /** 页面挂载时调用：监听 popstate / hashchange，并处理冷启动深链（如 /mondstadt#culture-knights） */
  function attach() {
    if (attached || typeof window === 'undefined') return
    attached = true
    prevScrollRestoration = history.scrollRestoration
    window.addEventListener('popstate', onPopState)
    window.addEventListener('hashchange', onHashChange)

    const initial = initialStackFromLocation()
    if (initial.length) {
      applyStack(initial)
      const topEntity = [...initial].reverse().map(resolveArchiveEntity).find(Boolean)
      // 等页面切换与首帧布局稳定后，把对应卡片滚到视野里；关闭详情层后会停在这张卡前
      deepScrollTimer = window.setTimeout(() => {
        deepScrollTimer = 0
        const el = topEntity ? document.querySelector(`[data-archive-id="${topEntity.id}"]`) : null
        if (!el || !stack.value.length) return
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' })
        savedScroll = window.scrollY
        window.setTimeout(() => {
          if (stack.value.length) savedScroll = window.scrollY
        }, 700)
      }, 460)
    }
  }

  function detach() {
    if (!attached) return
    attached = false
    window.removeEventListener('popstate', onPopState)
    window.removeEventListener('hashchange', onHashChange)
    if (deepScrollTimer) {
      window.clearTimeout(deepScrollTimer)
      deepScrollTimer = 0
    }
    stack.value = []
    pendingClose = false
    triggerEl = null
    setRestoration(prevScrollRestoration || 'auto')
    holdAutoScroll(1)
  }

  return {
    stack,
    isOpen,
    currentId,
    currentEntity,
    currentChar,
    entityTrail,
    openEntity,
    openCharacter,
    closeCharacter,
    closeAll,
    backToEntityIndex,
    attach,
    detach,
  }
}
