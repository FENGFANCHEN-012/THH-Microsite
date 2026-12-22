// Paths of the "40 stories" section. The page of one story is /stories/<file name>, see
// src/content/stories.ts.
export const STORIES_PATH = '/stories'
// "← All stories" / "View all stories" land on the listing's "Explore more stories" section,
// not the top of the page (Story Listing handoff, Dec 2026).
export const STORY_LISTING_HREF = `${STORIES_PATH}#story-listing`
// The design's Master Template with placeholder text. Amber asked that it not be public, so it only
// opens in local dev (npm run dev).
export const STORY_TEMPLATE_PATH = '/stories/basic-template'
export const TEMPLATE_PREVIEW = import.meta.env.DEV
