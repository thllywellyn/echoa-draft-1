import { useEffect, useState } from "react"
import { ArrowUp } from "lucide-react"

const ASSET_BASE = "/assets"

export function Footer() {
  const [showScrollToTop, setShowScrollToTop] = useState(false)

  useEffect(() => {
    const updateVisibility = () => setShowScrollToTop(window.scrollY > 300)
    updateVisibility()
    window.addEventListener("scroll", updateVisibility, { passive: true })
    return () => window.removeEventListener("scroll", updateVisibility)
  }, [])

  return (
    <footer>
      <div className="section-shell">
        <div className="footer-grid">
          <div>
            <img
              className="footer-logo"
              src={`${ASSET_BASE}/echoa_white.webp`}
              alt="Echoa"
            />
            <p className="footer-caption">
              Brand Content Company
              <br />
              91+ 81687828570
            </p>
          </div>
          <nav aria-label="Footer navigation">
            <span className="footer-heading">Page</span>
            <a href="/#work">Work</a>
            <a href="/#services">Services</a>
            <a href="/about/">About</a>
            <a href="/#contact">Contact</a>
            <a href="/terms/">Terms &amp; Conditions</a>
          </nav>
          <div className="footer-links">
            <span className="footer-heading">Social Media</span>
            <a href="mailto:hello@echoa.in">hello@echoa.in</a>
            <a
              href="https://www.instagram.com/echoa.in/"
              target="_blank"
              rel="noreferrer"
            >
              Instagram ↗
            </a>
            <a
              href="https://www.linkedin.com/company/echoa-in/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
            <a
              href="https://api.whatsapp.com/send/?phone=918168782857&text=Hi+ECHOA%21+I%27d+love+to+connect"
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp ↗
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 ECHOA</span>
          <span>Ideas create a ripple.</span>
        </div>
      </div>
      <button
        className={`scroll-to-top${showScrollToTop ? " is-visible" : ""}`}
        type="button"
        aria-label="Scroll to top"
        aria-hidden={!showScrollToTop}
        tabIndex={showScrollToTop ? 0 : -1}
        onClick={() =>
          window.scrollTo({
            top: 0,
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
              .matches
              ? "auto"
              : "smooth",
          })
        }
      >
        <ArrowUp aria-hidden="true" size={20} strokeWidth={2} />
      </button>
    </footer>
  )
}
