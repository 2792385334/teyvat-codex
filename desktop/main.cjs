// 提瓦特 · 七国志 —— Electron 桌面壳
// 只做三件事：用自定义协议 app://teyvat 托管 dist 里的静态产物（保留 Vue Router history 模式与档案深链）、
// 记忆窗口位置/大小与上次浏览的页面、拦掉外部跳转（交给系统浏览器）。
const { app, BrowserWindow, Menu, protocol, net, shell, screen, session } = require('electron')
const path = require('node:path')
const fs = require('node:fs')
const { pathToFileURL } = require('node:url')

const APP_ROOT = path.join(__dirname, '..')
const DIST = path.join(APP_ROOT, 'dist')
const SCHEME = 'app'
const HOST = 'teyvat'
const ORIGIN = `${SCHEME}://${HOST}`
const APP_TITLE = '提瓦特 · 七国志'
const ALLOW_DEVTOOLS = !app.isPackaged || process.argv.includes('--devtools')
const DEV = process.argv.includes('--dev')

// 必须与 dist 里的资源路径前缀一致：Vite 默认 base 为 '/'，所以用 host 根路径托管
protocol.registerSchemesAsPrivileged([
  {
    scheme: SCHEME,
    privileges: {
      standard: true,
      secure: true,
      supportFetchAPI: true,
      corsEnabled: true,
      stream: true,
    },
  },
])

let mainWindow = null
let saveTimer = 0

function stateFile() {
  return path.join(app.getPath('userData'), 'window-state.json')
}

function loadState() {
  try {
    const raw = JSON.parse(fs.readFileSync(stateFile(), 'utf8'))
    return raw && typeof raw === 'object' ? raw : {}
  } catch {
    return {}
  }
}

function saveState(patch) {
  try {
    const next = { ...loadState(), ...patch }
    fs.mkdirSync(app.getPath('userData'), { recursive: true })
    fs.writeFileSync(stateFile(), JSON.stringify(next))
  } catch {
    /* 忽略写入失败（只读磁盘等） */
  }
}

function visibleOnSomeDisplay(bounds) {
  if (!bounds) return false
  return screen.getAllDisplays().some((d) => {
    const a = d.workArea
    return (
      bounds.x < a.x + a.width - 80 &&
      bounds.x + bounds.width > a.x + 80 &&
      bounds.y < a.y + a.height - 80 &&
      bounds.y + bounds.height > a.y + 80
    )
  })
}

function scheduleSave() {
  if (saveTimer) clearTimeout(saveTimer)
  saveTimer = setTimeout(() => {
    saveTimer = 0
    rememberWindow()
  }, 350)
}

function rememberWindow() {
  if (!mainWindow || mainWindow.isDestroyed()) return
  const maximized = mainWindow.isMaximized()
  const fullscreen = mainWindow.isFullScreen()
  const bounds = maximized || fullscreen ? mainWindow.getNormalBounds() : mainWindow.getBounds()
  let lastPath = ''
  try {
    const u = new URL(mainWindow.webContents.getURL())
    if (u.protocol === `${SCHEME}:` && u.host === HOST) lastPath = u.pathname + u.search + u.hash
  } catch {
    /* 还没加载页面 */
  }
  saveState({ bounds, maximized, fullscreen, lastPath: lastPath || '/world' })
}

function registerProtocol() {
  protocol.handle(SCHEME, async (request) => {
    let url
    try {
      url = new URL(request.url)
    } catch {
      return new Response('Bad request', { status: 400 })
    }
    if (url.host !== HOST) return new Response('Not found', { status: 404 })

    let rel = decodeURIComponent(url.pathname)
    if (rel === '/' || rel === '') rel = '/index.html'
    // 规范化并挡住目录穿越
    const target = path.normalize(path.join(DIST, rel))
    if (target !== DIST && !target.startsWith(DIST + path.sep)) {
      return new Response('Forbidden', { status: 403 })
    }

    let file = target
    let stat = null
    try {
      stat = fs.statSync(file)
    } catch {
      stat = null
    }
    if (!stat || stat.isDirectory()) {
      // 无扩展名的路径视为前端路由（/liyue、/world …），回退到 index.html
      if (path.extname(rel) === '') file = path.join(DIST, 'index.html')
      else return new Response('Not found', { status: 404 })
    }
    try {
      return await net.fetch(pathToFileURL(file).toString(), { bypassCustomProtocolHandlers: true })
    } catch {
      return new Response('Not found', { status: 404 })
    }
  })
}

