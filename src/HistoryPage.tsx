import { useEffect, useRef, useState } from "react"
import "./timeline.css"

const YEARS = ["1987", "1988", "1990", "1995", "1997", "2006", "2010", "2015", "2024", "2025", "2027"]

// Copy and photos from the Figma Timeline frame (959:16358, Dec 2026 version).
// Photos in /media/timeline are 1x crops of the Figma export; swap in 2x originals when THH supplies them.
// 1997 and 2027 are full-bleed photo panels (original photos from Figma, shown at 25% opacity).
const MILESTONES = [
  {
    year: "1987",
    eyebrow: "The first chapter",
    title: "A beginning takes shape.",
    copy: "Chancery Lane - Where it all began",
    image: "/media/timeline/1987.webp",
    alt: "The first Helping Hand house at Chancery Lane",
  },
  {
    year: "1988",
    eyebrow: "One year on",
    title: "The journey finds its feet.",
    copy: "A quiet moment of early learning, resolve and human connection.",
    image: "/media/timeline/1988.webp",
    alt: "Residents and families gathered in a circle outside the home",
  },
  {
    year: "1990",
    eyebrow: "A new decade",
    title: "Small steps become shared purpose.",
    copy: "A New Home - The Helping Hand @ 819 Upper Serangoon Road",
    image: "/media/timeline/1990.webp",
    alt: "The Helping Hand at 819 Upper Serangoon Road",
  },
  {
    year: "1995",
    eyebrow: "The work continues",
    title: "Change is built one day at a time.",
    copy: "But our focus remains: Our People",
    image: "/media/timeline/1995.webp",
    alt: "Residents seated together at a gathering",
  },
  {
    year: "1997",
    eyebrow: "Ten years",
    title: "A decade carried by many hands.",
    copy: "Through the years, The Helping Hand continues to refine and enhance its four-fold Therapy model - Spiritual, Social, Physical and Work.",
    image: "/media/timeline/1997.webp",
    alt: "Residents playing football at night",
  },
  {
    year: "2006",
    eyebrow: "The story widens",
    title: "New people. New possibilities.",
    copy: "In 2006, The Helping Hand opened its doors to all ex-offenders (expanded beyond ex-drug users.)",
    image: "/media/timeline/2006.webp",
    alt: "The Helping Hand moving truck with residents at work",
  },
  {
    year: "2010",
    eyebrow: "Another decade",
    title: "Experience becomes momentum.",
    copy: "Halfway House Service Model introduced.",
    image: "/media/timeline/2010.webp",
    alt: "Three residents in front of The Helping Hand wall",
  },
  {
    year: "2015",
    eyebrow: "Moving forward",
    title: "The circle of support grows.",
    copy: "In 2015, THH's Vision and Mission was enhanced with Core Values: Honour, Adaptability, Nurture and Devotion to strengthen the community we built over the years.",
    image: "/media/timeline/2015.webp",
    alt: "A worship band leading a service",
  },
  {
    year: "2024",
    eyebrow: "The present chapter",
    title: "Forty years, still moving.",
    copy: "Hands Cafe was launched as the first cafe within a halfway house in Singapore.",
    image: "/media/timeline/2024.webp",
    alt: "The counter of Hands Cafe",
  },
  {
    year: "2025",
    eyebrow: "Forty years",
    title: "A milestone becomes a new beginning.",
    copy: "Thankful for those who have journeyed with us through the years",
    image: "/media/timeline/2025.webp",
    alt: "Residents at a time of thanksgiving service",
  },
  {
    year: "2027",
    eyebrow: "The journey continues",
    title: "The next chapter takes shape.",
    copy: "Together, let's continue to journey with and support one another to restore and transform lives!",
    image: "/media/timeline/2027.webp",
    alt: "Cyclists at the start of the Ride to Restore",
  },
]

function useSectionProgress(ref: React.RefObject<HTMLDivElement | null>) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const update = () => {
      const element = ref.current
      if (!element) return
      const bounds = element.getBoundingClientRect()
      const distance = element.offsetHeight - window.innerHeight
      setProgress(Math.max(0, Math.min(1, -bounds.top / Math.max(distance, 1))))
    }

    update()
    window.addEventListener("scroll", update, { passive: true })
    return () => window.removeEventListener("scroll", update)
  }, [ref])

  return progress
}

