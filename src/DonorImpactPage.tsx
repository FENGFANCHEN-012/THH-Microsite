import { useEffect, useRef, useState } from "react"
import "./donor.css"

// Donor impact page, rebuilt from the Dec 2026 Figma update ("Desktop/donor impact" + "Mobile").
// Links come from the designer's annotations on that frame.
const DONATE_URL = "https://thehelpinghand.org.sg/donate/"
const ANNUAL_REPORT_URL = "https://thehelpinghand.org.sg/the-helping-hand-annual-report-2025/#"
const PARTNERSHIPS_EMAIL = "mailto:partnerships@thehelpinghand.org.sg"

const FUND_AREAS = [
  { number: "01", title: "Residential Rehabilitation", image: "/media/donor/fund-residential.webp", alt: "The Helping Hand residential building at Upper Serangoon Road" },
  { number: "02", title: "Upskilling and/or Vocational training", image: "/media/donor/fund-upskilling.webp", alt: "A resident kneading dough during kitchen training" },
  { number: "03", title: "Employment Support", image: "/media/donor/fund-employment.webp", alt: "Residents working with the THH moving truck" },
  { number: "04", title: "Mentorship & Counselling", image: "/media/donor/fund-mentorship.webp", alt: "Residents attending a chapel session" },
  { number: "05", title: "Community Reintegration", image: "/media/donor/fund-community.webp", alt: "Residents on a community outing" },
  { number: "06", title: "Programme & Operations", image: "/media/donor/fund-operations.webp", alt: "Residents taking part in a programme session" },
]

const OUTCOMES = [
  { value: 3100, suffix: "+", grouped: false, label: "Residents served", copy: "40 Years of Changing Lives — Made Possible by People Like You." },
  { value: 95040, suffix: "", grouped: true, label: "Hours of work therapy", copy: "Number of work hours completed by our residents in FY2025" },
  { value: 1301, suffix: "", grouped: true, label: "Counselling Sessions", copy: "Number of Counselling sessions conducted by our Social Work Department in FY2025" },
  { value: 1296, suffix: "", grouped: true, label: "Spiritual Sessions", copy: "Number of Spiritual sessions led by our Chaplaincy team and volunteers in FY2025" },
]

const EVENTS = [
  {
    dates: "1 Dec 2026 - 5 Feb 2027",
    title: "Ride & Run to Restore 2027",
    copy: "A Virtual Fitness Challenge & Fundraising initiative that brings individuals, corporates and communities together to raise awareness and funds to support our rehabilitation and transformation efforts.",
    url: "https://ridetorestore.thehelpinghand.org.sg/",
  },
  {
    dates: "1 Dec 2026 - 30 Jun 2027",
    title: "40th Anniversary GALA",
    copy: "An evening honouring the individuals and partners for their contributions while raising funds to support the recovery journey of our beneficiaries.",
    url: "https://www.giving.sg/donate/campaign/the-helping-hand-40th-anniversary-gala-dinner-2027",
  },
  {
    dates: "1 Jul 2027 - 31 Oct 2027",
    title: "17th Annual Charity Golf & Dinner",
    copy: "The Annual Charity Golf & Dinner brings together corporate partners, donors and supporters for a meaningful day of golf and fun. The event serves as a fundraising platform to empower our residents in rebuilding their lives and embrace a brighter future.",
  },
  {
    dates: "1 Nov 2027 - 31 Jan 2028",
    title: "Year-end Christmas Campaign",
    copy: "The December Christmas Campaign embraces the festive spirit of love, hope and giving, fostering a sense of belonging, hope and encouragement for our residents. The funds raised will provide our residents with the resources, care and opportunities they need to rebuild their lives and restore family relationships.",
  },
]

const ENTERPRISES = [
  {
    title: "Hands Café",
    copy: "Hands Café provides residents with hands-on training in food and beverage operations and customer service, building confidence, interpersonal skills and enhancing employment prospects in the F&B business.",
    cta: "Visit the shop bakes",
    url: "https://crm.thehelpinghand.org.sg/shop",
  },
  {
    title: "Moving Service",
    copy: "The Moving Service unit allows residents to gain practical logistics experience and operational skills while fostering teamwork and enhancing employment prospects in the logistics industry.",
    cta: "Visit THH moving service",
    url: "https://thehelpinghand.org.sg/removal-disposal-delivery/",
  },
  {
    title: "Furniture Solutions",
    copy: "Furniture Solutions equips residents with retail and customer engagement skills, thereby boosting their self-esteem, confidence, and enhancing their employability in retail business.",
    cta: "Visit THH furniture solutions",
    url: "https://thehelpinghand.org.sg/furniture-solutions/",
  },
]

