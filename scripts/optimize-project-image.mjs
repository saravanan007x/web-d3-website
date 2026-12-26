import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const [source, output] = process.argv.slice(2)
if (!source || !output?.endsWith('.webp')) {
  console.error('Usage: node scripts/optimize-project-image.mjs <source-image> <output.webp>')
  process.exit(1)
}
await mkdir(path.dirname(output), { recursive: true })
await sharp(source).webp({ quality: 90, effort: 6, smartSubsample: true }).toFile(output)
console.log(`Saved ${output}`)