function TimelineNavigation({
  activeIndex,
  onSelect,
}: {
  activeIndex: number
  onSelect: (year: string) => void
}) {
  const yearsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = yearsRef.current
    if (!container || container.scrollWidth <= container.clientWidth) return
    const activeYear = container.querySelectorAll<HTMLButtonElement>("button")[activeIndex]
    if (!activeYear) return
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    container.scrollTo({
      left: activeYear.offsetLeft - (container.clientWidth - activeYear.offsetWidth) / 2,
      behavior: reducedMotion ? "auto" : "smooth",
    })
  }, [activeIndex])

  return (
    <nav className="history-timeline__nav" aria-label="Journey timeline">
      <div className="history-timeline__nav-heading">
        <span>Our journey</span>
        <strong>{YEARS[activeIndex]}</strong>
      </div>
      <div className="history-timeline__years" ref={yearsRef}>
        <div className="history-timeline__line" aria-hidden="true">
          <i style={{ height: `${(activeIndex / (YEARS.length - 1)) * 100}%` }} />
        </div>
        {YEARS.map((year, index) => (
          <button
            type="button"
            className={index === activeIndex ? "is-active" : ""}
            aria-current={index === activeIndex ? "step" : undefined}
            onClick={() => onSelect(year)}
            key={year}
          >
            <i aria-hidden="true" />
            <span>{String(index + 1).padStart(2, "0")}</span>
            <strong>{year}</strong>
          </button>
        ))}
      </div>
      <span className="history-timeline__nav-count">{String(activeIndex + 1).padStart(2, "0")} / {YEARS.length}</span>
    </nav>
  )
}

function HistoryIntro() {
  const ref = useRef<HTMLDivElement>(null)
  const progress = useSectionProgress(ref)
  const yearProgress = Math.min(1, Math.max(0, (progress - 0.35) / 0.45))
  const currentYear = Math.round(1987 + (2024 - 1987) * yearProgress)

  return (
    <div className="history-intro" ref={ref}>
      <div className="history-intro__sticky">
        <div className="history-grain" />
        <div className="history-intro__topline">
          <span>The Helping Hand</span>
          <span>IAM40 / Our history</span>
        </div>
        <div className="history-intro__center">
          <div className="history-kicker">From 1987 to today</div>
          {/* Make prototype motion: the two lines drift apart as you scroll, the copy fades in */}
          <div className="history-intro__title" style={{ "--intro-progress": progress } as React.CSSProperties}>
            <span>40 YEARS.</span>
            <span className="history-intro__outline">ONE JOURNEY.</span>
          </div>
          <p className="history-intro__copy" style={{ opacity: Math.min(1, progress * 4) }}>
            Not simply a sequence of dates, but years of people, change, growth, challenges and lives transformed.
          </p>
        </div>
        <div className="history-intro__count" style={{ opacity: yearProgress }}>
          <span>Passing through</span>
          <strong>{currentYear}</strong>
        </div>
        <div className="history-scroll-cue" style={{ opacity: Math.max(0, 1 - progress * 5) }}>
          <span>Enter the journey</span>
          <i />
        </div>
      </div>
    </div>
  )
}

// Figma "timeline" year panels (1440 x 1080): white / light-blue alternate, photo on the right
// except 2006 and 2024 (photo left); 1997 and 2027 ("dark") are full-bleed photo panels.
const PANEL_STYLE: Record<string, { tone: "white" | "light" | "dark"; reverse?: boolean }> = {
  "1987": { tone: "white" },
  "1988": { tone: "light" },
  "1990": { tone: "white" },
  "1995": { tone: "light" },
  "1997": { tone: "dark" },
  "2006": { tone: "white", reverse: true },
  "2010": { tone: "white" },
  "2015": { tone: "light" },
  "2024": { tone: "white", reverse: true },
  "2025": { tone: "light" },
  "2027": { tone: "dark" },
}

function MilestoneScene({
  milestone,
  revealProgress,
  continueDirection,
}: {
  milestone: (typeof MILESTONES)[number]
  index: number
  revealProgress: number
  continueDirection: "forward" | "backward" | null
}) {
  const style = PANEL_STYLE[milestone.year] ?? { tone: "white" }
  const verticalInset = (1 - revealProgress) * 46
  const horizontalInset = (1 - revealProgress) * 10

  return (
    <section
      className={`tl-panel tl-panel--${style.tone}${style.reverse ? " tl-panel--reverse" : ""}`}
      data-year={milestone.year}
      aria-labelledby={`journey-${milestone.year}-title`}
    >
      {/* 1997 / 2027: like the Make prototype's anniversary panel, the photo opens from a thin
          centre band and spreads out until it fills the whole panel as the background */}
      {style.tone === "dark" && milestone.image && (
        <img
          className="tl-panel__bg"
          src={milestone.image}
          alt={milestone.alt}
          style={{ clipPath: `inset(${verticalInset}% ${horizontalInset}%)` }}
        />
      )}
      <div className="tl-panel__stage">
        <div className="tl-panel__year" aria-hidden="true">{milestone.year}</div>
        <div className="tl-panel__content">
          <div className="tl-panel__copy">
            <div className="tl-panel__heading">
              <span>{milestone.eyebrow}</span>
              <div id={`journey-${milestone.year}-title`}>{milestone.title}</div>
            </div>
            <p>{milestone.copy}</p>
          </div>
          {style.tone !== "dark" && (
            <div className="tl-panel__image" style={{ clipPath: `inset(${verticalInset}% ${horizontalInset}%)` }}>
              <img src={milestone.image} alt={milestone.alt} />
            </div>
          )}
        </div>
      </div>
      {continueDirection && (
        <div className="history-timeline__continue-cue" aria-live="polite">
          <span>{continueDirection === "forward" ? "Scroll to explore the next chapter" : "Scroll to revisit the previous chapter"}</span>
          <i aria-hidden="true">{continueDirection === "forward" ? "↓" : "↑"}</i>
        </div>
      )}
    </section>
  )
}

