// 批量把图片压成 WebP，删除原图。用法：
//   node scripts/to-webp.mjs [目录] [最大宽度]
import sharp from 'sharp'
import { readdir, stat, unlink } from 'node:fs/promises'
import path from 'node:path'

const dir = process.argv[2] || 'public/assets/chars'
const maxW = Number(process.argv[3] || 1200)

const files = (await readdir(dir)).filter((f) => /\.(png|jpe?g)$/i.test(f))
for (const f of files) {
  const src = path.join(dir, f)
  const out = src.replace(/\.(png|jpe?g)$/i, '.webp')
  try {
    const info = await sharp(src)
      .resize({ width: maxW, withoutEnlargement: true })
      .webp({ quality: 82 })
      .toFile(out)
    const before = (await stat(src)).size
    await unlink(src)
    console.log(
      `${f} -> ${path.basename(out)}  ${(before / 1024).toFixed(0)}KB -> ${(info.size / 1024).toFixed(0)}KB  (${info.width}x${info.height})`,
    )
  } catch (e) {
    console.log('FAIL', f, e.message)
  }
}
