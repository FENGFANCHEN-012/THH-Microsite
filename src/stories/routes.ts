// Paths of the "40 stories" section.
export const STORIES_PATH = '/stories'
// The Basic story template (Figma Make "Basic template"). Every story card links here
// until real story pages (e.g. Jason's) are built from it.
export const STORY_TEMPLATE_PATH = '/stories/basic-template'
// Story pages that are built. A card whose storyPage is listed here links to it.
// The template is an internal preview (Amber: it must not be public), so on the live
// site unbuilt stories get no link; in local dev (npm run dev) they still open the template.
export const TEMPLATE_PREVIEW = import.meta.env.DEV
export const JASON_PATH = '/stories/jason-gwee'
export const BUILT_STORY_PATHS = new Set([JASON_PATH])
export const storyHref = (storyPage?: string): string | undefined =>
  !storyPage ? undefined : BUILT_STORY_PATHS.has(storyPage) ? storyPage : TEMPLATE_PREVIEW ? STORY_TEMPLATE_PATH : undefined
