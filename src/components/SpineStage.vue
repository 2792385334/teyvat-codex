<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

// 官方 Spine 运行时（spine-webgl）按数据版本按需动态加载
const runtimeLoaders = {
  '4.0': () => import('spine40'),
  '4.1': () => import('spine41'),
  '4.2': () => import('spine42'),
}

const props = defineProps({
  /** 素材目录（以 / 结尾），内含 skeleton.json、atlas.txt 与图集贴图 */
  src: { type: String, required: true },
  /** 运行时版本，对应骨架数据里的 spine 大版本：4.0 / 4.1 / 4.2 */
  version: { type: String, default: '4.2' },
  /** 循环播放的待机动画名；留空取第一个动画 */
  anim: { type: String, default: '' },
  /** 叠在 track 1 上定时触发的附加动画（如「眨眼」） */
  blink: { type: String, default: '' },
  /** 取景留白比例（相对骨架包围盒） */
  pad: { type: Number, default: 0.03 },
  /** 额外放大倍数（1 = 完整容纳在画框内） */
  zoom: { type: Number, default: 1 },
  /** 以骨架宽度/高度为单位的取景偏移 */
  shiftX: { type: Number, default: 0 },
  shiftY: { type: Number, default: 0 },
  /** 竖图过宽留白时的对齐方式：center 居中 / bottom 贴底 */
  anchor: { type: String, default: 'center' },
  /** 无障碍说明 */
  label: { type: String, default: '动态立绘' },
})

const emit = defineEmits(['ready', 'fail'])

const host = ref(null)
const canvasEl = ref(null)
const ready = ref(false)

let disposed = false
let booting = false
let booted = false
let visible = false
let raf = 0
let io = null
let ro = null
let blinkTimer = 0
let lastTime = 0
let ctx = null
let renderer = null
let gl = null
let skeleton = null
let animState = null
let spine = null
let data = null
// 取景框：循环动画里实际出现过的包围盒（不是仅 setup 姿势），避免抬手/起身时被画框裁切
let view = null

const reduceMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

async function loadImage(url) {
  const img = new Image()
  img.decoding = 'async'
  img.src = url
  await img.decode()
  return img
}

// 采样一整段循环动画，取「动画全程都会落在画框内」的取景包围盒：
// 只按 setup 姿势取景的话，起身、抬手、披风展开的瞬间会顶出画框（如钟离的立绘）。
function measureView(idle) {
  const anim = data.findAnimation ? data.findAnimation(idle) : null
  const dur = anim && anim.duration > 0 ? anim.duration : 2
  // 覆盖完整循环（这几套待机动画多为 6–12 秒），上限 16 秒、最多采样 72 帧
  const total = Math.min(Math.max(dur, 1.4), 16)
  const step = Math.max(0.1, total / 72)
  const offset = { x: 0, y: 0 }
  const size = { x: 0, y: 0 }
  let minX = Infinity
  let minY = Infinity
  let maxX = -Infinity
  let maxY = -Infinity
  try {
    for (let t = 0; t <= total + 1e-4; t += step) {
      animState.update(t === 0 ? 0.0001 : step)
      animState.apply(skeleton)
      skeleton.updateWorldTransform(spine.Physics ? spine.Physics.update : undefined)
      skeleton.getBounds(offset, size)
      if (!isFinite(offset.x) || !isFinite(offset.y) || !(size.x > 0) || !(size.y > 0)) continue
      minX = Math.min(minX, offset.x)
      minY = Math.min(minY, offset.y)
      maxX = Math.max(maxX, offset.x + size.x)
      maxY = Math.max(maxY, offset.y + size.y)
    }
  } catch {
    /* 采样失败则退回 setup 姿势包围盒 */
  }
  if (isFinite(minX) && maxX > minX && maxY > minY) {
    return { x: minX, y: minY, w: maxX - minX, h: maxY - minY }
  }
  return { x: data.x, y: data.y, w: data.width, h: data.height }
}

async function boot() {
  if (booted || booting || disposed) return
  if (reduceMotion()) {
    emit('fail', new Error('reduced motion'))
    return
  }
  booting = true
  try {
    const canvas = canvasEl.value
    const load = runtimeLoaders[props.version] || runtimeLoaders['4.2']
    const [spineMod, skText, atlasText] = await Promise.all([
      load(),
      fetch(props.src + 'skeleton.json').then((r) => {
        if (!r.ok) throw new Error(`skeleton.json ${r.status}`)
        return r.text()
      }),
      fetch(props.src + 'atlas.txt').then((r) => {
        if (!r.ok) throw new Error(`atlas.txt ${r.status}`)
        return r.text()
      }),
    ])
    if (disposed) return
    spine = spineMod

    ctx = new spine.ManagedWebGLRenderingContext(canvas, {
      alpha: true,
      antialias: true,
      premultipliedAlpha: false,
    })
    gl = ctx.gl
    if (!gl) throw new Error('WebGL unavailable')
    renderer = new spine.SceneRenderer(canvas, ctx, false)

    const atlas = new spine.TextureAtlas(atlasText)
    const images = await Promise.all(atlas.pages.map((p) => loadImage(props.src + p.name)))
    if (disposed) return
    atlas.pages.forEach((page, i) => page.setTexture(new spine.GLTexture(ctx, images[i])))

    const json = new spine.SkeletonJson(new spine.AtlasAttachmentLoader(atlas))
    data = json.readSkeletonData(JSON.parse(skText))
    skeleton = new spine.Skeleton(data)
    skeleton.setToSetupPose()
    const stateData = new spine.AnimationStateData(data)
    stateData.defaultMix = 0.22
    animState = new spine.AnimationState(stateData)

    const names = data.animations.map((a) => a.name)
    const idle = props.anim && names.includes(props.anim) ? props.anim : names[0]
    if (!idle) throw new Error('no animation')
    animState.setAnimation(0, idle, true)

    // 采样一整段循环动画，记录每帧骨骼包围盒的并集
    view = measureView(idle)
    // 采样后把骨架与动画状态复位，从第 0 帧开始正常播放
    skeleton.setToSetupPose()
    animState.clearTracks()
    animState.setAnimation(0, idle, true)

    if (props.blink && names.includes(props.blink)) {
      const scheduleBlink = () => {
        if (disposed || !animState) return
        try {
          animState.setAnimation(1, props.blink, false)
          animState.addEmptyAnimation(1, 0.16, 0)
        } catch {
          /* 忽略单次眨眼失败 */
        }
        blinkTimer = window.setTimeout(scheduleBlink, 3200 + Math.random() * 2800)
      }
      blinkTimer = window.setTimeout(scheduleBlink, 1600 + Math.random() * 1800)
    }

    booted = true
    booting = false
    lastTime = performance.now()
    if (visible) startLoop()
  } catch (err) {
    booting = false
    console.warn('[spine] 动态立绘加载失败，保留静态立绘：', err)
    emit('fail', err)
    teardown()
  }
}

