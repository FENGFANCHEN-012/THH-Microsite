// The rules every story file must follow. Used twice: by the build (vite-plugin-stories.ts, which
// also checks that the photos exist) and by the site itself in preview (stories.ts).
export const CATEGORIES = ['New Beginnings', 'Family & Relationships', 'Work & Purpose', 'Community & Belonging', 'Looking Forward'] as const
export type Category = typeof CATEGORIES[number]

// file: path under public/, e.g. /media/stories/tan-ah-kow.jpg
// focus: the point that must stay visible when the photo is cropped, "across% down%"
export type StoryPhoto = {file: string; alt: string; focus?: string}
export type StoryBlock =
  | {type: 'text'; text: string}
  | {type: 'heading'; text: string}
  | {type: 'quote'; text: string}
  | ({type: 'photo'; phoneFocus?: string} & StoryPhoto)
  | {type: 'gallery'; photos: StoryPhoto[]}

export type StoryFile = {
  status: 'draft' | 'published' // drafts show in preview only and are left out of the live site
  order?: number // position on the listing; stories without one come last, A to Z
  name: string
  fullName?: string // shown on the story page and listing card when it differs from name
  title?: string // browser tab title
  daysFree: number // fixed number, typed in by hand
  categories: Category[]
  description: string // one line for the cards
  heroDescription?: string // one line on the big photo, when it differs from description
  listingDescription?: string // one line on the listing card, when it differs from description
  photo: StoryPhoto & {phoneFocus?: string; cardFocus?: string}
  related?: string[] // up to 3 file names without .json; picked automatically when missing
  content: StoryBlock[]
}

const LIMITS = {name: 40, fullName: 40, title: 45, description: 120, heroDescription: 120, listingDescription: 120, quote: 240, alt: 160}
const FOCUS = /^\d{1,3}% \d{1,3}%$/
const PHOTO = /^\/media\/[\w/-]+\.(webp|jpg|jpeg|png)$/

export function storyPhotos(story: StoryFile): StoryPhoto[] {
  return [story.photo, ...story.content.flatMap(b => b.type === 'photo' ? [b] : b.type === 'gallery' ? b.photos : [])]
}

export function validateStory(slug: string, input: unknown): string[] {
  const errors: string[] = []
  const s = (input ?? {}) as Partial<StoryFile>
  const text = (where: string, value: unknown, max?: number) => {
    if (typeof value !== 'string' || !value.trim()) errors.push(`${where} is missing`)
    else if (max && value.length > max) errors.push(`${where} has ${value.length} characters, the limit is ${max}`)
  }
  const photo = (where: string, p: Partial<StoryPhoto> | undefined) => {
    if (!p || typeof p !== 'object') { errors.push(`${where} is missing`); return }
    if (typeof p.file !== 'string' || !PHOTO.test(p.file)) errors.push(`${where}: file must look like /media/stories/name.jpg (letters, numbers and dashes only)`)
    text(`${where}: alt`, p.alt, LIMITS.alt)
    for (const key of ['focus', 'phoneFocus', 'cardFocus'] as const) {
      const value = (p as Record<string, unknown>)[key]
      if (value !== undefined && !(typeof value === 'string' && FOCUS.test(value))) errors.push(`${where}: ${key} must look like "50% 25%"`)
    }
  }

  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) errors.push('the file name must be lower-case words joined by dashes, e.g. tan-ah-kow.json')
  if (slug === 'basic-template') errors.push('the name basic-template is reserved')
  if (s.status !== 'draft' && s.status !== 'published') errors.push('status must be "draft" or "published"')
  text('name', s.name, LIMITS.name)
  text('description', s.description, LIMITS.description)
  for (const key of ['fullName', 'title', 'heroDescription', 'listingDescription'] as const) if (s[key] !== undefined) text(key, s[key], LIMITS[key])
  if (!Number.isInteger(s.daysFree) || s.daysFree! < 1) errors.push('daysFree must be a whole number, e.g. 1200')
  if (s.order !== undefined && typeof s.order !== 'number') errors.push('order must be a number')
  // An empty list is allowed: the story is then shown under "All Stories" only.
  if (!Array.isArray(s.categories)) errors.push('categories must be a list; use [] for a story that is only under All Stories')
  else for (const c of s.categories) if (!CATEGORIES.includes(c)) errors.push(`category "${c}" does not exist; use one of: ${CATEGORIES.join(', ')}`)
  if (s.related !== undefined && (!Array.isArray(s.related) || s.related.length > 3)) errors.push('related must be a list of at most 3 stories')
  photo('photo', s.photo)

  if (!Array.isArray(s.content) || !s.content.some(b => b?.type === 'text')) errors.push('content needs at least one text block')
  else s.content.forEach((b, i) => {
    const where = `content block ${i + 1}`
    switch (b?.type) {
      case 'text': case 'heading': text(where, b.text); break
      case 'quote': text(`${where} (quote)`, b.text, LIMITS.quote); break
      case 'photo': photo(`${where} (photo)`, b); break
      case 'gallery':
        if (!Array.isArray(b.photos) || (b.photos.length !== 2 && b.photos.length !== 4)) errors.push(`${where} (gallery) needs 2 or 4 photos`)
        else b.photos.forEach((p, n) => photo(`${where} (gallery), photo ${n + 1}`, p))
        break
      default: errors.push(`${where}: type must be text, heading, quote, photo or gallery`)
    }
  })
  if (JSON.stringify(input ?? null).includes('REPLACE')) errors.push('some template text marked REPLACE has not been filled in')
  return errors
}
