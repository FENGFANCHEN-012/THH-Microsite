// Text + arrow of the "Read story" and "View all stories" links, underlined as one piece.
// Thin arrow, as on the other pages (UX QA 2026-12-30); drawn as SVG so every device shows the same
// one. It takes the colour of the text.
export function StoryLinkLabel({children}: {children: string}) {
  return (
    <span className="story-link-label">
      {children}
      <svg viewBox="0 0 20 20" aria-hidden="true">
        <path d="M3.2 16.8 16.8 3.2 M11.4 3.2 H16.8 V8.6" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  )
}
