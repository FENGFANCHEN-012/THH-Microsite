import { useState, useEffect, useRef, lazy, Suspense } from 'react'
import HistoryPage, { useIsPhone } from "./HistoryPage"
import SiteFooter from "./SiteFooter"
import DonorImpactPage from "./DonorImpactPage"
// "40 stories" pages are loaded only when visited (they carry the large Figma Make stylesheet).
const StoriesPages = lazy(() => import("./stories/StoriesPages"))
import './home.css'
import thhBuilding from "./assets/thh-building.png"
import logoIam40 from "./assets/logo-iam40.png"

// ─────────────────────────────────────────────────────────────────────────────
// THH EDITORIAL PALETTE
//
//  page bg       #ffffff   white
//  section alt   #eaf0f8   very light blue
//  card / cell   #ffffff   white
//  grid gap      #eaf0f8   light blue divider
//
//  ink           #282828   dark charcoal
//  muted inks    rgba(12,17,21,…) at decreasing emphasis
//
//  border        #eaf0f8   hairline
//  border-2      #31599e   stronger
//
//  brand         #31599e   THH medium blue
//  brand-light   rgba(49, 89, 158, 0.10)  tinted wash
// ─────────────────────────────────────────────────────────────────────────────

const BG     = '#ffffff'
const BG2    = '#eaf0f8'
const BG3    = '#ffffff'
const GAP    = '#eaf0f8'
const INK    = '#282828'
const INK2   = '#282828'
const INK3   = '#282828'
const INK4   = 'rgba(40, 40, 40, 0.68)'
const INK5   = 'rgba(40, 40, 40, 0.58)'
const BORDER = '#eaf0f8'
const BORD2  = '#31599e'
const GOLD   = '#31599e'
const GOLDA  = 'rgba(49, 89, 158, 0.10)'

// ── Hooks ─────────────────────────────────────────────────────────────────

function useScrollProgress(ref: React.RefObject<HTMLDivElement | null>) {
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const onScroll = () => {
      const rect = el.getBoundingClientRect()
      const total = Math.max(1, el.offsetHeight - window.innerHeight)
      setProgress(Math.max(0, Math.min(1, -rect.top / total)))
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [ref])
  return progress
}

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true) },
      { threshold }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])
  return { ref, inView }
}

function useCounter(target: number, duration = 2400, active = false) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!active) { setCount(0); return }
    let frame: number
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1)
      const eased = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t
      setCount(Math.round(eased * target))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [target, duration, active])
  return count
}

// ── Data ─────────────────────────────────────────────────────────────────

