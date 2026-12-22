import fs from "node:fs/promises"
import path from "node:path"
import sharp from "sharp"

// Full-size chapter images, opened when a reader clicks an illustration.
const DIR = path.resolve("src/content/chapters/images")

export async function getStaticPaths() {
  return (await fs.readdir(DIR))
    .filter(f => f.endsWith(".jpg"))
    .map(file => ({ params: { file } }))
}

export async function GET({ params }: { params: { file: string } }) {
  const jpg = await sharp(path.join(DIR, params.file))
    .rotate()
    .jpeg({ quality: 80, progressive: true })
    .toBuffer()
  return new Response(new Uint8Array(jpg))
}