const PARTNERS = [
  { name: "Singapore Prison Service", role: "Rehabilitation Program Partner" },
  { name: "Ministry of Social & Family Development", role: "Social Service and Welfare Program Partner" },
  { name: "National Council of Social Service (NCSS)", role: "Social Service and Community volunteer" },
  { name: "Prison Fellowship Singapore (PFS)", role: "Family Support Partnership" },
  { name: "Yellow Ribbon SG", role: "Job Placement Support Partner" },
  { name: "Singapore Digital Office", role: "Digital Skills Training Partner" },
  { name: "A Rocha Singapore", role: "SG Eco Fund Program Partner" },
  { name: "Barker Road Methodist Church", role: "Social Activities Program Partner" },
  { name: "New Creation Community Services", role: "Social Activities Program Partner" },
  { name: "Mok Lee Bakery Machinery Pte Ltd", role: "Bakery Equipment Sponsor" },
  { name: "Fairprice Group", role: "Food Donation Support Partner" },
  { name: "Art & Grow Collective SG", role: "Art Therapy Program Partner" },
  { name: "SATA CommHealth", role: "Healthcare Services Partner" },
  { name: "Agape Services", role: "Work Employment Partner" },
  { name: "Resheth Global Freight Pte Ltd", role: "Work Employment Partner" },
  { name: "Yong En Care Centre", role: "Community Engagement Partner" },
]

// The partner quote block is kept in the code but hidden for now (THH request, 2026-12-18).
// Set to true to show it again.
const SHOW_PARTNER_QUOTE = false

const PARTNER_QUOTES = [
  {
    quote: "Art & Grow Collective SG is grateful for the privilege of journeying alongside The Helping Hand's residents — witnessing those who once received a helping hand now extending their own, bringing colour, hope and renewed purpose into the lives of others.",
    name: "Angela Chin",
    role: "Founder, Art & Grow Collective SG",
  },
]

function Arrow() {
  return <i aria-hidden="true">↗</i>
}

function ExternalLink({ href, className = "", children }: { href: string; className?: string; children: React.ReactNode }) {
  return (
    <a className={className} href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  )
}

// Section title row: eyebrow, 72px title, description on the right.
// "split" puts the eyebrow in its own left column (sections 01, 03, 05); otherwise it sits above the title.
function SectionHead({ eyebrow, title, aside, split = false }: { eyebrow: string; title: React.ReactNode; aside: React.ReactNode; split?: boolean }) {
  return (
    <div className={`dn-head${split ? " dn-head--split" : ""}`}>
      <span className="dn-eyebrow">{eyebrow}</span>
      <h2 className="dn-title">{title}</h2>
      <p className="dn-lead dn-head__aside">{aside}</p>
    </div>
  )
}

// Hero: copy on the left, photo fills the right half
function DonorHero() {
  return (
    <section className="dn-hero">
      <div className="dn-hero__copy">
        <span className="dn-eyebrow">01 — The case for support</span>
        <h1 className="dn-title dn-title--hero">Your support creates <em>lasting impact.</em></h1>
        <div className="dn-hero__text">
          <p className="dn-lead">The Helping Hand works with donors, organisations and community partners to fund rehabilitation, training and supportive programmes to enable their reintegration into society.</p>
          <p className="dn-lead">40 Years of Transforming Lives. Help Us Rebuild Many More</p>
        </div>
        <ExternalLink href={DONATE_URL} className="thh-button thh-button--primary">Support THH <Arrow /></ExternalLink>
      </div>
      <div className="dn-hero__image">
        <img src="/media/donor/hero.webp" alt="A resident tending plants in the garden" />
      </div>
    </section>
  )
}