// Opacity of the three finale steps (years, "I AM 40", days): one after another as the user scrolls
function finaleSteps(progress: number) {
  const first = Math.max(0, 1 - progress / 0.25)
  const second = Math.min(1, Math.max(0, (progress - 0.3) / 0.12)) * Math.max(0, 1 - Math.max(0, progress - 0.55) / 0.07)
  const third = Math.min(1, Math.max(0, (progress - 0.64) / 0.14))
  return { first, second, third }
}

function HistoryFinale() {
  const ref = useRef<HTMLDivElement>(null)
  const { first, second, third } = finaleSteps(useSectionProgress(ref))

  return (
    <div className="history-finale" ref={ref}>
      <div className="history-finale__sticky">
        <div className="history-grain" />
        <div className="history-finale__years" style={{ opacity: first }}>
          1987 <i /> 2027
        </div>
        <div className="history-finale__statement" style={{ opacity: second }}>
          <span>ALL THESE YEARS BECAME</span>
          <strong>I AM 40</strong>
        </div>
        <div className="history-finale__result" style={{ opacity: third, transform: `scale(${0.9 + third * 0.1})` }}>
          <span>I AM</span>
          <strong>14,600</strong>
          <em>DAYS</em>
          <p>Forty years are made of days.<br />Every day is made of people.</p>
        </div>
      </div>
    </div>
  )
}

// ---------- Phone layout (Figma "Frame 148", 375 wide, Dec 2026) ----------
// The phone design is a plain vertical page, not the desktop's pinned one-year-per-screen scene:
// hero, opening note, a sticky year strip, then every year stacked (big faded year, 3:2 photo,
// eyebrow, title, copy). 1997 and 2027 are full-bleed photo panels. Finale is 1987 | 2027.
const PHONE_QUERY = "(max-width: 767px)"

export function useIsPhone() {
  const [isPhone, setIsPhone] = useState(() => window.matchMedia(PHONE_QUERY).matches)
  useEffect(() => {
    const query = window.matchMedia(PHONE_QUERY)
    const onChange = () => setIsPhone(query.matches)
    query.addEventListener("change", onChange)
    return () => query.removeEventListener("change", onChange)
  }, [])
  return isPhone
}

// Mobile Figma backgrounds (differ from desktop: 2006 is light blue here)
const PHONE_TONE: Record<string, "white" | "light" | "photo"> = {
  "1987": "white",
  "1988": "light",
  "1990": "white",
  "1995": "light",
  "1997": "photo",
  "2006": "light",
  "2010": "white",
  "2015": "light",
  "2024": "white",
  "2025": "light",
  "2027": "photo",
}

// Same scroll-driven sequence as the desktop finale, in the phone sizes
function PhoneFinale() {
  const ref = useRef<HTMLDivElement>(null)
  const { first, second, third } = finaleSteps(useSectionProgress(ref))
  return (
    <div className="tlm-finale" ref={ref}>
      <div className="tlm-finale__sticky">
        <div className="tlm-finale__years" style={{ opacity: first }}>
          <strong>1987</strong>
          <i aria-hidden="true" />
          <strong>2027</strong>
        </div>
        <div className="tlm-finale__statement" style={{ opacity: second }}>
          <span>All these years became</span>
          <strong>I AM 40</strong>
        </div>
        <div className="tlm-finale__result" style={{ opacity: third }}>
          <span>I AM</span>
          <strong>14,600</strong>
          <em>DAYS</em>
          <p>Forty years are made of days.<br />Every day is made of people.</p>
        </div>
      </div>
    </div>
  )
}

