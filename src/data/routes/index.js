// 七国路线配置的聚合出口：按国家 slug 取各自的路线数据
import { mondstadtRoute } from './mondstadt.js'
import { liyueRoute } from './liyue.js'
import { inazumaRoute } from './inazuma.js'
import { sumeruRoute } from './sumeru.js'
import { fontaineRoute } from './fontaine.js'
import { natlanRoute } from './natlan.js'
import { snezhnayaRoute } from './snezhnaya.js'

export const regionRoutes = {
  mondstadt: mondstadtRoute,
  liyue: liyueRoute,
  inazuma: inazumaRoute,
  sumeru: sumeruRoute,
  fontaine: fontaineRoute,
  natlan: natlanRoute,
  snezhnaya: snezhnayaRoute,
}