function isAppUrl(raw) {
  try {
    const u = new URL(raw)
    return u.protocol === `${SCHEME}:` && u.host === HOST
  } catch {
    return false
  }
}

function openExternal(raw) {
  try {
    const u = new URL(raw)
    if (u.protocol === 'https:' || u.protocol === 'http:') shell.openExternal(raw)
  } catch {
    /* 非 http(s) 一律不打开 */
  }
}

function createWindow() {
  const state = loadState()
  const bounds = visibleOnSomeDisplay(state.bounds)
    ? state.bounds
    : { width: 1440, height: 900 }

  const iconPath = path.join(APP_ROOT, 'build', 'icon.ico')
  mainWindow = new BrowserWindow({
    ...bounds,
    minWidth: 960,
    minHeight: 640,
    show: false,
    title: APP_TITLE,
    backgroundColor: '#0a0e13',
    icon: fs.existsSync(iconPath) ? iconPath : undefined,
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      spellcheck: false,
      backgroundThrottling: false,
    },
  })

  if (state.maximized) mainWindow.maximize()
  if (state.fullscreen) mainWindow.setFullScreen(true)

  mainWindow.once('ready-to-show', () => {
    mainWindow.show()
  })
  mainWindow.on('resize', scheduleSave)
  mainWindow.on('move', scheduleSave)
  mainWindow.on('maximize', scheduleSave)
  mainWindow.on('unmaximize', scheduleSave)
  mainWindow.on('enter-full-screen', scheduleSave)
  mainWindow.on('leave-full-screen', scheduleSave)
  mainWindow.on('close', () => {
    rememberWindow()
  })
  mainWindow.on('closed', () => {
    mainWindow = null
  })

  // 阻止页面自己开新窗口：http(s) 交给系统浏览器，其余拒绝
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    openExternal(url)
    return { action: 'deny' }
  })
  mainWindow.webContents.on('will-navigate', (event, url) => {
    if (!isAppUrl(url)) {
      event.preventDefault()
      openExternal(url)
    }
  })
  // 拒绝除了全屏之外的所有权限请求（摄像头、通知、地理位置等都用不到）
  mainWindow.webContents.session.setPermissionRequestHandler((_wc, permission, callback) => {
    callback(permission === 'fullscreen')
  })

  // 无系统菜单栏下的几个快捷键：F11 全屏、F5 刷新（仅调试）、F12 开发者工具（仅调试 / --devtools）
  mainWindow.webContents.on('before-input-event', (event, input) => {
    if (input.type !== 'keyDown') return
    const key = input.key
    if (key === 'F11') {
      mainWindow.setFullScreen(!mainWindow.isFullScreen())
      event.preventDefault()
      return
    }
    if (ALLOW_DEVTOOLS && key === 'F12') {
      mainWindow.webContents.toggleDevTools()
      event.preventDefault()
      return
    }
    if (ALLOW_DEVTOOLS && key === 'F5') {
      mainWindow.webContents.reload()
      event.preventDefault()
    }
  })

  // 页面导航 / hash 变化（切国家、开关档案详情）时也落一次状态：即使窗口被强制结束也不丢「上次页面」
  mainWindow.webContents.on('did-navigate', scheduleSave)
  mainWindow.webContents.on('did-navigate-in-page', scheduleSave)

  const startPath =
    typeof state.lastPath === 'string' && state.lastPath.startsWith('/') && !state.lastPath.startsWith('//')
      ? state.lastPath
      : '/world'

  if (DEV) {
    mainWindow.loadURL(process.env.TEYVAT_DEV_URL || 'http://127.0.0.1:5173/world')
  } else {
    mainWindow.loadURL(`${ORIGIN}${startPath}`)
  }
}

if (!app.requestSingleInstanceLock()) {
  app.quit()
} else {
  app.on('second-instance', () => {
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore()
      mainWindow.focus()
    }
  })

  app.whenReady().then(() => {
    app.setAppUserModelId('com.teyvat.codex')
    Menu.setApplicationMenu(null)
    session.defaultSession.setPermissionCheckHandler((_wc, permission) => permission === 'fullscreen')
    registerProtocol()
    createWindow()

    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) createWindow()
    })
  })

  app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit()
  })
}
