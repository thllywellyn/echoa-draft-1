import { useEffect, useRef, useState, type ReactNode } from "react"
import { Footer, Header } from "../components/layout"
import { sections, type ContentItem } from "./termsContent"
import "./TermsPage.css"

const assets = "/assets"
const logo = `${assets}/b9e70.png`
const wave = `${assets}/0bf8e.png`

function renderBody(body: ContentItem[]) {
  const content: ReactNode[] = []

  for (let index = 0; index < body.length;) {
    if (body[index].kind === "bullet") {
      const items = []
      while (index < body.length && body[index].kind === "bullet") {
        items.push(<li key={index}>{body[index].text}</li>)
        index += 1
      }
      content.push(<ul key={`list-${index}`}>{items}</ul>)
    } else {
      content.push(<p key={index}>{body[index].text}</p>)
      index += 1
    }
  }

  return content
}

export default function TermsPage() {
  const [openSections, setOpenSections] = useState<Set<string>>(new Set())
  const [activeSection, setActiveSection] = useState<string | null>(null)
  const [topicMenuOpen, setTopicMenuOpen] = useState(false)
  const topicMenuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!topicMenuOpen) return

    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!topicMenuRef.current?.contains(event.target as Node)) {
        setTopicMenuOpen(false)
      }
    }
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setTopicMenuOpen(false)
    }

    document.addEventListener("pointerdown", closeOnOutsideClick)
    document.addEventListener("keydown", closeOnEscape)
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick)
      document.removeEventListener("keydown", closeOnEscape)
    }
  }, [topicMenuOpen])

  const toggleSection = (number: string) => {
    setActiveSection(number)
    setOpenSections((current) => {
      const next = new Set(current)
      if (next.has(number)) next.delete(number)
      else next.add(number)
      return next
    })
  }

  const openAndScrollToSection = (number: string) => {
    setActiveSection(number)
    setOpenSections((current) => new Set(current).add(number))
    window.requestAnimationFrame(() => {
      document.getElementById(number)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    })
  }

  return (
    <>
      <Header />
      <main className="terms-page" id="top">
        <section className="terms-hero" aria-labelledby="page-title">
          <div className="terms-hero-copy">
            <h1 id="page-title">
              Terms &amp;
              <br />
              Conditions.
            </h1>
            <p>We create content that gives brands a presence.</p>
          </div>
          <div className="terms-hero-art" aria-hidden="true">
            <img src={logo} alt="" />
          </div>
        </section>

        <div className="legal-layout">
          <article className="legal-content">
            <div className="topic-navigator" ref={topicMenuRef}>
              <button
                className="topic-navigator-trigger"
                type="button"
                aria-expanded={topicMenuOpen}
                aria-controls="topic-flyout"
                aria-haspopup="menu"
                onClick={() => setTopicMenuOpen((open) => !open)}
              >
                <span className="topic-navigator-label">
                  <span>Terms &amp; Conditions</span>
                  <strong>
                    {activeSection
                      ? sections.find(
                          (section) => section.number === activeSection,
                        )?.title
                      : "Browse all topics"}
                  </strong>
                </span>
                <span className="topic-navigator-count">
                  {sections.length} topics
                </span>
                <span className="topic-navigator-arrow" aria-hidden="true" />
              </button>
              <nav
                className={
                  topicMenuOpen ? "topic-flyout is-open" : "topic-flyout"
                }
                id="topic-flyout"
                aria-label="Terms topics"
              >
                <div className="topic-flyout-heading">
                  <p>Jump to a topic</p>
                  <span>Select a section to open it</span>
                </div>
                <ol role="menu">
                  {sections.map((section) => (
                    <li key={section.number} role="none">
                      <a
                        className={
                          activeSection === section.number ? "is-active" : ""
                        }
                        href={`#${section.number}`}
                        role="menuitem"
                        onClick={(event) => {
                          event.preventDefault()
                          setTopicMenuOpen(false)
                          openAndScrollToSection(section.number)
                        }}
                      >
                        <span>{section.number}</span>
                        {section.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </div>

            {sections.map((section) => (
              <section
                className={
                  openSections.has(section.number)
                    ? "legal-section is-expanded"
                    : "legal-section"
                }
                id={section.number}
                data-number={section.number}
                key={section.number}
              >
                <h2>
                  <button
                    className="topic-toggle"
                    type="button"
                    aria-expanded={openSections.has(section.number)}
                    aria-controls={`topic-${section.number}`}
                    onClick={() => toggleSection(section.number)}
                  >
                    <span className="topic-number">{section.number}</span>
                    <span className="topic-title">{section.title}</span>
                    <span className="topic-icon" aria-hidden="true" />
                  </button>
                </h2>
                <div
                  className="section-panel"
                  id={`topic-${section.number}`}
                  aria-hidden={!openSections.has(section.number)}
                >
                  <div className="section-copy">
                    <div className="section-body">{renderBody(section.body)}</div>
                  </div>
                </div>
              </section>
            ))}

            <p className="publication-note">
              Effective date, last-updated date, operating entity and business
              address are to be confirmed by ECHOA before publication.
            </p>
          </article>
        </div>

        <div className="terms-page-wave" aria-hidden="true">
          <img src={wave} alt="" />
        </div>
      </main>
      <Footer />
    </>
  )
}
