# Rules for AI tools working on this site (Lovable, Claude, others)

This is the live 40th anniversary site of The Helping Hand (THH). The people asking you for changes
are THH staff, not programmers. Most requests are "add a story". The design is finished and approved.

## What you may change

| Request | Files you may touch |
| --- | --- |
| Add, correct, publish, hide or delete a story | `src/content/stories/<name>.json` and photos in `public/media/stories/` |
| Anything else | Nothing yet. Say what you would change and ask first |

A new story needs one JSON file and its photo, nothing else. The listing card, the filter, the page
at `/stories/<name>` and the "More lives, more stories" strip are made from that file. Do not create
a page, component, route or style for a person.

## Never

- Never change colours, fonts, sizes, spacing, layout, animation, components or CSS for a story.
- Never write, shorten, translate, correct or "improve" a person's story, quote or name. Copy the
  text exactly as given. If something is too long or looks like a typing mistake, ask.
- Never invent missing details (day count, dates, quotes, category). Ask.
- Never generate, retouch or replace a person's photo with AI. Resizing and cropping are fine.
- Never set `"status": "published"` unless the user clearly asks to publish that story by name.
- Never weaken the checks in `src/content/validateStory.ts` or `vite-plugin-stories.ts` to make a
  story pass. Fix the story file, or ask.
- Never touch the other stories while working on one.

## Add a story

1. Copy `src/content/stories/_template.json` to `src/content/stories/<name>.json`. The file name is
   the person's name in lower case with dashes (`tan-ah-kow.json`) and becomes the web address.
2. Save the photo as `public/media/stories/<name>.jpg` (or `.webp`, `.png`). Longest side 2000 px at
   most, under 3 MB, with location and camera data removed. If you cannot save an attached photo into
   the project, say so and ask the user to upload it to that folder. Never use a stand-in photo.
3. Fill in the file:

| Field | Meaning |
| --- | --- |
| `status` | `"draft"` for every new story |
| `name` | Name on the page and the cards |
| `daysFree` | Days drug-free, a whole number without commas. It is fixed and does not count up |
| `categories` | One or more of: `New Beginnings`, `Family & Relationships`, `Work & Purpose`, `Community & Belonging`, `Looking Forward`. `[]` only if the user says the story has no category (it is then under All Stories only) |
| `description` | One line, 120 characters at most |
| `photo` | `file` (starts with `/media/stories/`), `alt` (what the photo shows), `focus` |
| `content` | The story, in order. Block types below |
| `order` | Leave out. New stories then appear after the existing ones |
| `related` | Leave out. Three other stories are picked automatically |

Optional, only when the user asks: `fullName`, `title` (browser tab), `heroDescription` and
`listingDescription` (a different line on the big photo or on the listing card), and
`photo.phoneFocus` / `photo.cardFocus`. A photo block also takes `phoneFocus`.

Blocks in `content`:

- `{"type": "text", "text": "..."}`: one paragraph. One block for each paragraph.
- `{"type": "heading", "text": "..."}`: only if the user gave a heading.
- `{"type": "quote", "text": "..."}`: large blue quote, 240 characters at most, without quote marks.
- `{"type": "photo", "file": "...", "alt": "...", "focus": "50% 25%"}`
- `{"type": "gallery", "photos": [...]}`: 2 or 4 photos side by side, portrait-shaped.

Usual order: quote (if there is one), two paragraphs, photo, the other paragraphs. If there is only
one photo, use it both at the top and inside the story.

4. `focus` is the point that stays visible when a photo is cropped: `"across% down%"`. Put it on the
   face. If the head is cut off, lower the second number; do not change CSS.
5. Run `npm run build`. It lists every problem in plain words. Fix the file until it passes.
6. Tell the user: the preview address, that it is a draft, and anything you were unsure about.

## Publish or hide a story

Change only `status` to `"published"` or `"draft"`. Remind the user that the live site changes only
after they press Publish in Lovable. Drafts show in the preview and are left out of the live site.

## Delete a story

Only when the user asks to delete that story by name. Delete its JSON file, its photos if no other
story uses them, and its name from the `related` list of other stories. Then run `npm run build`.

## The design (for reference; do not change)

The values live at the top of `src/stories/stories.css`. Use these if THH approves a new element.

| Item | Value |
| --- | --- |
| Text | `#282828` |
| Blue (links, quotes) | `#31599E` |
| Light blue background | `#EAF0F9` |
| White background | `#FFFFFF` |
| Headings, names, numbers, quotes | Arial, bold |
| All other text | Arial, regular |
| Heading sizes (size/line) | 72/96, 56/72, 48/64, 32/48, 18/32 px |
| Text sizes (size/line) | 18/26, 16/24, 14/22, 12/20 px |
| Spacing steps | 4 8 12 16 20 24 32 40 48 64 72 80 120 128 px |
| Side margin on phones | 24 px |

## Technical notes

- React 19, Vite, TypeScript, Tailwind CSS 4. `npm run dev`, `npm run build`.
- `vite.config.ts` must keep `vite-plugin-stories.ts`. It stops a build with a broken story and keeps
  drafts and their photos out of the live files.
- The site must be served from the root of a domain, with unknown paths returning `index.html`.
- Moses (featured on the listing) has no page until THH approves his full text. Do not write one. When
  `moses-arulandu.json` is published, "Read story" on his card becomes a link by itself; until
  then it is shown but cannot be clicked.
- A category button is hidden on the listing until a published story uses that category.
