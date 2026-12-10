// Paths of the "40 stories" section.
export const STORIES_PATH = '/stories'
// The Basic story template (Figma Make "Basic template"). Every story card links here
// until real story pages (e.g. Jason's) are built from it.
export const STORY_TEMPLATE_PATH = '/stories/basic-template'
// Story pages that are built. A card whose storyPage is listed here links to it;
// other published cards still open the template until their page is built.
export const JASON_PATH = '/stories/jason-gwee'
export const BUILT_STORY_PATHS = new Set([JASON_PATH])
export const storyHref = (storyPage?: string) => storyPage && BUILT_STORY_PATHS.has(storyPage) ? storyPage : STORY_TEMPLATE_PATH
