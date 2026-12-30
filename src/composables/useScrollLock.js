// 页面滚动锁（可叠加）：档案面板、灯箱同时存在时计数，只有最后一个释放时才恢复页面滚动。
// 返回 release()，幂等，可安全放在 onBeforeUnmount / 手动调用。
let count = 0
let saved = null

export function lockScroll() {
  if (typeof document === 'undefined') return () => {}
  if (count === 0) {
    const body = document.body
    const sbw = Math.max(0, window.innerWidth - document.documentElement.clientWidth)
    saved = { overflow: body.style.overflow, paddingRight: body.style.paddingRight }
    body.style.overflow = 'hidden'
    if (sbw > 0) body.style.paddingRight = `${sbw}px`
  }
  count += 1
  let done = false
  return () => {
    if (done) return
    done = true
    count = Math.max(0, count - 1)
    if (count === 0 && saved) {
      document.body.style.overflow = saved.overflow
      document.body.style.paddingRight = saved.paddingRight
      saved = null
    }
  }
}
