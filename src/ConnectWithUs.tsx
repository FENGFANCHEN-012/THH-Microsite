import { useRef, useState } from "react"

const PARTNERSHIPS_EMAIL = "partnerships@thehelpinghand.org.sg"
// Webmail pages that open a new message with the To field filled in; no installed email app needed
const WEBMAIL = [
  { label: "Open in Gmail", href: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PARTNERSHIPS_EMAIL)}` },
  { label: "Open in Outlook", href: `https://outlook.office.com/mail/deeplink/compose?to=${encodeURIComponent(PARTNERSHIPS_EMAIL)}` },
]

// "Connect with us" opens a new message in the visitor's email app. A web page cannot tell whether
// the visitor has an email app set up, so the click also shows webmail links and the address with a copy button.
export default function ConnectWithUs({ variant }: { variant: "primary" | "secondary" }) {
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const addressRef = useRef<HTMLElement>(null)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PARTNERSHIPS_EMAIL)
      setCopied(true)
    } catch {
      // Clipboard blocked: select the address so the visitor can copy it by hand
      if (addressRef.current) window.getSelection()?.selectAllChildren(addressRef.current)
    }
  }

  return (
    <>
      <a
        className={`thh-button thh-button--${variant}`}
        href={`mailto:${PARTNERSHIPS_EMAIL}`}
        onClick={() => setOpen(true)}
        data-cursor="true"
      >
        Connect with us
      </a>
      {open && (
        <div className="thh-email-note" role="status">
          <span>Email app did not open? Write to <strong ref={addressRef}>{PARTNERSHIPS_EMAIL}</strong></span>
          {WEBMAIL.map(({ label, href }) => (
            <a key={label} href={href} target="_blank" rel="noreferrer">{label}</a>
          ))}
          <button type="button" onClick={copy}>{copied ? "Copied" : "Copy email"}</button>
        </div>
      )}
    </>
  )
}
