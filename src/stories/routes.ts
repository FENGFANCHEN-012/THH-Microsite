// Paths of the "40 stories" section.
export const STORIES_PATH = '/stories'
// "← All stories" / "View all stories" land on the listing's "Explore more stories" section,
// not the top of the page (Story Listing handoff, Dec 2026).
export const STORY_LISTING_HREF = `${STORIES_PATH}#story-listing`
// The Basic story template (Figma Make "Master Template"). In the Make it is only reachable from
// the reviewers' page switcher, and Amber asked that it not be public, so it stays dev-only:
// on the live site unbuilt stories get no link; in local dev (npm run dev) they open the template.
export const STORY_TEMPLATE_PATH = '/stories/basic-template'
export const TEMPLATE_PREVIEW = import.meta.env.DEV
export const JASON_PATH = '/stories/jason-gwee'
export const LEE_PATH = '/stories/lee-cheng-loh'
export const CLEMENT_PATH = '/stories/clement-neo'
export const BOBBY_PATH = '/stories/bobby-cheong'
// Story pages that are built. A card whose storyPage is listed here links to it.
export const BUILT_STORY_PATHS = new Set([JASON_PATH, LEE_PATH, CLEMENT_PATH, BOBBY_PATH])
export const storyHref = (storyPage?: string): string | undefined =>
  !storyPage ? undefined : BUILT_STORY_PATHS.has(storyPage) ? storyPage : TEMPLATE_PREVIEW ? STORY_TEMPLATE_PATH : undefined
