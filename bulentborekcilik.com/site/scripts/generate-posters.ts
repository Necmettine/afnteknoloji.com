// Gives every video in the media library a poster: its frame at 0:01, shown until the video can
// play, so a page never waits on a video download. Skips videos that already have one.
//   npx payload run scripts/generate-posters.ts          (needs ffmpeg on PATH)
import 'dotenv/config'

import { execFileSync } from 'node:child_process'
import { copyFileSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { getPayload } from 'payload'

import config from '../src/payload.config'

const payload = await getPayload({ config })
const work = mkdtempSync(path.join(tmpdir(), 'posters-'))

const videos = await payload.find({
  collection: 'media',
  where: { mimeType: { like: 'video/' } },
  limit: 500,
  depth: 0,
})

let made = 0
for (const video of videos.docs) {
  if (video.poster) continue
  const name = path.parse(video.filename ?? `video-${video.id}`).name
  const input = path.join(work, `${video.id}.mp4`)
  const output = path.join(work, `${name}-poster.jpg`)

  // Blob in production (absolute URL); the local disk (staticDir "media") in development.
  if (video.url?.startsWith('http')) {
    const res = await fetch(video.url)
    if (!res.ok) throw new Error(`download failed ${res.status}: ${video.url}`)
    writeFileSync(input, Buffer.from(await res.arrayBuffer()))
  } else {
    copyFileSync(path.resolve('media', video.filename!), input)
  }

  // The frame at 0:01, like a YouTube thumbnail (0:00 is often black or a fade); clips shorter
  // than that fall back to the first frame. At most 1920 wide: the collection makes the smaller sizes.
  const grab = (at: string) =>
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-ss', at, '-i', input, '-frames:v', '1', '-vf', "scale='min(1920,iw)':-2", '-q:v', '3', output])
  try {
    grab('1')
  } catch {
    grab('0')
  }

  const poster = await payload.create({
    collection: 'media',
    data: { alt: video.alt ?? null, folder: (video as any).folder ?? null } as any,
    filePath: output,
  })
  await payload.update({ collection: 'media', id: video.id, data: { poster: poster.id } as any })
  made++
  console.log(`poster ${poster.filename} -> ${video.filename}`)
}

rmSync(work, { recursive: true, force: true })
console.log(`done: ${made} poster(s), ${videos.totalDocs} video(s)`)
process.exit(0)