function PhoneHistory() {
  const [activeIndex, setActiveIndex] = useState(0)
  const yearsRef = useRef<HTMLDivElement>(null)
  const pageRef = useRef<HTMLDivElement>(null)

  // Active year = the chapter crossing the middle of the screen; also fade each block in once
  useEffect(() => {
    const page = pageRef.current
    if (!page) return
    const chapters = Array.from(page.querySelectorAll<HTMLElement>(".tlm-chapter"))
    const active = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveIndex(chapters.indexOf(entry.target as HTMLElement))
        })
      },
      { rootMargin: "-45% 0px -54% 0px" },
    )
    const reveal = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add("is-in")
          reveal.unobserve(entry.target)
        })
      },
      { rootMargin: "0px 0px -12% 0px" },
    )
    chapters.forEach((chapter) => active.observe(chapter))
    page.querySelectorAll(".tlm-reveal").forEach((element) => reveal.observe(element))
    return () => {
      active.disconnect()
      reveal.disconnect()
    }
  }, [])

  // Photos open from a thin centre band as they scroll up the screen, like the desktop panels:
  // closed while the photo's centre is at the bottom edge, fully open once it nears the middle
  // (full-screen photos use a point nearer their top, so they are open by the time they fill the screen)
  useEffect(() => {
    const page = pageRef.current
    if (!page || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const photos = Array.from(page.querySelectorAll<HTMLElement>(".tlm-expand"))
    let frame = 0
    const update = () => {
      frame = 0
      const screen = window.innerHeight
      photos.forEach((photo) => {
        const box = photo.getBoundingClientRect()
        const centre = (box.top + Math.min(box.height / 2, screen * 0.35)) / screen
        const reveal = Math.min(1, Math.max(0, (1 - centre) / 0.45))
        photo.style.clipPath = `inset(${(1 - reveal) * 46}% ${(1 - reveal) * 10}%)`
      })
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [])

  // Keep the active chip in view inside the swipeable strip
  useEffect(() => {
    const strip = yearsRef.current
    const chip = strip?.querySelectorAll<HTMLButtonElement>("button")[activeIndex]
    if (!strip || !chip) return
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    strip.scrollTo({ left: chip.offsetLeft - 16, behavior: reducedMotion ? "auto" : "smooth" })
  }, [activeIndex])

  const goToYear = (year: string) => {
    document.getElementById(`journey-m-${year}`)?.scrollIntoView({ block: "start" })
  }

  return (
    <div className="tlm" ref={pageRef}>
      <section className="tlm-hero">
        <div className="tlm-kicker">From 1987 to today</div>
        <h1 className="tlm-hero__title">
          <span>40 YEARS.</span>
          <span className="tlm-blue">ONE JOURNEY.</span>
        </h1>
        <p className="tlm-hero__copy">
          Not simply a sequence of dates, but years of people, change, growth, challenges and lives transformed.
        </p>
      </section>

      <section className="tlm-note">
        <h2 className="tlm-reveal">Forty years cannot be held in a straight line.</h2>
        <p className="tlm-reveal">So we remember them as moments — some loud, some quiet, all carried forward.</p>
      </section>

      <nav className="tlm-nav" aria-label="Journey timeline">
        <div className="tlm-nav__heading">
          <span>Our journey</span>
          <strong>{YEARS[activeIndex]}</strong>
        </div>
        <div className="tlm-nav__years" ref={yearsRef}>
          {YEARS.map((year, index) => (
            <button
              type="button"
              key={year}
              className={index === activeIndex ? "is-active" : ""}
              aria-current={index === activeIndex ? "step" : undefined}
              onClick={() => goToYear(year)}
            >
              {year}
            </button>
          ))}
        </div>
      </nav>

      {MILESTONES.map((milestone) => {
        const tone = PHONE_TONE[milestone.year] ?? "white"
        return (
          <section
            className={`tlm-chapter tlm-chapter--${tone}`}
            id={`journey-m-${milestone.year}`}
            aria-labelledby={`journey-m-${milestone.year}-title`}
            key={milestone.year}
          >
            {tone === "photo" && <img className="tlm-chapter__bg tlm-expand" src={milestone.image} alt={milestone.alt} />}
            <div className="tlm-chapter__year tlm-reveal" aria-hidden="true">{milestone.year}</div>
            {tone !== "photo" && (
              <div className="tlm-chapter__photo tlm-expand">
                <img src={milestone.image} alt={milestone.alt} loading="lazy" />
              </div>
            )}
            <div className="tlm-chapter__copy tlm-reveal">
              <span>{milestone.eyebrow}</span>
              <h2 id={`journey-m-${milestone.year}-title`}>{milestone.title}</h2>
              <p>{milestone.copy}</p>
            </div>
          </section>
        )
      })}

      <PhoneFinale />
    </div>
  )
}

type ScrollDirection = "forward" | "backward"

// Page scroll drives the timeline. The section gets SCROLL_PER_YEAR vh of scroll per year while its
// stage stays sticky; the scroll position inside the section picks the year, and the position inside
// that year's slice controls how far its image is revealed (REVEAL_START..REVEAL_END of the slice).
const SCROLL_PER_YEAR = 100
const REVEAL_START = 0.1
const REVEAL_END = 0.6

export default function HistoryPage() {
  return useIsPhone() ? <PhoneHistory /> : <DesktopHistory />
}

function DesktopHistory() {
  const [displayedIndex, setDisplayedIndex] = useState(0)
  const [displayedReveal, setDisplayedReveal] = useState(0)
  const [outgoing, setOutgoing] = useState<{ index: number; reveal: number; key: number } | null>(null)
  const [continueDirection, setContinueDirection] = useState<ScrollDirection | null>(null)
  const timelineRef = useRef<HTMLDivElement>(null)
  const stateRef = useRef({ index: 0, reveal: 0 })
  const transitionKeyRef = useRef(0)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const timeline = timelineRef.current
      if (!timeline) return
      const travel = Math.max(timeline.offsetHeight - window.innerHeight, 1)
      const progress = Math.min(0.99999, Math.max(0, -timeline.getBoundingClientRect().top / travel))
      const position = progress * YEARS.length
      const index = Math.floor(position)
      const withinYear = position - index
      const rawReveal = (withinYear - REVEAL_START) / (REVEAL_END - REVEAL_START)
      const reveal = Math.round(Math.min(1, Math.max(0, rawReveal)) * 1000) / 1000
      const previous = stateRef.current

      if (index !== previous.index) {
        // Cross-fade: keep the old year as an outgoing layer until its fade-out animation ends
        transitionKeyRef.current += 1
        setOutgoing({ index: previous.index, reveal: previous.reveal, key: transitionKeyRef.current })
        setDisplayedIndex(index)
      }
      if (index !== previous.index || reveal !== previous.reveal) setDisplayedReveal(reveal)
      stateRef.current = { index, reveal }
      setContinueDirection(reveal >= 1 && index < YEARS.length - 1 ? "forward" : null)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [])

  // Clicking a year lands before its image starts to open, so it only expands once the user scrolls
  const displayYear = (year: string) => {
    const index = YEARS.indexOf(year)
    const timeline = timelineRef.current
    if (index < 0 || !timeline) return
    const travel = timeline.offsetHeight - window.innerHeight
    const top = window.scrollY + timeline.getBoundingClientRect().top
    window.scrollTo({ top: top + travel * ((index + REVEAL_START / 2) / YEARS.length), behavior: "auto" })
  }

  const displayedMilestone = MILESTONES[displayedIndex]
  const outgoingMilestone = outgoing === null ? null : MILESTONES[outgoing.index]

  return (
    <div className="history-page">
      <HistoryIntro />
      <div className="history-opening-note">
        <span>Forty years cannot be held in a straight line.</span>
        <p>So we remember them as moments — some loud, some quiet, all carried forward.</p>
      </div>
      <div
        className="history-timeline"
        ref={timelineRef}
        style={{ height: `${YEARS.length * SCROLL_PER_YEAR + 100}vh` }}
      >
        <div className="history-timeline__viewport">
          <TimelineNavigation activeIndex={displayedIndex} onSelect={displayYear} />
          <div className="history-timeline__content">
            <div
              className={`history-timeline__layer${outgoingMilestone ? " is-entering" : ""}`}
              key={`current-${displayedMilestone.year}`}
            >
              <MilestoneScene
                milestone={displayedMilestone}
                index={displayedIndex}
                revealProgress={displayedReveal}
                continueDirection={continueDirection}
              />
            </div>
            {outgoingMilestone && outgoing && (
              <div
                className="history-timeline__layer is-leaving"
                key={`outgoing-${outgoing.key}`}
                onAnimationEnd={(event) => {
                  if (event.currentTarget !== event.target) return
                  const finishedKey = outgoing.key
                  setOutgoing((current) => (current?.key === finishedKey ? null : current))
                }}
              >
                <MilestoneScene
                  milestone={outgoingMilestone}
                  index={outgoing.index}
                  revealProgress={outgoing.reveal}
                  continueDirection={null}
                />
              </div>
            )}
          </div>
        </div>
      </div>
      <HistoryFinale />
    </div>
  )
}
