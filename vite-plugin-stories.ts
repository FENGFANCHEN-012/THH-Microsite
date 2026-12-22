// Checks src/content/stories/*.json. A live build stops when a story breaks a rule or a photo is
// missing, so a half-finished story can never go online, and drafts are left out of the files
// visitors download, photos included. The preview (dev server) only warns here; stories.ts shows the problem on screen.
import fs from 'node:fs'
import path from 'node:path'
import type {Plugin} from 'vite'
import {storyPhotos, validateStory, type StoryFile} from './src/content/validateStory.ts'

const DIR = path.resolve(import.meta.dirname, 'src/content/stories')
const PUBLIC = path.resolve(import.meta.dirname, 'public')
const MAX_PHOTO_MB = 3
// The entry in a photo's hidden data that points to its GPS position (both byte orders).
const GPS = [Buffer.from('8825000400000001', 'hex'), Buffer.from('2588040001000000', 'hex')]

const storyFiles = () => fs.readdirSync(DIR).filter(f => f.endsWith('.json') && !f.startsWith('_'))
const readStory = (name: string): StoryFile => JSON.parse(fs.readFileSync(path.join(DIR, name), 'utf8'))

function checkStories(): string[] {
  const names = storyFiles()
  return names.flatMap(name => {
    const slug = name.replace('.json', '')
    let story: StoryFile
    try { story = readStory(name) } catch (e) { return [`${name}: not valid JSON (${(e as Error).message})`] }
    const errors = validateStory(slug, story)
    if (!errors.length) {
      for (const {file} of storyPhotos(story)) {
        const photo = path.join(PUBLIC, file)
        if (!fs.existsSync(photo)) errors.push(`photo not found: public${file}`)
        else {
          const bytes = fs.readFileSync(photo)
          if (bytes.length > MAX_PHOTO_MB * 1024 * 1024) errors.push(`photo is larger than ${MAX_PHOTO_MB} MB: public${file}`)
          if (GPS.some(tag => bytes.includes(tag))) errors.push(`photo contains the GPS location where it was taken, remove it first: public${file}`)
        }
      }
      for (const slug of story.related ?? []) if (!names.includes(`${slug}.json`)) errors.push(`related story not found: ${slug}`)
    }
    return errors.map(error => `${name}: ${error}`)
  })
}

export default function storiesPlugin(): Plugin {
  let building = false
  return {
    name: 'thh-stories',
    enforce: 'pre',
    configResolved(config) { building = config.command === 'build' },
    buildStart() {
      const errors = checkStories()
      if (!errors.length) return
      const message = `Story files need fixing:\n- ${errors.join('\n- ')}`
      if (building) this.error(message)
      else this.warn(message)
    },
    load(id) {
      const file = path.resolve(id.split('?')[0])
      if (!building || path.dirname(file) !== DIR || !file.endsWith('.json')) return null
      return readStory(path.basename(file)).status === 'published' ? null : 'null'
    },
    // public/ is copied as it is, so take out the photos that only drafts use.
    writeBundle({dir}) {
      const all = storyFiles().map(readStory)
      const files = (status: StoryFile['status']) => new Set(all.filter(s => s.status === status).flatMap(s => storyPhotos(s).map(p => p.file)))
      const live = files('published')
      for (const file of files('draft')) if (dir && file.startsWith('/media/stories/') && !live.has(file)) fs.rmSync(path.join(dir, file), {force: true})
    },
  }
}