const OVERCOMERS = [
  { id: 1, days: 2456, name: 'Daniel T.', role: 'Head Chef, 38', quote: 'Every morning I wake up is another day I choose freedom.', img: 'https://images.unsplash.com/photo-1542207342-464d0c94c21c?w=700&h=900&fit=crop&auto=format' },
  { id: 2, days: 365, name: 'Marcus L.', role: 'Barber, 29', quote: 'One year felt impossible. Then it happened.', img: 'https://images.unsplash.com/photo-1576510004509-1fcc964b7927?w=400&h=550&fit=crop&auto=format' },
  { id: 3, days: 1825, name: 'Raymond K.', role: 'Carpenter, 44', quote: 'I built furniture. Then I learned to build a life.', img: 'https://images.unsplash.com/photo-1635214961752-160496fd3145?w=500&h=650&fit=crop&auto=format' },
  { id: 4, days: 4380, name: 'Alvin S.', role: 'Social Worker, 52', quote: 'Twelve years. I still count every single one.', img: 'https://images.unsplash.com/photo-1498490724692-0de80895f8d1?w=600&h=750&fit=crop&auto=format' },
  { id: 5, days: 730, name: 'Jason W.', role: 'Deliveryman, 31', quote: 'Two years. Every package I deliver is a gift to myself.', img: 'https://images.unsplash.com/photo-1513350027966-f016e1adcecd?w=400&h=500&fit=crop&auto=format' },
  { id: 6, days: 1095, name: 'Ben H.', role: 'Kitchen Staff, 36', quote: 'Three years ago I had nothing. Now I have purpose.', img: 'https://images.unsplash.com/photo-1676733591527-bacc1adb0d78?w=500&h=600&fit=crop&auto=format' },
  { id: 7, days: 547, name: 'Wei Liang', role: 'Student, 24', quote: 'I am not my past. I proved that every single day.', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop&auto=format' },
  { id: 8, days: 3285, name: 'Henry C.', role: 'Restaurant Owner, 47', quote: 'Nine years on. Now I give others the same chance.', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&h=650&fit=crop&auto=format' },
  { id: 9, days: 182, name: 'Kelvin P.', role: 'Factory Worker, 27', quote: 'Six months. God is not finished with me yet.', img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=500&fit=crop&auto=format' },
  { id: 10, days: 2190, name: 'Samuel T.', role: 'Security Officer, 41', quote: 'I used to run from authority. Now I protect my community.', img: 'https://images.unsplash.com/photo-1463453091185-61582044d556?w=500&h=600&fit=crop&auto=format' },
  { id: 11, days: 912, name: 'David O.', role: 'Plumber, 33', quote: 'Two and a half years fixing pipes. And fixing myself.', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=500&fit=crop&auto=format' },
  { id: 12, days: 1460, name: 'Ernest G.', role: 'Driver, 39', quote: 'Four years on the right road. Not looking back.', img: 'https://images.unsplash.com/photo-1534958532666-e04de78db3b4?w=400&h=500&fit=crop&auto=format' },
]

function getOvercomerProfile(index: number) {
  return OVERCOMERS[index] ?? null
}

// Homepage overcomers (Figma "Desktop/homepage", Dec 2026): the four real stories THH supplied.
// Photos are the originals from the Figma file.
const HOME_PEOPLE = {
  jason: {
    name: 'Jason Gwee',
    days: 5840,
    img: '/media/home/jason-gwee.webp',
    quote: 'It is never too late to turn back to God. He is always there, waiting for you. No matter how many times you have fallen, you can always return to Him and begin again.',
  },
  lee: {
    name: 'Lee Cheng Loh',
    days: 7665,
    img: '/media/home/lee-cheng-loh.webp',
    quote: 'My Church helped me persevere and restore my relationships with my family',
  },
  clement: {
    name: 'Clement Neo',
    days: 600,
    img: '/media/home/clement-neo.webp',
    quote: 'I just want to try to be there for him, try to do my duty as a son.',
  },
  bobby: {
    name: 'Bobby Cheong',
    days: 8760,
    img: '/media/home/bobby-cheong.webp',
    quote: 'What once filled him with bitterness now reminds him of the love that never gave up on him',
  },
} as const

type HomePersonKey = keyof typeof HOME_PEOPLE

// Numbers section: designer note "10 I AM XX DAYS DRUG-FREE statements, 5 in the top row and
// 5 in the bottom row; repeat the four existing numbers". x = left edge in the 1440 frame,
// y = top of "I AM" inside the 424px row. On phones the row is wider than the screen: "phone" gives the
// slot (two slots fit on screen) and scrolling pans through all four people; the repeated 600 is left out.
const NUMBER_ROW: { person: HomePersonKey; x: number; y: number; size: 'l' | 'm'; phone?: number }[] = [
  { person: 'bobby', x: 134, y: 84, size: 'm', phone: 0 },
  { person: 'jason', x: 310, y: 234, size: 'l', phone: 1 },
  { person: 'lee', x: 666, y: 187, size: 'l', phone: 2 },
  { person: 'clement', x: 952, y: 84, size: 'm', phone: 3 },
  { person: 'clement', x: 1221, y: 241, size: 'm' },
]

const FLOATING_NUMS = [
  { n: 365,   x: 0,   y: 8,  fs: '4.5rem', mfs: '2.6rem', op: 0.18 },
  { n: 2456,  x: 14,  y: 72, fs: '4.5rem', mfs: '3rem',   op: 0.15 },
  { n: 1825,  x: 29,  y: 22, fs: '3.5rem', mfs: '2.3rem', op: 0.14 },
  { n: 4380,  x: 41,  y: 84, fs: '4.5rem', mfs: '2.6rem', op: 0.18 },
  { n: 730,   x: 58,  y: 13, fs: '3.5rem', mfs: '2.2rem', op: 0.12 },
  { n: 1095,  x: 72,  y: 68, fs: '4.5rem', mfs: '2.4rem', op: 0.16 },
  { n: 547,   x: 87,  y: 27, fs: '3.5rem', mfs: '2.2rem', op: 0.11 },
  { n: 3285,  x: 103, y: 78, fs: '3.5rem',   mfs: '2.5rem', op: 0.14 },
  { n: 182,   x: 116, y: 6,  fs: '3.5rem', mfs: '2rem',   op: 0.10 },
  { n: 2190,  x: 132, y: 88, fs: '3.5rem', mfs: '2.3rem', op: 0.13 },
  { n: 912,   x: 147, y: 18, fs: '3.5rem', mfs: '2rem',   op: 0.11 },
  { n: 1460,  x: 160, y: 70, fs: '3.5rem', mfs: '2.3rem', op: 0.15 },
  { n: 1240,  x: 176, y: 29, fs: '3.5rem', mfs: '2.5rem', op: 0.13 },
  { n: 2856,  x: 190, y: 81, fs: '3.5rem', mfs: '2.1rem', op: 0.11 },
  { n: 93,    x: 207, y: 10, fs: '4.5rem',   mfs: '2.8rem', op: 0.16 },
  { n: 1678,  x: 221, y: 74, fs: '3.5rem', mfs: '2.3rem', op: 0.12 },
  { n: 421,   x: 235, y: 24, fs: '3.5rem',   mfs: '2rem',   op: 0.10 },
  { n: 3065,  x: 252, y: 86, fs: '4.5rem', mfs: '2.6rem', op: 0.15 },
  { n: 804,   x: 266, y: 7,  fs: '3.5rem', mfs: '2.2rem', op: 0.12 },
  { n: 1987,  x: 281, y: 69, fs: '3.5rem', mfs: '2.5rem', op: 0.14 },
  { n: 275,   x: 297, y: 26, fs: '3.5rem', mfs: '2.1rem', op: 0.11 },
  { n: 3520,  x: 310, y: 79, fs: '4.5rem', mfs: '2.8rem', op: 0.17 },
  { n: 118,   x: 326, y: 12, fs: '3.5rem',   mfs: '2rem',   op: 0.10 },
  { n: 2334,  x: 340, y: 88, fs: '3.5rem',   mfs: '2.4rem', op: 0.13 },
  { n: 679,   x: 356, y: 20, fs: '4.5rem', mfs: '2.6rem', op: 0.15 },
  { n: 1542,  x: 371, y: 72, fs: '3.5rem', mfs: '2.2rem', op: 0.11 },
  { n: 398,   x: 385, y: 5,  fs: '3.5rem', mfs: '2.3rem', op: 0.13 },
  { n: 2711,  x: 402, y: 83, fs: '4.5rem', mfs: '2.7rem', op: 0.16 },
  { n: 1045,  x: 416, y: 28, fs: '3.5rem', mfs: '2rem',   op: 0.10 },
  { n: 326,   x: 431, y: 68, fs: '3.5rem', mfs: '2.5rem', op: 0.14 },
  { n: 1888,  x: 448, y: 14, fs: '3.5rem', mfs: '2.2rem', op: 0.12 },
  { n: 4520,  x: 461, y: 87, fs: '4.5rem',   mfs: '2.8rem', op: 0.17 },
  { n: 756,   x: 476, y: 23, fs: '3.5rem', mfs: '2.1rem', op: 0.11 },
  { n: 213,   x: 492, y: 76, fs: '4.5rem', mfs: '2.5rem', op: 0.14 },
  { n: 1347,  x: 506, y: 8,  fs: '3.5rem', mfs: '2.3rem', op: 0.12 },
  { n: 2999,  x: 523, y: 84, fs: '4.5rem', mfs: '2.7rem', op: 0.16 },
  { n: 582,   x: 537, y: 18, fs: '3.5rem',   mfs: '2rem',   op: 0.10 },
  { n: 1724,  x: 551, y: 70, fs: '3.5rem',   mfs: '2.4rem', op: 0.13 },
  { n: 943,   x: 568, y: 27, fs: '3.5rem', mfs: '2.2rem', op: 0.11 },
  { n: 3611,  x: 584, y: 80, fs: '4.5rem', mfs: '2.8rem', op: 0.17 },
]

const WALL_LAYOUT = [
  'col-span-2 row-span-2', 'col-span-1 row-span-1', 'col-span-1 row-span-1',
  'col-span-1 row-span-2', 'col-span-2 row-span-1', 'col-span-1 row-span-1',
  'col-span-1 row-span-1', 'col-span-2 row-span-1', 'col-span-1 row-span-2',
  'col-span-1 row-span-1', 'col-span-1 row-span-1', 'col-span-1 row-span-1',
]

const STAGES = [
  { n: '01', title: 'Arrival',    sub: 'Intake & Assessment',       desc: 'Every journey begins with arrival. Each man is welcomed, assessed, and heard — his story matters before his record does.' },
  { n: '02', title: 'Foundation', sub: 'Counselling & Spiritual Care', desc: 'Stability comes before progress. Life skills, counselling, and a community of faith create the ground on which rebuilding begins.' },
  { n: '03', title: 'Capability', sub: 'Vocational Training',          desc: 'Skills become identity. Through ITE-recognised programmes, each man discovers what he is capable of building.' },
  { n: '04', title: 'Transition', sub: 'Employment & Reconciliation',  desc: 'Work is more than income — it is return. Job placement, family mediation, and mentorship mark the passage back.' },
  { n: '05', title: 'Belonging',  sub: 'Community Integration',        desc: 'Freedom requires belonging. Alumni networks, peer support, and ongoing care mean no man walks forward alone.' },
]

const PARTNERS = [
  { cat: 'Government Agencies',   items: ['Singapore Prison Service', 'Ministry of Social & Family Development', 'Singapore Corporation of Rehabilitative Enterprises (SCORE)', 'National Council of Social Service (NCSS)'] },
  { cat: 'Training & Education',  items: ['Institute of Technical Education (ITE)', 'NTUC LearningHub', 'Workforce Singapore (WSG)', 'SkillsFuture Singapore'] },
  { cat: 'Faith Communities',     items: ['50+ Churches & Congregations', 'Singapore Council of Christian Churches', 'Anglican Community Services', 'Catholic Welfare Services'] },
  { cat: 'Corporate Partners',    items: ['30+ Employment Partners', 'F&B Industry Networks', 'Construction & Facilities Sector', 'Logistics & Delivery Networks'] },
  { cat: 'Health & Wellbeing',    items: ['Institute of Mental Health (IMH)', 'National Addictions Management Service', 'Community Health Centres', 'Volunteer Counsellors Network'] },
]

const LEADERSHIP = [
  { name: 'Mr George Lim',  role: 'Board Chairman',        note: 'Senior Partner, Lim & Lee LLP',  img: 'https://images.unsplash.com/photo-1463453091185-61582044d556?w=400&h=500&fit=crop&auto=format', featured: false, quote: '' },
  { name: 'Ms Joyce Tan',   role: 'Executive Director',    note: '22 years with THH',               img: 'https://images.unsplash.com/photo-1607529378676-a20456ee2f6b?w=600&h=750&fit=crop&auto=format', featured: true,  quote: 'We do not measure our work in years. We measure it in the moment a man looks his son in the eye and knows — for the first time in years — that he is truly free.' },
  { name: 'Mr David Ng',    role: 'Deputy Director',       note: 'Programmes & Residential',        img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=500&fit=crop&auto=format', featured: false, quote: '' },
  { name: 'Ms Rachel Chow', role: 'Director of Finance',   note: 'CA (Singapore)',                  img: 'https://images.unsplash.com/photo-1534958532666-e04de78db3b4?w=400&h=500&fit=crop&auto=format', featured: false, quote: '' },
  { name: 'Mr Kenneth Woo', role: 'Head of Residential Care', note: '15 years with THH',           img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=500&fit=crop&auto=format', featured: false, quote: '' },
]

const BOARD = [
  { name: 'Mr George Lim',   designation: 'Chairman',      profession: 'Senior Legal Partner',      since: '2015' },
  { name: 'Dr Susan Yeo',    designation: 'Vice-Chairman', profession: 'Consultant Physician',       since: '2018' },
  { name: 'Mr Patrick Chen', designation: 'Treasurer',     profession: 'Chartered Accountant',      since: '2012' },
  { name: 'Rev James Ho',    designation: 'Member',        profession: 'Senior Pastor',             since: '2010' },
  { name: 'Ms Linda Tan',    designation: 'Member',        profession: 'HR Director, MNC',          since: '2020' },
  { name: 'Mr Raymond Ong',  designation: 'Member',        profession: 'Director, Social Service',  since: '2019' },
]

const COMMITTEES = [
  { name: 'Finance & Audit',          chair: 'Mr Patrick Chen', members: 4, meets: 'Quarterly',  desc: 'Oversees financial controls, audit processes, and ensures prudent stewardship of all resources.' },
  { name: 'Programme & Evaluation',   chair: 'Dr Susan Yeo',    members: 5, meets: 'Bi-monthly', desc: 'Reviews programme outcomes, resident welfare, and the effectiveness of rehabilitation approaches.' },
  { name: 'Human Resources',          chair: 'Ms Linda Tan',    members: 3, meets: 'Quarterly',  desc: 'Governs staff policies, compensation, and organisational culture across all departments.' },
  { name: 'Fundraising & Partnerships', chair: 'Mr Raymond Ong', members: 5, meets: 'Monthly',   desc: 'Develops donor relationships, community partnerships, and income diversification strategies.' },
]

const GOVERNANCE = [
  { title: 'Charity Registration',          content: 'Registered with the Commissioner of Charities since 1985. Charity No. THH1985-001. Governed under the Charities Act (Cap. 37, Singapore).' },
  { title: 'Institution of Public Character', content: 'IPC status approved. Qualifying donors may claim 250% tax deductions on eligible donations made to THH.' },
  { title: 'Governance Framework Rating',   content: 'Rated Enhanced Tier under the Charity Governance Framework — the highest governance standard for charities in Singapore.' },
  { title: 'Financial Accountability',      content: 'Annual accounts independently audited by KPMG LLP. Financial statements filed with the Commissioner of Charities within 6 months of each financial year-end.' },
  { title: 'Reserves Policy',               content: 'THH maintains operating reserves equivalent to 6 months of annual expenditure. FY2024 total income: $4.6M. Programme expenditure: 85% of total costs.' },
]

// ── Custom Cursor ─────────────────────────────────────────────────────────

function CustomCursor() {
  const dotRef  = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const pos     = useRef({ x: -200, y: -200 })
  const ring    = useRef({ x: -200, y: -200 })
  const raf     = useRef<number>(0)
  const hov     = useRef(false)

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY }
      hov.current = (e.target as HTMLElement).closest('button,a,[data-cursor]') !== null
    }
    window.addEventListener('mousemove', onMove)
    const tick = () => {
      ring.current.x += (pos.current.x - ring.current.x) * 0.12
      ring.current.y += (pos.current.y - ring.current.y) * 0.12
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${pos.current.x - 5}px,${pos.current.y - 5}px)`
        dotRef.current.style.opacity = hov.current ? '0' : '1'
      }
      if (ringRef.current) {
        const s = hov.current ? 44 : 22
        ringRef.current.style.transform = `translate(${ring.current.x - s / 2}px,${ring.current.y - s / 2}px)`
        ringRef.current.style.width  = `${s}px`
        ringRef.current.style.height = `${s}px`
      }
      raf.current = requestAnimationFrame(tick)
    }
    raf.current = requestAnimationFrame(tick)
    return () => { window.removeEventListener('mousemove', onMove); cancelAnimationFrame(raf.current) }
  }, [])

  return (
    <>
      <div ref={dotRef}  className="fixed top-0 left-0 w-[10px] h-[10px] rounded-full pointer-events-none z-[9999]" style={{ background: GOLD, transition: 'opacity 0.2s' }} />
      <div ref={ringRef} className="fixed top-0 left-0 rounded-full pointer-events-none z-[9998] transition-[width,height] duration-300" style={{ border: `1px solid ${GOLD}` }} />
    </>
  )
}

// ── Page Progress Bar ─────────────────────────────────────────────────────

function PageProgressBar() {
  const [pct, setPct] = useState(0)
  useEffect(() => {
    const fn = () => {
      const tot = document.documentElement.scrollHeight - window.innerHeight
      setPct(tot > 0 ? (window.scrollY / tot) * 100 : 0)
    }
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])
  return (
    <div className="fixed top-0 left-0 right-0 h-px z-[9990]" style={{ background: BORDER }}>
      <div className="h-full transition-none" style={{ width: `${pct}%`, background: GOLD }} />
    </div>
  )
}

// ── Homepage navigation ───────────────────────────────────────────────────

function HomeHeader({
  currentPath,
  onNavigate,
}: {
  currentPath: string
  onNavigate: (path: string) => void
}) {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  const goHome = () => {
    setMenuOpen(false)
    if (currentPath !== '/') {
      onNavigate('/')
      return
    }
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  const goToPage = (path: string) => {
    setMenuOpen(false)
    onNavigate(path)
  }

  return (
    <header className="home-header">
      <div className="home-header__inner">
        <button type="button" className="home-header__brand" onClick={goHome} data-cursor="true" aria-label="THH 40th anniversary home">
          {/* Figma "logo" (size s): 104 x 45 image in a 56px box */}
          <img className="home-header__logo" src={logoIam40} alt="I AM 40, The Helping Hand" />
        </button>

        <nav className="home-header__nav" aria-label="Main navigation">
          <button type="button" className={currentPath === '/' ? 'is-active' : ''} aria-current={currentPath === '/' ? 'page' : undefined} onClick={goHome} data-cursor="true">Home</button>
          <button type="button" className={currentPath === '/journey' ? 'is-active' : ''} aria-current={currentPath === '/journey' ? 'page' : undefined} onClick={() => goToPage('/journey')} data-cursor="true">Timeline</button>
          <button type="button" className={currentPath.startsWith('/stories') ? 'is-active' : ''} aria-current={currentPath === '/stories' ? 'page' : undefined} onClick={() => goToPage('/stories')} data-cursor="true">40 stories</button>
          <button type="button" className={currentPath === '/impact' ? 'is-active' : ''} aria-current={currentPath === '/impact' ? 'page' : undefined} onClick={() => goToPage('/impact')} data-cursor="true">Donor impact</button>
        </nav>

        <a
          className="home-header__external"
          href="https://thehelpinghand.org.sg"
          target="_blank"
          rel="noreferrer"
          data-cursor="true"
        >
          Back to THH website
          <span aria-hidden="true">↗</span>
        </a>

        <button
          type="button"
          className="home-header__menu-toggle"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="home-mobile-menu"
          onClick={() => setMenuOpen((current) => !current)}
          data-cursor="true"
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div id="home-mobile-menu" className={`home-header__mobile-menu${menuOpen ? ' is-open' : ''}`}>
        <button type="button" className={currentPath === '/' ? 'is-active' : ''} aria-current={currentPath === '/' ? 'page' : undefined} onClick={goHome}>Home</button>
        <button type="button" className={currentPath === '/journey' ? 'is-active' : ''} aria-current={currentPath === '/journey' ? 'page' : undefined} onClick={() => goToPage('/journey')}>Timeline</button>
        <button type="button" className={currentPath.startsWith('/stories') ? 'is-active' : ''} aria-current={currentPath === '/stories' ? 'page' : undefined} onClick={() => goToPage('/stories')}>40 stories</button>
        <button type="button" className={currentPath === '/impact' ? 'is-active' : ''} aria-current={currentPath === '/impact' ? 'page' : undefined} onClick={() => goToPage('/impact')}>Donor impact</button>
        <a href="https://thehelpinghand.org.sg" target="_blank" rel="noreferrer">
          Back to THH website <span aria-hidden="true">↗</span>
        </a>
      </div>
    </header>
  )
}

// ── Drug-free day counter ─────────────────────────────────────────────────

const DAY_MS = 24 * 60 * 60 * 1000

function toDateInputValue(date: Date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function dateValueToUtc(value: string) {
  const [year, month, day] = value.split('-').map(Number)
  return Date.UTC(year, month - 1, day)
}

function formatDateValue(value: string) {
  if (!value) return 'Select date'
  const [year, month, day] = value.split('-').map(Number)
  return new Intl.DateTimeFormat('en-SG', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date(year, month - 1, day))
}

function CalendarIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 3v3M17 3v3M4.5 9h15M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z" />
    </svg>
  )
}

type DatePickerView = 'summary' | 'edit'
const CALENDAR_WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S']

function parseDateValue(value: string) {
  const [year, month, day] = value.split('-').map(Number)
  return new Date(year, month - 1, day)
}

function ChevronIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M6 9l6 6 6-6" />
    </svg>
  )
}

function CrossIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />
    </svg>
  )
}

// Remember the chosen start date in this browser only (never sent anywhere)
const DRUG_FREE_STORAGE_KEY = 'thh-drug-free-start'
const YEARS_PER_PAGE = 12

function readStoredStartDate() {
  try {
    const value = window.localStorage.getItem(DRUG_FREE_STORAGE_KEY) ?? ''
    return /^\d{4}-\d{2}-\d{2}$/.test(value) ? value : ''
  } catch {
    return ''
  }
}

// Figma "date picker": compact pill -> Edit date (Year grid -> Month/Day calendar) -> pill with day count.
function DrugFreeDatePicker() {
  const today = new Date()
  const todayValue = toDateInputValue(today)
  const currentYear = today.getFullYear()
  const oldestYear = currentYear - 99
  const pickerRef = useRef<HTMLDivElement>(null)
  const [view, setView] = useState<DatePickerView>('summary')
  const [startDate, setStartDate] = useState(readStoredStartDate)
  const [selectedYear, setSelectedYear] = useState<number | null>(() => {
    const stored = readStoredStartDate()
    return stored ? Number(stored.slice(0, 4)) : null
  })
  const [yearPanelOpen, setYearPanelOpen] = useState(false)
  const [yearPage, setYearPage] = useState(0)
  const [calendarOpen, setCalendarOpen] = useState(false)
  const [calendarMonth, setCalendarMonth] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1))
  const daysDrugFree = startDate && dateValueToUtc(todayValue) >= dateValueToUtc(startDate)
    ? Math.floor((dateValueToUtc(todayValue) - dateValueToUtc(startDate)) / DAY_MS)
    : null

  useEffect(() => {
    try {
      if (startDate) window.localStorage.setItem(DRUG_FREE_STORAGE_KEY, startDate)
      else window.localStorage.removeItem(DRUG_FREE_STORAGE_KEY)
    } catch {
      // storage blocked (private mode etc.) - the picker still works for this visit
    }
  }, [startDate])

  const closeEditor = () => {
    setYearPanelOpen(false)
    setCalendarOpen(false)
    setView('summary')
  }

  useEffect(() => {
    if (view === 'summary') return
    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!pickerRef.current?.contains(event.target as Node)) closeEditor()
    }
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      if (yearPanelOpen || calendarOpen) {
        setYearPanelOpen(false)
        setCalendarOpen(false)
      } else {
        closeEditor()
      }
    }
    document.addEventListener('pointerdown', closeOnOutsideClick)
    window.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsideClick)
      window.removeEventListener('keydown', closeOnEscape)
    }
  })

  const openEditor = () => {
    setYearPage(selectedYear === null ? 0 : Math.floor((currentYear - selectedYear) / YEARS_PER_PAGE))
    setYearPanelOpen(false)
    setCalendarOpen(false)
    setView('edit')
  }

  const toggleYearPanel = () => {
    setCalendarOpen(false)
    setYearPanelOpen((open) => !open)
  }

  const chooseYear = (year: number) => {
    if (year !== selectedYear) setStartDate('')
    setSelectedYear(year)
    setYearPanelOpen(false)
    // Step 2 of the flow: go straight to the month/day calendar
    setCalendarMonth(new Date(year, year === currentYear ? today.getMonth() : 0, 1))
    setCalendarOpen(true)
  }

  const toggleCalendar = () => {
    if (selectedYear === null) {
      setYearPanelOpen(true)
      return
    }
    const reference = startDate ? parseDateValue(startDate) : new Date(selectedYear, selectedYear === currentYear ? today.getMonth() : 0, 1)
    setCalendarMonth(new Date(reference.getFullYear(), reference.getMonth(), 1))
    setYearPanelOpen(false)
    setCalendarOpen((open) => !open)
  }

  const pageYears = Array.from({ length: YEARS_PER_PAGE }, (_, index) => currentYear - yearPage * YEARS_PER_PAGE - index)
    .filter((year) => year >= oldestYear)
  const lastYearPage = Math.floor((currentYear - oldestYear) / YEARS_PER_PAGE)

  const calendarYear = selectedYear ?? currentYear
  const calendarMonthIndex = calendarMonth.getMonth()
  const firstWeekday = new Date(calendarYear, calendarMonthIndex, 1).getDay()
  const daysInMonth = new Date(calendarYear, calendarMonthIndex + 1, 0).getDate()
  // Only as many week rows as the month needs (Figma shows no empty trailing row)
  const calendarDays = Array.from({ length: Math.ceil((firstWeekday + daysInMonth) / 7) * 7 }, (_, index) => {
    const day = index - firstWeekday + 1
    return day > 0 && day <= daysInMonth ? day : null
  })
  const previousMonthDisabled = calendarMonthIndex === 0
  const nextMonthDisabled = calendarMonthIndex === 11 || (calendarYear === currentYear && calendarMonthIndex >= today.getMonth())

  const sinceLabel = startDate
    ? new Intl.DateTimeFormat('en-SG', { day: 'numeric', month: 'short', year: 'numeric' }).format(parseDateValue(startDate))
    : ''
  const monthDayLabel = startDate
    ? new Intl.DateTimeFormat('en-SG', { day: 'numeric', month: 'short' }).format(parseDateValue(startDate))
    : '-'

  return (
    <aside ref={pickerRef} className="drug-free-picker" data-view={view} aria-label="Drug-free day calculator">
      {view === 'summary' && (
        <div className="drug-free-picker__view">
          {daysDrugFree === null ? (
            <div className="drug-free-picker__pill">
              <span>I am</span>
              <button type="button" className="drug-free-picker__link" data-cursor="true" onClick={openEditor}>
                Select date <CalendarIcon />
              </button>
              <span>Days drug free</span>
            </div>
          ) : (
            <>
              <div className="drug-free-picker__pill" aria-live="polite">
                <span>I am</span>
                <strong>{daysDrugFree.toLocaleString()}</strong>
                <span>Days drug free</span>
              </div>
              <button type="button" className="drug-free-picker__link drug-free-picker__since" data-cursor="true" onClick={openEditor}>
                Since {sinceLabel} <CalendarIcon />
              </button>
            </>
          )}
        </div>
      )}

      {view === 'edit' && (
        <div className="drug-free-picker__view" aria-label="Edit date">
          <div className="drug-free-picker__view-header">
            <strong>Edit date</strong>
            <button type="button" aria-label="Close date editor" data-cursor="true" onClick={closeEditor}><CrossIcon /></button>
          </div>
          <p className="drug-free-picker__instruction">Select the date you began your drug-free journey.</p>
          <div className="drug-free-picker__field-list">
            <button type="button" aria-expanded={yearPanelOpen} data-cursor="true" onClick={toggleYearPanel}>
              <span>Year</span>
              <strong>{selectedYear ?? '-'}</strong>
              <ChevronIcon />
            </button>
            <div className={`drug-free-picker__inline-calendar${yearPanelOpen ? ' is-open' : ''}`} aria-hidden={!yearPanelOpen}>
              <div>
                <div className="drug-free-picker__calendar-heading">
                  <button type="button" aria-label="Earlier years" disabled={yearPage >= lastYearPage} tabIndex={yearPanelOpen ? 0 : -1} data-cursor="true" onClick={() => setYearPage((page) => page + 1)}><ChevronIcon /></button>
                  <strong>{selectedYear ?? `${pageYears[pageYears.length - 1]}–${pageYears[0]}`}</strong>
                  <button type="button" aria-label="Later years" disabled={yearPage === 0} tabIndex={yearPanelOpen ? 0 : -1} data-cursor="true" onClick={() => setYearPage((page) => page - 1)}><ChevronIcon /></button>
                </div>
                <div className="drug-free-picker__year-grid">
                  {pageYears.map((year) => (
                    <button
                      key={year}
                      type="button"
                      className={year === selectedYear ? 'is-selected' : ''}
                      aria-pressed={year === selectedYear}
                      tabIndex={yearPanelOpen ? 0 : -1}
                      data-cursor="true"
                      onClick={() => chooseYear(year)}
                    >{year}</button>
                  ))}
                </div>
              </div>
            </div>

            <button type="button" aria-expanded={calendarOpen} data-cursor="true" onClick={toggleCalendar}>
              <span>Month / Day</span>
              <strong>{monthDayLabel}</strong>
              <ChevronIcon />
            </button>
            <div className={`drug-free-picker__inline-calendar${calendarOpen ? ' is-open' : ''}`} aria-hidden={!calendarOpen}>
              <div>
                <div className="drug-free-picker__calendar-heading">
                  <button type="button" aria-label="Previous month" disabled={previousMonthDisabled} tabIndex={calendarOpen ? 0 : -1} data-cursor="true" onClick={() => setCalendarMonth(new Date(calendarYear, calendarMonthIndex - 1, 1))}><ChevronIcon /></button>
                  <strong>{new Intl.DateTimeFormat('en-SG', { month: 'long' }).format(calendarMonth)}</strong>
                  <button type="button" aria-label="Next month" disabled={nextMonthDisabled} tabIndex={calendarOpen ? 0 : -1} data-cursor="true" onClick={() => setCalendarMonth(new Date(calendarYear, calendarMonthIndex + 1, 1))}><ChevronIcon /></button>
                </div>
                <div className="drug-free-picker__weekdays" aria-hidden="true">
                  {CALENDAR_WEEKDAYS.map((day, index) => <span key={`${day}-${index}`}>{day}</span>)}
                </div>
                <div className="drug-free-picker__calendar-grid">
                  {calendarDays.map((day, index) => {
                    if (day === null) return <span key={`empty-${index}`} />
                    const value = toDateInputValue(new Date(calendarYear, calendarMonthIndex, day))
                    return (
                      <button
                        key={day}
                        type="button"
                        className={value === startDate ? 'is-selected' : ''}
                        disabled={value > todayValue}
                        tabIndex={calendarOpen ? 0 : -1}
                        aria-label={formatDateValue(value)}
                        aria-pressed={value === startDate}
                        data-cursor="true"
                        onClick={() => {
                          setStartDate(value)
                          setCalendarOpen(false)
                        }}
                      >{day}</button>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
          <p className="drug-free-picker__edit-note">Your milestone updates automatically through today.</p>
          <button type="button" className="drug-free-picker__done" data-cursor="true" onClick={closeEditor}>Done</button>
        </div>
      )}
    </aside>
  )
}

// ── Section 1: Hero ── I AM 40 → I AM 14,600 ─────────────────────────────

function HeroSection({ progress }: { progress: number }) {
  const heroP = Math.min(1, progress / 0.32)
  const morphP = Math.max(0, Math.min(1, (heroP - 0.3) / 0.35))
  const subtitleP = Math.max(0, Math.min(1, (heroP - 0.7) / 0.2))
  const daysP = Math.max(0, Math.min(1, (heroP - 0.6) / 0.15))
  const backgroundP = Math.max(0, Math.min(1, (progress - 0.32) / 0.11))
  const backgroundEase = backgroundP * backgroundP * (3 - 2 * backgroundP)
  const centralColor = `rgb(${Math.round(255 - 243 * backgroundEase)}, ${Math.round(255 - 238 * backgroundEase)}, ${Math.round(255 - 234 * backgroundEase)})`
  const mainOpacity = 1 - Math.max(0, Math.min(1, (progress - 0.41) / 0.08))
  const displayNum = morphP < 0.02 ? '40' : morphP >= 1 ? '14,600' : Math.round(40 + (14600 - 40) * morphP).toLocaleString()

  return (
    <>
        <div className="absolute inset-0" style={{ transform: `translateY(${-backgroundEase * 100}%)`, willChange: 'transform' }}>
          <img
            src={thhBuilding}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover"
            style={{
              objectPosition: 'center center',
              transform: `scale(${1.02 + morphP * 0.025}) translateY(${-morphP * 1.2}%)`,
              willChange: 'transform',
            }}
          />
          {/* Figma hero overlay */}
          <div className="absolute inset-0" style={{ background: 'linear-gradient(179.47deg, rgba(9, 53, 102, 0.65) 83.07%, rgba(237, 243, 252, 0.65) 143.74%)' }} />
        </div>

        {/* Main type */}
        <div className="relative z-30 text-center select-none pointer-events-none" style={{ opacity: mainOpacity }}>
          <p className="hm-hero__label hm-hero__label--top font-mono uppercase" style={{ color: centralColor, opacity: 1 - morphP * 0.4 }}>
            I AM
          </p>
          <div className="hm-hero__num font-display font-bold" style={{ color: centralColor }}>
            {displayNum}
          </div>
          <p className="hm-hero__label hm-hero__label--bottom font-mono uppercase" style={{ color: BG2, opacity: daysP > 0.05 ? daysP * (1 - backgroundEase) : Math.max(0, 1 - morphP * 3), transform: `translateY(${(1 - daysP) * 8}px)` }}>
            {daysP > 0.05 ? 'Days' : 'Years of restoring lives'}
          </p>
          <div className="hm-hero__sub mx-auto text-center" style={{ opacity: subtitleP * (1 - backgroundEase), transform: `translateY(${(1 - subtitleP) * 24}px)` }}>
            <p className="hm-hero__sub-text font-display font-bold" style={{ color: BG }}>
              40 years of restoration.<br />14,600 days of lives being transformed.
            </p>
          </div>
        </div>

    </>
  )
}

// ── Section 2: Numbers ────────────────────────────────────────────────────

// Phone: distance between two number slots, in vw
const PHONE_SLOT_VW = 43.2

function NumberSection({ progress, isPhone }: { progress: number; isPhone: boolean }) {
  const closeTimer = useRef<number | null>(null)
  const [active, setActive] = useState<string | null>(null)
  const [cardOpen, setCardOpen] = useState(false)
  // progress here is on the original 850vh scale (see AnniversarySequence)
  const numbersP = Math.max(0, Math.min(1, (progress - NUMBERS_START) / 0.15))
  const numbersVisibility = Math.max(0, Math.min(1, (progress - 0.46) / 0.04))
  const mainOpacity = 1 - Math.max(0, Math.min(1, (progress - 0.41) / 0.08))
  const progressEnter = Math.max(0, Math.min(1, (progress - 0.48) / 0.03))
  const progressExit = 1 - Math.max(0, Math.min(1, (progress - 0.64) / 0.015))
  const progressOpacity = progressEnter * progressExit
  const activeIndex = active === null ? null : Number(active.split('-')[1])
  const activeItem = activeIndex === null ? null : NUMBER_ROW[activeIndex]
  const person = activeItem ? HOME_PEOPLE[activeItem.person] : null
  // card sits on the side away from the number
  const cardOnLeft = activeItem ? activeItem.x > 720 : false

  useEffect(() => {
    return () => {
      if (closeTimer.current !== null) window.clearTimeout(closeTimer.current)
    }
  }, [])

  useEffect(() => {
    if (!cardOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') hideCard()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  })

  const showCard = (key: string) => {
    if (closeTimer.current !== null) window.clearTimeout(closeTimer.current)
    setActive(key)
    setCardOpen(true)
  }

  const hideCard = () => {
    setCardOpen(false)
    if (closeTimer.current !== null) window.clearTimeout(closeTimer.current)
    closeTimer.current = window.setTimeout(() => setActive(null), 220)
  }

  // Desktop: both rows drift 4vw in opposite directions. Phone: the top row pans from the first two people
  // to the last two while the bottom row pans back, so all four are on screen at the start and at the end.
  const rowShift = (row: 'top' | 'bottom') => {
    if (!isPhone) return (row === 'top' ? -1 : 1) * numbersP * 4
    return -2 * PHONE_SLOT_VW * (row === 'top' ? numbersP : 1 - numbersP)
  }

  // Phones have no hover, so the dark number moves from person to person as each one pans into view
  const restingPerson: HomePersonKey =
    !isPhone || numbersP < 0.25 ? 'jason' : numbersP < 0.6 ? 'lee' : numbersP < 0.85 ? 'clement' : 'bobby'

  const renderRow = (row: 'top' | 'bottom') => (
    <div
      className={`hm-numbers__row hm-numbers__row--${row}`}
      style={{ transform: `translate3d(${rowShift(row)}vw, 0, 0)` }}
    >
      {NUMBER_ROW.map((item, i) => {
        const key = `${row}-${i}`
        const who = HOME_PEOPLE[item.person]
        // Figma: one number is shown dark (hover state) until another number is hovered
        const isDark = active === null ? item.person === restingPerson : active === key && cardOpen
        return (
          <button
            key={key}
            type="button"
            className={`hm-num hm-num--${item.size}${isDark ? ' is-dark' : ''}${item.phone === undefined ? ' hm-num--desktop' : ''}`}
            style={{ '--num-x': `${(item.x / 1440) * 100}%`, '--num-y': `${(item.y / 424) * 100}%`, '--num-phone-x': `${4.8 + (item.phone ?? 0) * PHONE_SLOT_VW}vw` } as React.CSSProperties}
            aria-label={`I am ${who.days.toLocaleString()} days drug-free: ${who.name}`}
            aria-expanded={active === key && cardOpen}
            aria-controls="hm-overcomer-card"
            data-cursor="true"
            onPointerEnter={(event) => { if (event.pointerType !== 'touch') showCard(key) }}
            onPointerLeave={(event) => { if (event.pointerType !== 'touch') hideCard() }}
            onFocus={() => showCard(key)}
            onBlur={hideCard}
            onPointerUp={(event) => {
              if (event.pointerType !== 'touch') return
              if (active === key && cardOpen) hideCard()
              else showCard(key)
            }}
          >
            <span>I AM</span>
            <strong>{who.days.toLocaleString()}</strong>
            <span>DAYS DRUG-FREE</span>
          </button>
        )
      })}
    </div>
  )

  return (
    <>
        <div
          className="hm-numbers"
          style={{
            opacity: numbersVisibility,
            transform: `translateY(${(1 - numbersVisibility) * 24}px)`,
            pointerEvents: numbersVisibility > 0.01 ? 'auto' : 'none',
          }}
        >
          {renderRow('top')}
          {renderRow('bottom')}
        </div>

        {/* Figma overcomer card (hover state): photo left, name, I AM n DAYS DRUG-FREE, quote */}
        {person && activeItem && (
          <div
            id="hm-overcomer-card"
            className={`hm-ocard${cardOnLeft ? ' hm-ocard--left' : ''}`}
            role="dialog"
            aria-label={`Overcomer: ${person.name}`}
            style={{
              opacity: cardOpen ? 1 : 0,
              transform: cardOpen ? 'translateY(-50%) scale(1)' : 'translateY(calc(-50% + 0.75rem)) scale(0.97)',
              pointerEvents: cardOpen ? 'auto' : 'none',
            }}
            onMouseEnter={() => {
              if (closeTimer.current !== null) window.clearTimeout(closeTimer.current)
              setCardOpen(true)
            }}
            onMouseLeave={hideCard}
          >
            <img src={person.img} alt={`Portrait of ${person.name}`} />
            <div className="hm-ocard__body">
              <span className="hm-ocard__eyebrow">Overcomer</span>
              <strong className="hm-ocard__name">{person.name}</strong>
              <div className="hm-ocard__stat">
                <span>I AM</span>
                <strong>{person.days.toLocaleString()}</strong>
                <span>DAYS DRUG-FREE</span>
              </div>
              <p>&ldquo;{person.quote}&rdquo;</p>
            </div>
          </div>
        )}

        <div className="absolute inset-0 z-20 flex items-center justify-center px-6 text-center pointer-events-none" style={{ opacity: 1 - mainOpacity }}>
          <div className="hm-numbers__title">
            <p>14,600 days tell the story of overcoming odds and prejudices</p>
            <p>Every single day brings possibilities to our residents&apos; lives.</p>
          </div>
        </div>

        <div className="absolute bottom-6 left-1/2 z-30 h-px w-[min(22rem,70vw)] -translate-x-1/2 pointer-events-none" style={{ background: BORDER, opacity: progressOpacity }}>
          <div className="h-full" style={{ width: `${numbersP * 100}%`, background: GOLD }} />
        </div>

    </>
  )
}

const SEQUENCE_VH = 560
const NUMBERS_START = 0.5 // progress at which the numbers are fully visible and start to move
const PHONE_EXTRA_VH = 150 // phones get this much more scrolling, all of it spent on the numbers

// Turns the scroll position into the original 850vh progress. On phones the part before the numbers keeps
// its pace and the numbers part is stretched over the extra height.
function sequenceProgress(raw: number, isPhone: boolean) {
  const end = SEQUENCE_VH / 850
  if (!isPhone) return raw * end
  const travel = SEQUENCE_VH - 100
  const scrolled = raw * (travel + PHONE_EXTRA_VH)
  const introVh = (NUMBERS_START / end) * travel
  if (scrolled <= introVh) return (scrolled / travel) * end
  return NUMBERS_START + ((scrolled - introVh) / (travel - introVh + PHONE_EXTRA_VH)) * (end - NUMBERS_START)
}

function AnniversarySequence() {
  const ref = useRef<HTMLDivElement>(null)
  const rawProgress = useScrollProgress(ref)
  const isPhone = useIsPhone()
  const progress = sequenceProgress(rawProgress, isPhone)
  const heroP = Math.min(1, progress / 0.32)

  // While the dark hero photo is still behind the bottom of the screen, flag it so the
  // see-through date picker gets the Figma white background and stays readable.
  // (The photo slides up from progress 0.32; the picker's strip clears it at ~12% of the slide.)
  const heroBehindPicker = progress < 0.32 + 0.11 * 0.12
  useEffect(() => {
    document.body.toggleAttribute('data-hero-dark', heroBehindPicker)
  }, [heroBehindPicker])
  useEffect(() => () => document.body.removeAttribute('data-hero-dark'), [])

  return (
    <div ref={ref} style={{ height: `${SEQUENCE_VH + (isPhone ? PHONE_EXTRA_VH : 0)}vh` }}>
      <div className="hm-sequence sticky top-0 h-screen flex flex-col items-center justify-center" style={{ background: BG }}>
        <HeroSection progress={progress} />
        <NumberSection progress={progress} isPhone={isPhone} />

        {/* Scroll nudge */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3" style={{ opacity: Math.max(0, 1 - heroP * 6) }}>
          <span className="font-mono leading-[1.67] uppercase" style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.72)' }}>Scroll</span>
          <div className="w-px h-10" style={{ background: 'rgba(255,255,255,0.5)' }} />
        </div>
      </div>
    </div>
  )
}

// ── Section 3: Mission & Vision ───────────────────────────────────────────

function MissionVisionSection() {
  const ref  = useRef<HTMLDivElement>(null)
  const prog = useScrollProgress(ref)

  const qP  = Math.min(1, prog / 0.22)
  const mP  = Math.min(1, Math.max(0, (prog - 0.25) / 0.32))
  const vP  = Math.min(1, Math.max(0, (prog - 0.65) / 0.25))
  const dot = prog < 0.25 ? 0 : prog < 0.65 ? 1 : 2

  return (
    <div ref={ref} style={{ height: '320vh' }}>
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden" style={{ background: BG2 }}>
        <div className="max-w-[1440px] mx-auto px-20 w-full">
          <div className="mb-10" style={{ opacity: qP, transform: `translateY(${(1 - qP) * 12}px)` }}>
            <p className="font-mono text-[0.75rem] leading-[1.67] uppercase" style={{ color: INK5 }}>The reason for 40 years</p>
          </div>

          <div style={{ opacity: mP, transform: `translateY(${(1 - mP) * 28}px)` }}>
            <p className="font-mono text-[0.75rem] mb-6 leading-[1.67] uppercase" style={{ color: GOLD }}>Mission</p>
            <h2 className="font-display font-bold leading-[1.25] tracking-[-0.0375em]" style={{ fontSize: 'clamp(2rem, 4.2vw, 4rem)', maxWidth: '900px', color: INK }}>
              To restore lives and rebuild futures — through community, compassion, and the conviction that every man deserves a second chance.
            </h2>
          </div>

          <div className="mt-16 pl-16" style={{ borderLeft: `2px solid ${GOLD}`, opacity: vP, transform: `translateY(${(1 - vP) * 24}px)` }}>
            <p className="font-mono text-[0.75rem] mb-5 leading-[1.67] uppercase" style={{ color: INK4 }}>Vision</p>
            <h3 className="font-display font-normal leading-[1.4] tracking-[-0.04em]" style={{ fontSize: 'clamp(1.125rem, 2.8vw, 2.5rem)', maxWidth: '720px', color: INK2 }}>
              A Singapore where every former offender can walk free — not just from prison walls, but from the weight of the past.
            </h3>
          </div>
        </div>

        <div className="hm-story__dots absolute right-8 top-1/2 -translate-y-1/2 flex flex-col gap-3 z-20">
          {[0, 1, 2].map(i => (
            <div key={i} className="rounded-full transition-all duration-500" style={{ width: dot === i ? '20px' : '4px', height: '4px', background: dot === i ? GOLD : BORDER }} />
          ))}
        </div>
      </div>
    </div>
  )
}

// ── Section 4: The Reveal ─────────────────────────────────────────────────

function RevealSection() {
  const { ref, inView } = useInView(0.08)
  const [hovId, setHovId] = useState<number | null>(null)
  const cells = OVERCOMERS.slice(0, 9)

  return (
    <div ref={ref} className="py-30 px-16" style={{ background: BG2 }}>
      <div className="max-w-[1440px] mx-auto">
        <div className="mb-16 max-w-lg">
          <p className="font-mono text-[0.75rem] mb-5 leading-[1.67] uppercase" style={{ color: GOLD, opacity: inView ? 1 : 0, transition: 'opacity 1s' }}>The Numbers</p>
          <h2 className="font-display font-bold leading-[1.17] tracking-[-0.025em]" style={{ fontSize: 'clamp(3rem, 7vw, 6rem)', color: INK, opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(24px)', transition: 'opacity 1s 0.1s, transform 1s 0.1s' }}>
            These are not<br />statistics.
          </h2>
        </div>

        <div className="grid grid-cols-3 gap-px" style={{ background: GAP }}>
          {cells.map((person, i) => (
            <div key={person.id} className="relative overflow-hidden cursor-pointer" style={{ aspectRatio: '4/5', background: BG3 }} data-cursor="true" onMouseEnter={() => setHovId(person.id)} onMouseLeave={() => setHovId(null)}>
              {/* Portrait — visible at rest on ivory; deepens on hover */}
              <img
                src={person.img} alt={person.name}
                className="absolute inset-0 w-full h-full object-cover"
                style={{
                  filter: hovId === person.id ? 'grayscale(20%) contrast(1.0) brightness(0.88)' : 'grayscale(100%) contrast(0.85) brightness(1.05)',
                  opacity: hovId === person.id ? 0.75 : 0.22,
                  transform: hovId === person.id ? 'scale(1.04)' : 'scale(1)',
                  transition: 'filter 0.8s, opacity 0.8s, transform 0.8s',
                }}
              />
              {/* Bottom fade for hover text */}
              <div className="absolute inset-0" style={{ background: hovId === person.id ? `linear-gradient(to top, ${BG3} 0%, rgba(255,255,255,0.5) 40%, transparent 65%)` : 'none', transition: 'background 0.6s' }} />

              {/* I AM + number */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-mono block mb-2 leading-[1.67] uppercase" style={{ fontSize: '0.75rem', color: GOLD, opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(10px)', transition: `opacity 0.8s ${i * 0.07}s, transform 0.8s ${i * 0.07}s` }}>I AM</span>
                <div className="font-display font-bold text-center leading-[1.33] tracking-[-0.0667em]" style={{ fontSize: 'clamp(3rem, 5.5vw, 4.5rem)', color: INK, opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(18px)', transition: `opacity 0.9s ${i * 0.07 + 0.1}s, transform 0.9s ${i * 0.07 + 0.1}s` }}>
                  {person.days.toLocaleString()}
                </div>
              </div>

              {/* Hover name + quote */}
              <div className="absolute bottom-0 left-0 right-0 p-6" style={{ opacity: hovId === person.id ? 1 : 0, transform: hovId === person.id ? 'translateY(0)' : 'translateY(12px)', transition: 'all 0.5s ease' }}>
                <p className="font-mono text-[0.75rem] mb-2 leading-[1.67] uppercase" style={{ color: GOLD }}>{person.name}</p>
                <p className="font-body text-[0.875rem] italic leading-[1.57]" style={{ color: INK2 }}>&ldquo;{person.quote}&rdquo;</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center" style={{ opacity: inView ? 1 : 0, transition: 'opacity 1.2s 0.5s' }}>
          <p className="font-body text-[0.875rem] font-normal mb-8 italic leading-[1.57]" style={{ color: INK5 }}>Hover a number to meet the person.</p>
          <p className="font-display font-bold leading-[1.33] tracking-[-0.0333em]" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: INK }}>
            They are days of freedom.<br /><span style={{ color: GOLD }}>They are lives being restored.</span>
          </p>
        </div>
      </div>
    </div>
  )
}

// ── Section 5: Transformation ─────────────────────────────────────────────

function TransformationSection() {
  const ref  = useRef<HTMLDivElement>(null)
  const prog = useScrollProgress(ref)
  const stagePs = STAGES.map((_, i) => Math.min(1, Math.max(0, (prog - i * 0.16) / 0.22)))
  const lineP   = Math.min(1, prog / 0.85)

  return (
    <div ref={ref} style={{ height: '420vh' }}>
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-center px-20 py-16" style={{ background: BG }}>
        <div style={{ opacity: stagePs[0] }}>
          <p className="font-mono text-[0.75rem] mb-3 leading-[1.67] uppercase" style={{ color: GOLD }}>Training & Development</p>
          <h2 className="font-display font-bold mb-12 leading-[1.33] tracking-[-0.0333em]" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: INK }}>
            The path of transformation.
          </h2>
        </div>

        {/* Progress track */}
        <div className="relative mb-16" style={{ opacity: stagePs[0] }}>
          <div className="h-px w-full" style={{ background: BORDER }} />
          <div className="absolute top-0 left-0 h-px" style={{ width: `${lineP * 100}%`, background: GOLD, transition: 'none' }} />
          {STAGES.map((_, i) => (
            <div key={i} className="absolute top-0 -translate-y-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full transition-colors duration-500" style={{ left: `${(i / 4) * 100}%`, background: lineP > (i / 4) - 0.05 ? GOLD : BORDER, border: `2px solid ${BG}` }} />
          ))}
        </div>

        {/* Stage columns */}
        <div className="grid gap-8" style={{ gridTemplateColumns: '1.2fr 1fr 1fr 1fr 1.2fr' }}>
          {STAGES.map((stage, i) => (
            <div key={i} style={{ opacity: stagePs[i], transform: `translateY(${(1 - stagePs[i]) * 24}px)` }}>
              <div className="font-display font-bold mb-4 leading-[1.33] tracking-[-0.0333em]" style={{ fontSize: '3rem', color: GOLD }}>{stage.n}</div>
              <p className="font-display font-bold text-[1.125rem] mb-1 leading-[1.78]" style={{ color: INK }}>{stage.title}</p>
              <p className="font-mono mb-4 leading-[1.67] uppercase" style={{ fontSize: '0.75rem', color: INK4 }}>{stage.sub}</p>
              <p className="font-body text-[0.875rem] leading-[1.57]" style={{ color: INK3 }}>{stage.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-right" style={{ opacity: lineP > 0.9 ? 1 : 0, transition: 'opacity 0.8s' }}>
          <p className="font-body text-[0.875rem] font-normal italic leading-[1.57]" style={{ color: INK4 }}>Every overcomer walks this path — at their own pace, in their own time.</p>
        </div>
      </div>
    </div>
  )
}

// ── Section 6: Overcomers Wall ────────────────────────────────────────────

// ── Section 7: Ecosystem ──────────────────────────────────────────────────

function EcosystemSection() {
  const { ref, inView } = useInView(0.08)
  const [activeIdx, setActiveIdx] = useState<number | null>(null)

  return (
    <div ref={ref} className="py-30 px-20" style={{ background: BG }}>
      <div className="max-w-[1440px] mx-auto">
        <div className="mb-16">
          <p className="font-mono text-[0.75rem] mb-4 leading-[1.67] uppercase" style={{ color: GOLD, opacity: inView ? 1 : 0, transition: 'opacity 0.8s' }}>Community Partners</p>
          <h2 className="font-display font-bold leading-[1.33] tracking-[-0.0667em]" style={{ fontSize: 'clamp(2.5rem, 5.5vw, 4.5rem)', color: INK, opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(20px)', transition: 'opacity 0.9s 0.1s, transform 0.9s 0.1s' }}>
            No one walks alone.
          </h2>
          <p className="font-body text-[1rem] mt-5 font-normal max-w-lg leading-[1.5]" style={{ color: INK3, opacity: inView ? 1 : 0, transition: 'opacity 1s 0.2s' }}>
            Behind every overcomer is a web of support — organisations, communities, and individuals who believe the same thing THH does.
          </p>
        </div>

        <div className="grid grid-cols-12 gap-6 items-start">
          {/* Portrait */}
          <div className="col-span-2" style={{ opacity: inView ? 1 : 0, transition: 'opacity 1s 0.3s' }}>
            <div className="relative" style={{ aspectRatio: '3/4' }}>
              <img src="https://images.unsplash.com/photo-1542207342-464d0c94c21c?w=300&h=400&fit=crop&auto=format" alt="Overcomer" className="w-full h-full object-cover" style={{ filter: 'grayscale(100%) contrast(0.85) brightness(1.05)' }} />
              <div className="absolute inset-0" style={{ background: `linear-gradient(to top, ${BG2} 0%, transparent 55%)` }} />
              <div className="absolute bottom-4 left-4">
                <span className="font-mono leading-[1.67]" style={{ fontSize: '0.75rem', color: GOLD }}>I AM</span>
                <div className="font-display font-bold text-[2rem] leading-[1.5] tracking-[-0.025em]" style={{ color: INK }}>2,456</div>
              </div>
            </div>
            <p className="font-mono mt-3 text-center leading-[1.67] uppercase" style={{ fontSize: '0.75rem', color: INK5 }}>One person</p>
          </div>

          {/* Arrow */}
          <div className="col-span-1 flex items-center justify-center" style={{ paddingTop: '7.5rem', opacity: inView ? 1 : 0, transition: 'opacity 1s 0.45s' }}>
            <div className="h-px w-full relative" style={{ background: `${GOLD}55` }}>
              <div className="absolute right-0 top-0 w-1.5 h-1.5" style={{ borderRight: `1px solid ${GOLD}88`, borderTop: `1px solid ${GOLD}88`, transform: 'translateY(-50%) rotate(45deg)' }} />
            </div>
          </div>

          {/* THH hub */}
          <div className="col-span-2" style={{ opacity: inView ? 1 : 0, transition: 'opacity 1s 0.5s' }}>
            <div className="p-5 text-center flex flex-col justify-center min-h-[200px]" style={{ border: `1px solid ${GOLD}55`, background: GOLDA }}>
              <p className="font-mono mb-4 leading-[1.67] uppercase" style={{ fontSize: '0.75rem', color: GOLD }}>The Helping Hand</p>
              {['Residential Care', 'Caseworkers', 'Counsellors', 'Chaplains', 'Life Skills'].map(s => (
                <p key={s} className="font-body text-[0.75rem] mb-2 leading-[1.67]" style={{ color: INK3 }}>{s}</p>
              ))}
            </div>
          </div>

          {/* Arrow */}
          <div className="col-span-1 flex items-center justify-center" style={{ paddingTop: '4rem', opacity: inView ? 1 : 0, transition: 'opacity 1s 0.6s' }}>
            <div className="h-px w-full relative" style={{ background: `${GOLD}55` }}>
              <div className="absolute right-0 top-0 w-1.5 h-1.5" style={{ borderRight: `1px solid ${GOLD}88`, borderTop: `1px solid ${GOLD}88`, transform: 'translateY(-50%) rotate(45deg)' }} />
            </div>
          </div>

          {/* Partner tiles */}
          <div className="col-span-6 grid grid-cols-2 gap-2">
            {PARTNERS.map((partner, i) => (
              <div key={i} className="p-5 cursor-pointer" style={{ border: `1px solid ${activeIdx === i ? GOLD : BORDER}`, background: activeIdx === i ? GOLDA : BG2, opacity: inView ? 1 : 0, transition: `opacity 0.8s ${0.6 + i * 0.08}s, border-color 0.3s, background 0.3s` }} data-cursor="true" onMouseEnter={() => setActiveIdx(i)} onMouseLeave={() => setActiveIdx(null)}>
                <p className="font-mono mb-3 leading-[1.67] uppercase" style={{ fontSize: '0.75rem', color: GOLD }}>{partner.cat}</p>
                <div className="overflow-hidden" style={{ maxHeight: activeIdx === i ? '120px' : '0px', transition: 'max-height 0.4s ease' }}>
                  {partner.items.map((item, j) => <p key={j} className="font-body text-[0.75rem] mb-2 leading-[1.67]" style={{ color: INK3 }}>{item}</p>)}
                </div>
                {activeIdx !== i && <p className="font-body text-[0.75rem] leading-[1.67]" style={{ color: INK5 }}>{partner.items.length} partners — hover to see</p>}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 pt-10 text-center" style={{ borderTop: `1px solid ${BORDER}`, opacity: inView ? 1 : 0, transition: 'opacity 1s 0.8s' }}>
          <p className="font-display font-bold text-[2rem] leading-[1.5] tracking-[-0.025em]" style={{ color: INK }}>
            One man&apos;s support network is built by <span style={{ color: GOLD }}>hundreds</span>.
          </p>
        </div>
      </div>
    </div>
  )
}

// ── Section 8: Featured Story ─────────────────────────────────────────────
// The PAST phase uses a warm sepia-dark tone. The visual journey from
// warm-dark → bright ivory communicates restoration through colour.

// ── Section 9: Leadership ─────────────────────────────────────────────────

function LeadershipSection() {
  const { ref, inView } = useInView(0.08)
  const [hovIdx, setHovIdx] = useState<number | null>(null)

  const featured = LEADERSHIP.find(l => l.featured)!
  const others   = LEADERSHIP.filter(l => !l.featured)

  return (
    <div ref={ref} className="py-30 px-20" style={{ background: BG2 }}>
      <div className="max-w-[1440px] mx-auto">
        <div className="mb-16" style={{ opacity: inView ? 1 : 0, transition: 'opacity 0.8s' }}>
          <p className="font-mono text-[0.75rem] mb-4 leading-[1.67] uppercase" style={{ color: GOLD }}>People Behind THH</p>
          <h2 className="font-display font-bold leading-[1.33] tracking-[-0.0667em]" style={{ fontSize: 'clamp(2.5rem, 5.5vw, 4.5rem)', color: INK }}>
            40 years made by<br />the people who stayed.
          </h2>
        </div>

        {/* Featured ED */}
        <div className="grid grid-cols-12 gap-8 mb-16">
          <div className="col-span-4 relative" style={{ opacity: inView ? 1 : 0, transition: 'opacity 1s 0.2s' }}>
            <div className="relative" style={{ aspectRatio: '3/4' }}>
              <img src={featured.img} alt={featured.name} className="w-full h-full object-cover" style={{ filter: 'grayscale(20%) contrast(1.0) brightness(0.92)' }} />
              <div className="absolute inset-0" style={{ background: `linear-gradient(to top, ${BG2} 0%, rgba(234, 240, 248, 0.2) 40%, transparent 65%)` }} />
              <div className="absolute bottom-6 left-6">
                <p className="font-mono text-[0.75rem] leading-[1.67]" style={{ color: GOLD }}>{featured.role}</p>
                <p className="font-display font-bold text-[1.125rem] mt-1 leading-[1.78]" style={{ color: INK }}>{featured.name}</p>
                <p className="font-mono text-[0.75rem] mt-1 leading-[1.67]" style={{ color: INK3 }}>{featured.note}</p>
              </div>
            </div>
          </div>
          <div className="col-span-8 flex items-center" style={{ opacity: inView ? 1 : 0, transition: 'opacity 1s 0.4s' }}>
            <div className="pl-12">
              <div className="font-display font-bold mb-2 leading-[1.33] tracking-[-0.0667em]" style={{ fontSize: '4.5rem', color: GOLD, opacity: 0.22 }}>&ldquo;</div>
              <blockquote className="font-display font-bold leading-[1.4] tracking-[-0.04em]" style={{ fontSize: 'clamp(2rem, 2.8vw, 2.5rem)', color: INK, marginTop: '-1.5rem' }}>
                {featured.quote}
              </blockquote>
              <p className="font-mono text-[0.75rem] mt-8 leading-[1.67] uppercase" style={{ color: GOLD }}>— {featured.name}, {featured.role}</p>
            </div>
          </div>
        </div>

        {/* Others */}
        <div className="pt-12" style={{ borderTop: `1px solid ${BORDER}` }}>
          <p className="font-mono text-[0.75rem] mb-8 leading-[1.67] uppercase" style={{ color: INK5 }}>Leadership Team</p>
          <div className="grid grid-cols-4 gap-4">
            {others.map((person, i) => (
              <div key={i} className="relative overflow-hidden cursor-pointer" style={{ opacity: inView ? 1 : 0, transition: `opacity 0.8s ${0.4 + i * 0.1}s`, aspectRatio: '3/4' }} data-cursor="true" onMouseEnter={() => setHovIdx(i)} onMouseLeave={() => setHovIdx(null)}>
                <img src={person.img} alt={person.name} className="w-full h-full object-cover" style={{ filter: hovIdx === i ? 'grayscale(15%) contrast(1.0) brightness(0.9)' : 'grayscale(100%) contrast(0.85) brightness(1.05)', transform: hovIdx === i ? 'scale(1.04)' : 'scale(1)', transition: 'filter 0.6s, transform 0.6s' }} />
                <div className="absolute inset-0" style={{ background: `linear-gradient(to top, ${BG2} 0%, rgba(234, 240, 248, 0.25) 45%, transparent 70%)` }} />
                <div className="absolute bottom-5 left-5 right-5">
                  <p className="font-mono mb-1 leading-[1.67]" style={{ fontSize: '0.75rem', color: GOLD }}>{person.role}</p>
                  <p className="font-display font-bold text-[1.125rem] leading-[1.78]" style={{ color: INK }}>{person.name}</p>
                  <p className="font-body text-[0.75rem] mt-1 leading-[1.67]" style={{ color: INK3, opacity: hovIdx === i ? 1 : 0, transition: 'opacity 0.4s' }}>{person.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Section 10: Collective Impact ─────────────────────────────────────────

// ── Section 11: Organisation ──────────────────────────────────────────────

function OrganisationSection() {
  const { ref, inView } = useInView(0.05)
  const [showBoard,     setShowBoard]     = useState(false)
  const [expandedComm,  setExpandedComm]  = useState<number | null>(null)
  const [expandedGov,   setExpandedGov]   = useState<number | null>(null)
  const [orgNodes, setOrgNodes] = useState<Record<string, boolean>>({ exec: false, programmes: false, finance: false, community: false })
  const toggleNode = (k: string) => setOrgNodes(p => ({ ...p, [k]: !p[k] }))

  const row = { border: `1px solid ${BORDER}` }
  const hBg = (e: React.MouseEvent) => ((e.currentTarget as HTMLElement).style.background = BG3)
  const uBg = (e: React.MouseEvent) => ((e.currentTarget as HTMLElement).style.background = BG)
  const hBrd = (e: React.MouseEvent) => ((e.currentTarget as HTMLElement).style.borderColor = BORD2)
  const uBrd = (e: React.MouseEvent) => ((e.currentTarget as HTMLElement).style.borderColor = BORDER)

  return (
    <div ref={ref} className="py-30 px-20" style={{ background: BG2 }}>
      <div className="max-w-[1440px] mx-auto">

        {/* Intro */}
        <div className="mb-20 max-w-2xl" style={{ opacity: inView ? 1 : 0, transition: 'opacity 0.8s' }}>
          <p className="font-mono text-[0.75rem] mb-4 leading-[1.67] uppercase" style={{ color: GOLD }}>How THH Works</p>
          <h2 className="font-display font-bold leading-[1.33] tracking-[-0.0667em]" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', color: INK }}>The structure that<br />sustains the work.</h2>
          <p className="font-body text-[1rem] mt-6 leading-[1.5]" style={{ color: INK3 }}>Behind every overcomer is not just a person — but an organisation built over 40 years to make transformation possible.</p>
        </div>

        {/* Org Chart */}
        <div className="mb-20" style={{ opacity: inView ? 1 : 0, transition: 'opacity 0.9s 0.2s' }}>
          <p className="font-mono text-[0.75rem] mb-8 leading-[1.67] uppercase" style={{ color: INK5 }}>Organisation Chart</p>

          <button className="w-full text-left px-6 py-5 flex justify-between items-center mb-1" style={{ ...row, background: BG, transition: 'background 0.2s, border-color 0.2s' }} data-cursor="true" onMouseEnter={hBg} onMouseLeave={uBg} onClick={() => setShowBoard(!showBoard)}>
            <div>
              <span className="font-mono text-[0.75rem] leading-[1.67] uppercase" style={{ color: GOLD }}>Governing Level</span>
              <div className="font-display font-bold text-[1.125rem] mt-1 leading-[1.78]" style={{ color: INK }}>Board of Directors</div>
            </div>
            <span className="font-mono text-[0.875rem] shrink-0 ml-4 leading-[1.57]" style={{ color: INK4 }}>{showBoard ? '−' : '+'} {BOARD.length} members</span>
          </button>

          {showBoard && (
            <div className="mb-1" style={{ borderLeft: `1px solid ${BORDER}`, borderRight: `1px solid ${BORDER}`, borderBottom: `1px solid ${BORDER}` }}>
              {BOARD.map((m, i) => (
                <div key={i} className="px-8 py-4 grid grid-cols-12 items-center" style={{ borderTop: i > 0 ? `1px solid ${BORDER}` : undefined, background: BG }}>
                  <div className="col-span-7 flex items-center gap-4">
                    <span className="font-mono text-[0.75rem] w-28 shrink-0 leading-[1.67] uppercase" style={{ color: GOLD }}>{m.designation}</span>
                    <span className="font-display font-bold text-[1rem] leading-[1.5]" style={{ color: INK }}>{m.name}</span>
                  </div>
                  <div className="col-span-4 text-right"><p className="font-body text-[0.875rem] leading-[1.57]" style={{ color: INK3 }}>{m.profession}</p></div>
                  <div className="col-span-1 text-right"><p className="font-mono text-[0.75rem] leading-[1.67]" style={{ color: INK5 }}>Since {m.since}</p></div>
                </div>
              ))}
            </div>
          )}

          <div className="flex justify-center my-1"><div className="w-px h-5" style={{ background: BORDER }} /></div>

          <div className="mx-16">
            <button className="w-full text-left px-6 py-5 flex justify-between items-center" style={{ ...row, background: BG, transition: 'background 0.2s, border-color 0.2s' }} data-cursor="true" onMouseEnter={hBg} onMouseLeave={uBg} onClick={() => toggleNode('exec')}>
              <div>
                <span className="font-mono text-[0.75rem] leading-[1.67] uppercase" style={{ color: INK4 }}>Executive</span>
                <div className="font-display font-bold text-[1.125rem] mt-1 leading-[1.78]" style={{ color: INK }}>Ms Joyce Tan — Executive Director</div>
              </div>
              <span className="font-mono text-[0.875rem] shrink-0 ml-4 leading-[1.57]" style={{ color: INK4 }}>{orgNodes.exec ? '−' : '+ Expand'}</span>
            </button>
          </div>

          {orgNodes.exec && (
            <>
              <div className="flex justify-center my-1"><div className="w-px h-5" style={{ background: BORDER }} /></div>
              <div className="grid grid-cols-3 gap-2 mx-30">
                {[
                  { title: 'Deputy Director', name: 'Mr David Ng', sub: 'Programmes & Residential', key: 'programmes', detail: ['Residential Care Team (12)', 'Programme Officers (8)', 'Chaplaincy Services (4)'] },
                  { title: 'Director of Finance', name: 'Ms Rachel Chow', sub: 'Finance & Administration', key: 'finance', detail: ['Finance Officers (2)', 'Admin Team (3)', 'IT & Systems (1)'] },
                  { title: 'Head of Employment', name: 'Ms Grace Chen', sub: 'Employment & Community', key: 'community', detail: ['Employment Officers (4)', 'Community Liaison (2)', 'Volunteer Coordinator (1)'] },
                ].map((dept, i) => (
                  <button key={i} className="text-left px-5 py-4" style={{ ...row, background: BG, transition: 'background 0.2s, border-color 0.2s' }} data-cursor="true" onMouseEnter={hBg} onMouseLeave={uBg} onClick={() => toggleNode(dept.key)}>
                    <span className="font-mono leading-[1.67] uppercase" style={{ fontSize: '0.75rem', color: INK4 }}>{dept.title}</span>
                    <div className="font-display font-bold text-[1rem] mt-1 leading-[1.5]" style={{ color: INK }}>{dept.name}</div>
                    {orgNodes[dept.key] && (
                      <div className="mt-3 pt-3 space-y-1" style={{ borderTop: `1px solid ${BORDER}` }}>
                        {dept.detail.map((d, j) => <p key={j} className="font-body text-[0.75rem] leading-[1.67]" style={{ color: INK3 }}>{d}</p>)}
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Committees */}
        <div className="mb-16 pt-16" style={{ borderTop: `1px solid ${BORDER}`, opacity: inView ? 1 : 0, transition: 'opacity 0.9s 0.4s' }}>
          <p className="font-mono text-[0.75rem] mb-8 leading-[1.67] uppercase" style={{ color: INK5 }}>Committee Members</p>
          <div className="grid grid-cols-2 gap-2">
            {COMMITTEES.map((comm, i) => (
              <div key={i} style={row}>
                <button className="w-full text-left px-6 py-5 flex justify-between items-center" style={{ background: BG, transition: 'background 0.2s' }} data-cursor="true" onMouseEnter={hBg} onMouseLeave={uBg} onClick={() => setExpandedComm(expandedComm === i ? null : i)}>
                  <div>
                    <div className="font-display font-bold text-[1.125rem] leading-[1.78]" style={{ color: INK }}>{comm.name}</div>
                    <p className="font-mono text-[0.75rem] mt-1 leading-[1.67]" style={{ color: INK4 }}>Chair: {comm.chair}</p>
                  </div>
                  <span className="font-mono text-[1.125rem] shrink-0 ml-4 leading-[1.44]" style={{ color: GOLD }}>{expandedComm === i ? '−' : '+'}</span>
                </button>
                {expandedComm === i && (
                  <div className="px-6 pb-5 pt-4" style={{ borderTop: `1px solid ${BORDER}`, background: BG }}>
                    <p className="font-body text-[0.875rem] mb-4 leading-[1.57]" style={{ color: INK3 }}>{comm.desc}</p>
                    <div className="flex gap-10">
                      <div>
                        <p className="font-mono mb-1 leading-[1.67] uppercase" style={{ fontSize: '0.75rem', color: INK5 }}>Members</p>
                        <p className="font-body text-[0.875rem] leading-[1.57]" style={{ color: INK2 }}>{comm.members} committee members</p>
                      </div>
                      <div>
                        <p className="font-mono mb-1 leading-[1.67] uppercase" style={{ fontSize: '0.75rem', color: INK5 }}>Frequency</p>
                        <p className="font-body text-[0.875rem] leading-[1.57]" style={{ color: INK2 }}>{comm.meets}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Governance */}
        <div className="pt-16" style={{ borderTop: `1px solid ${BORDER}`, opacity: inView ? 1 : 0, transition: 'opacity 0.9s 0.6s' }}>
          <div className="flex justify-between items-end mb-10">
            <div>
              <p className="font-mono text-[0.75rem] mb-3 leading-[1.67] uppercase" style={{ color: INK5 }}>Corporate Governance</p>
              <h3 className="font-display font-bold leading-[1.33] tracking-[-0.0333em]" style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)', color: INK }}>Trust is the foundation<br />of 40 years.</h3>
            </div>
            <div className="px-5 py-3" style={{ border: `1px solid ${GOLD}66` }}>
              <span className="font-mono text-[0.75rem] block leading-[1.67]" style={{ color: GOLD }}>Enhanced Tier</span>
              <div className="font-body text-[0.75rem] mt-1 leading-[1.67]" style={{ color: INK4 }}>Charity Governance Framework</div>
            </div>
          </div>

          <div className="space-y-1 mb-8">
            {GOVERNANCE.map((item, i) => (
              <div key={i} style={row}>
                <button className="w-full text-left px-6 py-4 flex justify-between items-center" style={{ background: BG, transition: 'background 0.2s' }} data-cursor="true" onMouseEnter={hBg} onMouseLeave={uBg} onClick={() => setExpandedGov(expandedGov === i ? null : i)}>
                  <span className="font-display font-bold text-[1rem] leading-[1.5]" style={{ color: INK }}>{item.title}</span>
                  <span className="font-mono text-[1.125rem] shrink-0 ml-4 leading-[1.44]" style={{ color: GOLD }}>{expandedGov === i ? '−' : '+'}</span>
                </button>
                {expandedGov === i && (
                  <div className="px-6 pb-5 pt-4" style={{ borderTop: `1px solid ${BORDER}`, background: BG }}>
                    <p className="font-body text-[0.875rem] leading-[1.57]" style={{ color: INK3 }}>{item.content}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="flex gap-3">
            {['Annual Report 2024', 'Financial Statements', 'Governance Policy'].map(label => (
              <button key={label} className="font-mono text-[0.75rem] px-5 py-3 leading-[1.67] uppercase" style={{ border: `1px solid ${BORDER}`, color: INK3, background: BG, transition: 'all 0.3s' }} data-cursor="true"
                onMouseEnter={e => { const el = e.currentTarget; el.style.borderColor = GOLD; el.style.color = GOLD }}
                onMouseLeave={e => { const el = e.currentTarget; el.style.borderColor = BORDER; el.style.color = INK3 }}
              >{label}</button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Section 12: The Next Day ──────────────────────────────────────────────

// Designer note: "THH would like this section to be developed but kept hidden for now."
// Visitors never see it; add ?featured=1 to the homepage URL to preview it for review.
const SHOW_FEATURED_STORY =
  typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('featured') === '1'
// Dec 21 Figma: steps 1 and 2 have Moses' real photos; step 4 is still a placeholder in the
// design, so it keeps the sample. Photos are cut from the originals to the Figma crops;
// phones get the whole office shot, which is what the mobile frame shows.
const FEATURED_SAMPLE_IMAGE   = '/media/home/featured-sample.webp'
const MOSES_GARDEN_IMAGE      = '/media/home/moses-garden.webp'
const MOSES_OFFICE_IMAGE      = '/media/home/moses-office.webp'
const MOSES_OFFICE_WIDE_IMAGE = '/media/home/moses-office-wide.webp'

function FeaturedStory() {
  const ref  = useRef<HTMLDivElement>(null)
  const prog = useScrollProgress(ref)

  // On phones the floating date picker sits right where the photos are (over Moses' face),
  // so flag the body while any part of the story is on screen; home.css fades the picker out.
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => {
      document.body.toggleAttribute('data-story-on-screen', entry.isIntersecting)
    })
    io.observe(el)
    return () => {
      io.disconnect()
      document.body.removeAttribute('data-story-on-screen')
    }
  }, [])

  const phase  = prog < 0.18 ? 0 : prog < 0.36 ? 1 : prog < 0.54 ? 2 : prog < 0.74 ? 3 : 4
  const phaseP = phase === 0 ? prog / 0.18 : phase === 1 ? (prog - 0.18) / 0.18 : phase === 2 ? (prog - 0.36) / 0.18 : phase === 3 ? (prog - 0.54) / 0.2 : (prog - 0.74) / 0.26
  const pOp    = (ph: number) => phase === ph ? 1 : phase === ph + 1 ? Math.max(0, 1 - phaseP * 3) : 0

  // Figma "Featured story step 1-5" (1440 x 1080 each)
  const Figure = ({ label, value, unit }: { label: string; value: string; unit: string }) => (
    <div className="hm-story__figure">
      <span>{label}</span>
      <strong>{value}</strong>
      <span>{unit}</span>
    </div>
  )
  const Photo = ({ src, phoneSrc, alt = '' }: { src: string; phoneSrc?: string; alt?: string }) => (
    <div className="hm-story__photo">
      <picture>
        {phoneSrc && <source media="(max-width: 767px)" srcSet={phoneSrc} />}
        <img src={src} alt={alt} />
      </picture>
    </div>
  )

  return (
    <div ref={ref} style={{ height: '520vh' }}>
      <div className="sticky top-0 h-screen overflow-hidden" style={{ background: BG }}>

        <div className="hm-story__panel" style={{ opacity: phase === 0 ? 1 : phase === 1 ? Math.max(0, 1 - phaseP * 4) : 0 }}>
          <div className="hm-story__text">
            <Figure label="Featured story" value="9,420" unit="Days drug-free" />
            <p>Moses story begins with a number. But the number is not the beginning.</p>
          </div>
          <Photo src={MOSES_GARDEN_IMAGE} alt="Moses Arulandu in the garden" />
        </div>

        <div className="hm-story__panel hm-story__panel--blue" style={{ opacity: pOp(1) }}>
          <div className="hm-story__text">
            {/* only the mobile frame labels this step */}
            <span className="hm-story__label hm-phone-only">Past</span>
            <div className="hm-story__paragraphs">
              <p>Moses was fifteen when he began taking cannabis. Heroin followed. By his mid-twenties, both he and his twin brother were struggling with drug addiction.</p>
              <p>Treatment did not end his addiction. When he returned to drugs, his mother gave him a choice: return to rehabilitation or seek help at a halfway house. He chose the halfway house and stayed for two years.</p>
            </div>
          </div>
          <Photo src={MOSES_OFFICE_IMAGE} phoneSrc={MOSES_OFFICE_WIDE_IMAGE} alt="Moses Arulandu at his desk" />
        </div>

        <div className="hm-story__panel hm-story__panel--quote" style={{ opacity: pOp(2) }}>
          <div className="hm-story__quote">
            <div>
              <span>The turning point</span>
              <blockquote>&quot;I made a choice. I was tired of addiction as there was no peace.&quot;</blockquote>
              <p>Looking back on his recovery, Moses recalled a week of withdrawal and the decision to stay rather than walk away. Faith became central to his recovery, though surrendering fully to God took years of struggle. As he explained, &quot;I needed to surrender 100% to God.&quot;</p>
              <cite>— Moses Arulandu, Pastoral Staff, The Helping Hand</cite>
            </div>
            <p>The Helping Hand offered Moses a room, a community, and the slow work of becoming someone new.</p>
          </div>
        </div>

        <div className="hm-story__panel hm-story__panel--reverse hm-story__panel--blue" style={{ opacity: pOp(3) }}>
          <Photo src={FEATURED_SAMPLE_IMAGE} />
          <div className="hm-story__text">
            <Figure label="Present" value="9,420" unit="Days drug-free" />
            <ul className="hm-story__list">
              <li>Counsel other former offenders, supporting people facing struggles he had experienced himself.</li>
              <li>Recipient of the Beyond Second Chances Award 2021, the highest honour at the inaugural Yellow Ribbon Awards.</li>
            </ul>
          </div>
        </div>

        <div className="hm-story__panel hm-story__panel--count" style={{ opacity: phase === 4 ? 1 : 0, transition: 'opacity 1s' }}>
          <div>
            <span>I AM</span>
            <strong>9,420</strong>
            <em>AND COUNTING.</em>
            <p>Tomorrow, he will be 9,421</p>
          </div>
        </div>

        {/* Phase dots */}
        <div className="hm-story__dots absolute right-8 top-1/2 -translate-y-1/2 flex flex-col gap-3 z-20">
          {[0, 1, 2, 3, 4].map(i => (
            <div key={i} className="rounded-full transition-all duration-500" style={{ width: phase === i ? '20px' : '4px', height: '4px', background: phase === i ? GOLD : BORDER }} />
          ))}
        </div>
      </div>
    </div>
  )
}

// ── Section: Overcomers wall (Figma "The overcomers wall": 3 columns, 32px gaps) ──

// Tile placement from Figma: big 2x2 card, two singles on the right, a tall card bottom-right.
// Designer note: the four real story photos on 4 cards; the remaining 3 keep the stock images.
const WALL_TILES: { area: string; large?: boolean; person?: HomePersonKey; days?: number; img?: string; imgPosition?: string }[] = [
  { area: 'big', large: true, person: 'jason' },
  { area: 'r1', person: 'lee' },
  { area: 'r2', person: 'clement' },
  { area: 'a3', person: 'bobby', imgPosition: 'center 20%' },
  { area: 'b3', days: 730, img: '/media/home/stock-730.webp' },
  { area: 'tall', days: 1825, img: '/media/home/stock-1825.webp' },
  { area: 'b4', days: 730, img: '/media/home/stock-730.webp' },
]

function OvercomersWall({ onOpenStories }: { onOpenStories: () => void }) {
  const { ref, inView } = useInView(0.05)
  const [hovArea, setHovArea] = useState<string | null>(null)

  // Every card opens the 40 stories page. Ctrl/Cmd/Shift + click keeps the browser's new-tab behaviour.
  const openStories = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return
    event.preventDefault()
    onOpenStories()
  }

  return (
    <div id="home-stories" ref={ref} className="hm-wall home-stories-section">
      <div className="hm-wall__inner">
        <div className="hm-wall__head">
          <div className="hm-heading">
            <span className="hm-eyebrow">The Overcomers</span>
            <div className="hm-title">40 lives.<br />40 stories.</div>
          </div>
          <p className="hm-lead">Each number is a former resident of The Helping Hand — and the days they have walked free.</p>
        </div>

        <div className="hm-wall__grid">
          {WALL_TILES.map((tile, i) => {
            const person = tile.person ? HOME_PEOPLE[tile.person] : null
            const days = person ? person.days : tile.days ?? 0
            // hover (photo + name) only on the cards that have a real person behind them
            const isHov = person !== null && hovArea === tile.area
            return (
              <a
                key={tile.area}
                href="/stories"
                onClick={openStories}
                aria-label={`${person ? `${person.name}, ` : ''}${days.toLocaleString()} days drug-free: see the 40 stories`}
                className={`story-card${isHov ? ' is-hovered' : ''}${tile.large ? ' story-card--large' : ''}`}
                style={{ gridArea: tile.area, opacity: inView ? 1 : 0, transition: `opacity 0.7s ${i * 0.05}s` }}
                data-cursor="true"
                onMouseEnter={() => setHovArea(tile.area)}
                onMouseLeave={() => setHovArea(null)}
                onFocus={() => setHovArea(tile.area)}
                onBlur={() => setHovArea(null)}
              >
                {/* Figma "story card": photo at 20% on light blue by default, full photo + white fade + name on hover */}
                <img src={person ? person.img : tile.img} alt={person ? person.name : ''} className="story-card__image" style={tile.imgPosition ? { objectPosition: tile.imgPosition } : undefined} />
                <div className="story-card__fade" aria-hidden="true" />
                <div className="story-card__days">
                  <span>I AM</span>
                  <strong>{days.toLocaleString()}</strong>
                  <span>DAYS DRUG-FREE</span>
                </div>
                {person && (
                  <div className="story-card__person">
                    <span>{person.name}</span>
                  </div>
                )}
              </a>
            )
          })}

          <a href="/stories" onClick={openStories} className="hm-wall__more" style={{ gridArea: 'more' }} data-cursor="true">
            <strong>+ 33</strong>
            <span>MORE OVERCOMERS</span>
          </a>
        </div>
      </div>
    </div>
  )
}

// ── Section: Collective impact (Figma "Impact": 510px image | 628px copy, metrics 2x2) ──

function ImpactStat({ label, value, suffix = '', prefix = '' }: { label: string; value: number; suffix?: string; prefix?: string }) {
  const { ref, inView } = useInView()
  const count = useCounter(value, 2600, inView)
  return (
    <div ref={ref} className="hm-impact__metric">
      <strong>{prefix}{count.toLocaleString()}{suffix}</strong>
      <span>{label}</span>
    </div>
  )
}

// Same three stats on every screen; the desktop and mobile Figma frames only differ in the closing line.
function CollectiveImpact() {
  const { ref, inView } = useInView(0.1)
  return (
    <div ref={ref} className="hm-impact">
      <div className="hm-impact__row">
        <div className="hm-impact__image">
          <img src="/media/home/collective-impact.webp" alt="A resident raising both hands in front of The Helping Hand" style={{ opacity: inView ? 1 : 0, transition: 'opacity 1s' }} />
        </div>
        <div className="hm-impact__copy">
          <div className="hm-heading">
            <span className="hm-eyebrow">Collective Impact</span>
            <div className="hm-title">One day.<br />One life.<br /><em>40 years of<br />second chances.</em></div>
          </div>
          <div className="hm-impact__grid">
            <ImpactStat label="Residents Served"      value={3100} suffix="+" />
            <ImpactStat label="Hours of Work Therapy" value={95040} />
            <ImpactStat label="Years of restoration"  value={40} />
          </div>
        </div>
      </div>
      <p className="hm-impact__statement hm-desktop-only" style={{ opacity: inView ? 1 : 0, transition: 'opacity 1.2s 0.4s' }}>
        THH&apos;s story is not made of years. <em>It is made of people.</em>
      </p>
      <p className="hm-impact__statement hm-phone-only" style={{ opacity: inView ? 1 : 0, transition: 'opacity 1.2s 0.4s' }}>
        The Helping Hand&apos;s story is about <em>lives, powered by individuals&apos; faith, commitments to change, and community support.</em>
      </p>
    </div>
  )
}

// ── Next day / Beyond 40 (Figma "Next day": 628px centred column, gaps 120 / 48) ──

function NextDay() {
  const { ref, inView } = useInView(0.2)
  const [showPlus,   setShowPlus]   = useState(false)
  const [showLine,   setShowLine]   = useState(false)
  const [showResult, setShowResult] = useState(false)

  useEffect(() => {
    if (!inView) return
    const t1 = setTimeout(() => setShowPlus(true),   900)
    const t2 = setTimeout(() => setShowLine(true),  1700)
    const t3 = setTimeout(() => setShowResult(true), 2400)
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3) }
  }, [inView])

  return (
    <div ref={ref} className="hm-next">
      <div className="hm-next__inner">
        <div className="hm-next__story">
          <span className="hm-next__eyebrow">Beyond 40</span>
          <div className="hm-next__sum" style={{ borderBottomColor: showLine ? '#d9dee6' : 'transparent' }}>
            <strong>14,600</strong>
            <em style={{ opacity: showPlus ? 1 : 0, transform: showPlus ? 'translateY(0)' : 'translateY(16px)' }}>+1</em>
          </div>
          <strong className="hm-next__result" style={{ opacity: showResult ? 1 : 0, transform: showResult ? 'translateY(0)' : 'translateY(24px)' }}>14,601</strong>
          <div className="hm-next__copy">
            <p>40 years is not the end of the story.</p>
            <p>Tomorrow, we count another day.</p>
          </div>
        </div>
        <div className="hm-next__cta">
          <span>Be Part of the Next Chapter</span>
          <div>
            {/* links from the Figma annotations */}
            {[
              { label: 'Donate', href: 'https://thehelpinghand.org.sg/donate/', primary: true, arrow: true },
              { label: 'Volunteer with us', href: 'https://thehelpinghand.org.sg/get-involved/volunteer/', primary: false, arrow: true },
              { label: 'Connect with us', href: 'mailto:partnerships@thehelpinghand.org.sg', primary: false, arrow: false },
            ].map(({ label, href, primary, arrow }) => (
              <a
                key={label}
                href={href}
                className={`thh-button ${primary ? 'thh-button--primary' : 'thh-button--secondary'}`}
                {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
                data-cursor="true"
              >
                {label}{arrow && <> <i aria-hidden="true">↗</i></>}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Donor Impact Teaser (Figma "Donor impact": 708px photo | copy at x 840, 519px) ──

function DonorImpactTeaser({ onExplore }: { onExplore: () => void }) {
  const { ref, inView } = useInView(0.16)
  return (
    <div ref={ref} className="hm-teaser">
      <div className="hm-teaser__image">
        {/* Dec 21 Figma zooms in on the gardener (desktop only); phones keep the wide original */}
        <picture>
          <source media="(max-width: 767px)" srcSet="/media/home/donor-teaser.webp" />
          <img src="/media/home/donor-teaser-desktop.webp" alt="A resident tending plants in the garden" />
        </picture>
      </div>
      <div className="hm-teaser__copy" style={{ opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(24px)' }}>
        <div className="hm-heading">
          <span className="hm-eyebrow">Impact brings lasting change</span>
          <div className="hm-title">See what<br />support<br /><em>makes possible.</em></div>
        </div>
        <p className="hm-lead">Discover how donors and partners have supported THH’s work — and how funding is translated into programmes, outcomes and lasting impact.</p>
        <button type="button" className="thh-button thh-button--primary" onClick={onExplore} data-cursor="true">
          Explore our impact
        </button>
      </div>
    </div>
  )
}

// ── App ───────────────────────────────────────────────────────────────────

export default function App() {
  const [path, setPath] = useState(window.location.pathname)

  useEffect(() => {
    const handlePopState = () => {
      setPath(window.location.pathname)
      window.scrollTo(0, 0)
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  // nextPath may carry a #fragment (e.g. /stories#story-listing): the page is chosen by the
  // pathname only; the stories listing scrolls to the fragment itself once it has rendered.
  const navigate = (nextPath: string) => {
    const pathname = nextPath.split('#')[0] || '/'
    if (window.location.pathname + window.location.hash !== nextPath) {
      window.history.pushState({}, '', nextPath)
      setPath(pathname)
    }
    window.scrollTo(0, 0)
  }


  const page = path === '/stories' || path.startsWith('/stories/')
    ? <Suspense fallback={null}><StoriesPages path={path} onNavigate={navigate} /></Suspense>
    : path === '/journey'
    ? <HistoryPage />
    : path === '/impact'
      ? <DonorImpactPage onHome={() => navigate('/')} />
      : (
        <div className="home-page" style={{ background: BG, color: INK }}>
          <CustomCursor />
          <PageProgressBar />
          <DrugFreeDatePicker />
          <AnniversarySequence />
          {SHOW_FEATURED_STORY && <FeaturedStory />}
          <OvercomersWall onOpenStories={() => navigate('/stories')} />
          <CollectiveImpact />
          <DonorImpactTeaser onExplore={() => navigate('/impact')} />
          <NextDay />
        </div>
      )

  return (
    <>
      <HomeHeader currentPath={path} onNavigate={navigate} />
      {page}
      <SiteFooter />
    </>
  )
}
