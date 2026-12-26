
import sharp from 'sharp'
import { readdir } from 'node:fs/promises'
import path from 'node:path'

const imageDirectory = './src/assets/images'

async function getImages(directory) {
  const entries = await readdir(directory, { withFileTypes: true })

  const files = await Promise.all(
    entries.map(async (entry) => {
      const fullPath = path.join(directory, entry.name)

      if (entry.isDirectory()) {
        return getImages(fullPath)
      }

      if (/\.(jpe?g|png|webp)$/i.test(entry.name)) {
        return [fullPath]
      }

      return []
    }),
  )

  return files.flat()
}

const images = await getImages(imageDirectory)

for (const file of images) {
  const metadata = await sharp(file).metadata()

  console.log(
    `${file}: ${metadata.width} x ${metadata.height}`,
  )
}
