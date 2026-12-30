// Text + arrow of the "Read story" and "View all stories" links, underlined as one piece.
// The arrow is the same "↗" character that the home, timeline and donor pages use (UX QA 2026-12-30).
export function StoryLinkLabel({children}: {children: string}) {
  return (
    <span className="story-link-label">
      {children} <i aria-hidden="true">↗</i>
    </span>
  )
}
