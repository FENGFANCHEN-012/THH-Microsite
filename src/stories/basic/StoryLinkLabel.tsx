// Text + arrow of the "Read story" and "View all stories" links, underlined as one piece.
// The arrow is the file supplied with the UX QA of 2026-12-27; it takes the colour of the text.
export function StoryLinkLabel({children}: {children: string}) {
  return (
    <span className="story-link-label">
      {children}
      <svg viewBox="0 0 20 20" aria-hidden="true">
        <path d="M4.6 15.4 14.9 5.1 M8.35 5.1 H14.9 V11.65" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  )
}
