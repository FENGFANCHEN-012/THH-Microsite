import logoIam40 from "./assets/logo-iam40.png"

// Shared footer for every page (Figma "footer" component): logo, 1px rule, credits.
export default function SiteFooter() {
  return (
    <footer className="site-footer">
      {/* Figma "logo" (size l): 160 x 70 image, 16/8 padding */}
      <img className="site-footer__logo" src={logoIam40} alt="I AM 40, The Helping Hand" />
      <div className="site-footer__credits">
        <strong>A Better.sg Project</strong>
        <p>
          <span>Volunteer designers: Amber &amp; Noah</span>
          <span className="site-footer__sep" aria-hidden="true"> · </span>
          <span>Volunteer developer: Billy</span>
        </p>
      </div>
    </footer>
  )
}
