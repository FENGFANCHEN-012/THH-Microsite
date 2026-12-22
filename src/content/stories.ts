// All stories of the "40 stories" section, read from src/content/stories/*.json.
// Adding a file there is all it takes: the listing card, the page at /stories/<file name> and the
// "More lives, more stories" strips are built from it. Files starting with _ are ignored.
import {validateStory, type StoryFile} from './validateStory'

export type Story = StoryFile & {slug: string}

const files = import.meta.glob<StoryFile | null>(['./stories/*.json', '!./stories/_*.json'], {eager: true, import: 'default'})

const loaded = Object.entries(files)
  .filter((entry): entry is [string, StoryFile] => entry[1] !== null) // the build blanks drafts
  .map(([path, file]) => ({...file, slug: path.split('/').pop()!.replace('.json', '')}))

const problems = loaded.flatMap(story => {
  const {slug, ...file} = story
  return validateStory(slug, file).map(error => `${slug}.json: ${error}`)
})
// Preview: say exactly what to fix. (The live build already refuses invalid files.)
if (import.meta.env.DEV && problems.length) throw new Error(`Story files need fixing:\n- ${problems.join('\n- ')}`)

export const stories: Story[] = loaded
  .filter(story => import.meta.env.DEV || story.status === 'published')
  .sort((a, b) => (a.order ?? Infinity) - (b.order ?? Infinity) || a.name.localeCompare(b.name))

export const storyPath = (slug: string) => `/stories/${slug}`
export const findStory = (path: string) => stories.find(story => storyPath(story.slug) === path)

// The stories named in `related`, topped up with the ones that follow on the listing.
export function relatedStories(story: Story): Story[] {
  const at = stories.indexOf(story)
  const following = [...stories.slice(at + 1), ...stories.slice(0, at)]
  const chosen = (story.related ?? []).map(slug => following.find(s => s.slug === slug)).filter((s): s is Story => !!s)
  return [...new Set([...chosen, ...following])].slice(0, 3)
}