function fitCanvas() {
  const canvas = canvasEl.value
  if (!canvas) return [0, 0, 0]
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  const cssW = canvas.clientWidth
  const cssH = canvas.clientHeight
  if (!cssW || !cssH) return [0, 0, 0]
  const w = Math.max(1, Math.round(cssW * dpr))
  const h = Math.max(1, Math.round(cssH * dpr))
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w
    canvas.height = h
  }
  return [w, h, dpr]
}

function frame(now) {
  if (disposed || !visible || !booted) return
  raf = requestAnimationFrame(frame)
  const [w, h] = fitCanvas()
  if (!w || !h) return
  const dt = Math.min(0.05, (now - lastTime) / 1000)
  lastTime = now

  const box = view || { x: data.x, y: data.y, w: data.width, h: data.height }
  const pad = 1 + props.pad * 2
  const bw = box.w * pad
  const bh = box.h * pad
  const scale = Math.min(w / bw, h / bh) * Math.max(0.2, props.zoom)
  // 宽度受限时上下会有留白；anchor=bottom 时把骨架底边贴到画框底部（只留 pad）
  const slackPx = Math.max(0, h - box.h * scale)
  const anchorShift = props.anchor === 'bottom' ? slackPx / 2 - props.pad * h : 0
  const camera = renderer.camera
  camera.viewportWidth = w
  camera.viewportHeight = h
  camera.zoom = 1 / scale
  camera.position.x = box.x + box.w / 2 + props.shiftX * box.w
  camera.position.y = box.y + box.h / 2 + props.shiftY * box.h + anchorShift / scale
  camera.update()

  gl.viewport(0, 0, w, h)
  gl.clearColor(0, 0, 0, 0)
  gl.clear(gl.COLOR_BUFFER_BIT)

  animState.update(dt)
  animState.apply(skeleton)
  skeleton.updateWorldTransform(spine.Physics ? spine.Physics.update : undefined)

  renderer.begin()
  renderer.drawSkeleton(skeleton, false)
  renderer.end()

  if (!ready.value) {
    ready.value = true
    emit('ready')
  }
}

function startLoop() {
  if (raf || !booted || disposed) return
  lastTime = performance.now()
  raf = requestAnimationFrame(frame)
}
function stopLoop() {
  if (raf) cancelAnimationFrame(raf)
  raf = 0
}

function teardown() {
  stopLoop()
  if (blinkTimer) clearTimeout(blinkTimer)
  blinkTimer = 0
  try {
    renderer?.dispose?.()
  } catch {
    /* noop */
  }
  try {
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
  } catch {
    /* noop */
  }
  renderer = null
  ctx = null
  gl = null
  skeleton = null
  animState = null
  data = null
  spine = null
  view = null
  booted = false
}

onMounted(() => {
  const el = host.value
  if (!el) return
  if (typeof IntersectionObserver !== 'undefined') {
    io = new IntersectionObserver(
      (entries) => {
        visible = entries.some((e) => e.isIntersecting)
        if (visible) {
          if (!booted) boot()
          else startLoop()
        } else {
          stopLoop()
        }
      },
      { threshold: 0.04, rootMargin: '240px 0px' },
    )
    io.observe(el)
  } else {
    visible = true
    boot()
  }
  if (typeof ResizeObserver !== 'undefined') {
    ro = new ResizeObserver(() => {
      if (booted && visible) fitCanvas()
    })
    ro.observe(el)
  }
})

onBeforeUnmount(() => {
  disposed = true
  io?.disconnect()
  ro?.disconnect()
  io = null
  ro = null
  teardown()
})
</script>

<template>
  <div ref="host" class="spine-stage" :class="{ 'is-ready': ready }" role="img" :aria-label="label">
    <canvas ref="canvasEl" aria-hidden="true"></canvas>
  </div>
</template>

<style scoped>
.spine-stage {
  position: relative;
  opacity: 0;
  transition: opacity 0.55s ease;
  pointer-events: none;
}
.spine-stage.is-ready {
  opacity: 1;
}
canvas {
  display: block;
  width: 100%;
  height: 100%;
}
</style>