// 01 How are funds allocated. Motion follows the Make prototype: the active item slides right and grows
// its dash, the divider fills down to the active item, and the new photo fades and settles in.
function FundsAllocated() {
  const [active, setActive] = useState(0)
  return (
    <section className="dn-section dn-section--blue">
      <div className="dn-inner">
        <SectionHead
          split
          eyebrow="01 — How are funds allocated"
          title="Fundings set new paths, new possibilities."
          aside="A snapshot of the programme areas to which funds are allocated in support of beneficiaries' recovery"
        />
        <div className="dn-fund-map">
          <strong className="dn-fund-map__source">General Fund</strong>
          <div className="dn-fund-map__line" aria-hidden="true">
            <i style={{ height: `${((active + 1) / FUND_AREAS.length) * 100}%` }} />
          </div>
          <div className="dn-fund-map__list">
            {FUND_AREAS.map((area, index) => (
              <button
                type="button"
                key={area.number}
                className={index === active ? "is-active" : ""}
                aria-pressed={index === active}
                onClick={() => setActive(index)}
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
              >
                <span>{area.number}</span>
                <strong>{area.title}</strong>
                <i aria-hidden="true" />
              </button>
            ))}
          </div>
          <div className="dn-photo dn-fund-map__photo">
            <img key={FUND_AREAS[active].number} className="is-active dn-image-in" src={FUND_AREAS[active].image} alt={FUND_AREAS[active].alt} />
          </div>
        </div>
        <p className="dn-closing">
          Funding is channelled towards providing holistic programmes for our residents. <em>Join us to make a lasting impact!</em>
        </p>
      </div>
    </section>
  )
}

// Counts up from 0 to the target once the element scrolls into view (same feel as the homepage numbers)
function CountUp({ value, suffix, grouped }: { value: number; suffix: string; grouped: boolean }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [shown, setShown] = useState(0)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(value)
      return
    }
    let frame = 0
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      const start = performance.now()
      const duration = 2600 // same as the homepage impact numbers
      const tick = (now: number) => {
        const t = Math.min((now - start) / duration, 1)
        const eased = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t
        setShown(Math.round(eased * value))
        if (t < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    }, { threshold: 0.15 })
    observer.observe(el)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [value])
  const text = grouped ? shown.toLocaleString("en-US") : String(shown)
  const final = (grouped ? value.toLocaleString("en-US") : String(value)) + suffix
  return (
    <span ref={ref} aria-label={final}>
      <span aria-hidden="true">{text}{suffix}</span>
    </span>
  )
}

// 02 Funding makes change possible: photo + four outcome rows
function Outcomes() {
  return (
    <section className="dn-section">
      <div className="dn-inner">
        <SectionHead
          eyebrow="02 — Funding makes change possible"
          title="Every dollar leads to meaningful outcomes."
          aside="Your contribution supports programmes delivery and every programme delivers meaningful and sustainable outcomes"
        />
        <div className="dn-media-row">
          <div className="dn-photo">
            <img className="is-active" src="/media/donor/outcomes.webp" alt="Hands joined together in a circle" />
          </div>
          <ol className="dn-outcomes">
            {OUTCOMES.map((item, index) => (
              <li key={item.label}>
                <span className="dn-index">0{index + 1}</span>
                <div>
                  <p className="dn-outcomes__figure">
                    <strong><CountUp value={item.value} suffix={item.suffix} grouped={item.grouped} /></strong>
                    <b>{item.label}</b>
                  </p>
                  <p className="dn-outcomes__copy">{item.copy}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <p className="dn-small">
          For additional details, click <ExternalLink href={ANNUAL_REPORT_URL}>here</ExternalLink> for our FY2025 Annual Report
        </p>
      </div>
    </section>
  )
}

// 03 Ways you can support us: photo + an event list that scrolls inside its own box
function Fundraising() {
  return (
    <section className="dn-section dn-section--blue">
      <div className="dn-inner">
        <SectionHead
          split
          eyebrow="03 — Ways you can support us"
          title="Fundraising initiatives."
          aside="Every contribution helps our beneficiaries move forward on their recovery journey. Below are our fundraising campaigns scheduled for year 2027. We warmly invite you to choose the cause closest to your heart or one that aligns with your organisation's CSR priorities and together, make a lasting difference in the lives of our beneficiaries."
        />
        <div className="dn-media-row">
          <div className="dn-photo">
            <img className="is-active" src="/media/donor/fundraising.webp" alt="Hands passing a red heart to open hands" />
          </div>
          <div className="dn-events" tabIndex={0} aria-label="Fundraising events for 2027">
            {EVENTS.map((event) => (
              <article className="dn-event" key={event.title}>
                <div>
                  <span className="dn-event__dates">{event.dates}</span>
                  <h3>{event.title}</h3>
                  <p>{event.copy}</p>
                </div>
                {event.url && (
                  <ExternalLink href={event.url} className="dn-text-link">View more <Arrow /></ExternalLink>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// 04 Social procurements: three social enterprise units
function SocialEnterprises() {
  return (
    <section className="dn-section">
      <div className="dn-inner">
        <SectionHead
          eyebrow="04 — Social procurements"
          title="Social enterprises."
          aside="Another avenue to support our beneficiaries is through procurement of our Social Enterprise products and services. Find out more about our objectives and outcomes of our social enterprise units."
        />
        <div className="dn-enterprises">
          {ENTERPRISES.map((unit) => (
            <article key={unit.title}>
              <h3>{unit.title}</h3>
              <p>{unit.copy}</p>
              <ExternalLink href={unit.url} className="thh-button thh-button--secondary">{unit.cta} <Arrow /></ExternalLink>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

// 05 Partners & supports: partner cards drift sideways, then one partner quote
function Partners() {
  const [activeQuote, setActiveQuote] = useState(0)
  return (
    <section className="dn-section dn-section--blue dn-partners">
      <div className="dn-inner">
        <SectionHead
          split
          eyebrow="05 — Partners & supports"
          title="Collective impact through partnership network."
          aside="The Helping Hand has built strong and meaningful partnerships across diverse sectors, including government agencies, corporate organisations and community groups, fostering collaboration and collective impact in support of its rehabilitation and reintegration mission."
        />
      </div>
      <div className="dn-marquee" aria-label="THH partners and supporters">
        <div className="dn-marquee__track">
          {[false, true].map((duplicate) => (
            <ul className="dn-marquee__set" aria-hidden={duplicate || undefined} key={duplicate ? "copy" : "main"}>
              {PARTNERS.map((partner) => (
                <li className="dn-partner" key={partner.name}>
                  <strong>{partner.name}</strong>
                  <span>{partner.role}</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      {SHOW_PARTNER_QUOTE && (
      <div className="dn-inner">
        <figure className="dn-quote">
          <span className="dn-quote__label">Partner quote</span>
          <div className="dn-quote__body">
            {/* quotes sit on top of each other and cross-fade (500ms, as in the prototype) */}
            <div className="dn-quote__stage" aria-live="polite">
              {PARTNER_QUOTES.map((item, index) => (
                <div className={`dn-quote__item${index === activeQuote ? " is-active" : ""}`} aria-hidden={index !== activeQuote} key={item.name}>
                  <blockquote>{item.quote}</blockquote>
                  <figcaption>
                    <strong>{item.name}</strong>
                    <span>{item.role}</span>
                  </figcaption>
                </div>
              ))}
            </div>
            {/* THH asked for the quote indicator to be built but kept hidden for now */}
            <div className="dn-quote__dots" hidden aria-label="Choose a partner quote">
              {PARTNER_QUOTES.map((item, index) => (
                <button
                  type="button"
                  className={index === activeQuote ? "is-active" : ""}
                  aria-label={`Show quote from ${item.name}`}
                  aria-pressed={index === activeQuote}
                  onClick={() => setActiveQuote(index)}
                  key={item.name}
                />
              ))}
            </div>
          </div>
        </figure>
      </div>
      )}
    </section>
  )
}

// Next step: centred call to email the partnerships team
function DonorFinale() {
  return (
    <section className="dn-finale">
      <span className="dn-eyebrow">Next step</span>
      <h2 className="dn-finale__title">Create <em>meaningful and sustainable</em> social impact with us.</h2>
      <a className="thh-button thh-button--primary" href={PARTNERSHIPS_EMAIL}>Connect with us</a>
    </section>
  )
}

export default function DonorImpactPage(_props: {
  onHome: () => void
}) {
  return (
    <div className="donor-page">
      <DonorHero />
      <FundsAllocated />
      <Outcomes />
      <Fundraising />
      <SocialEnterprises />
      <Partners />
      <DonorFinale />
    </div>
  )
}
