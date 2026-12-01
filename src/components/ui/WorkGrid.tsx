import { useEffect, useRef, useState } from "react"

export interface WorkItem {
  title: string
  image: string
  position?: string
  href?: string
}

export function WorkGrid({ items }: { items: WorkItem[] }) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [paused, setPaused] = useState(false)

  const move = (direction: number) => {
    const track = trackRef.current
    if (!track) return

    const card = track.querySelector(".work-card") as HTMLElement
    if (!card) return

    const gap = parseFloat(getComputedStyle(track).gap) || 0
    const step = card.offsetWidth + gap

    track.scrollBy({
      left: direction * step,
      behavior: "smooth",
    })

    setPaused(true)

    window.setTimeout(() => setPaused(false), 2000)
  }

  useEffect(() => {
    const track = trackRef.current
    if (!track || items.length === 0) return

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    )

    if (reducedMotion.matches) return

    let animationId = 0
    let previousTime = 0
    let offset = 0

    const speed = 0.035

    const animate = (time: number) => {
      if (!previousTime) previousTime = time

      const delta = Math.min(time - previousTime, 40)
      previousTime = time

      if (!paused && !reducedMotion.matches) {
        offset += delta * speed

        const firstGroup = track.querySelector(
          ".work-grid__group"
        ) as HTMLElement

        if (firstGroup) {
          const width = firstGroup.offsetWidth

          if (width > 0) {
            offset %= width
            track.scrollLeft = offset + width
          }
        }
      }

      animationId = requestAnimationFrame(animate)
    }

    animationId = requestAnimationFrame(animate)

    return () => cancelAnimationFrame(animationId)
  }, [paused, items.length])

  const renderCards = (duplicate = false) =>
    items.map((item, index) => (
      <article
        className="work-card"
        key={`${duplicate ? "copy" : "main"}-${index}`}
        aria-hidden={duplicate || undefined}
      >
        <a
          className="work-card__link"
          href={item.href || undefined}
          tabIndex={duplicate ? -1 : undefined}
          onClick={!item.href ? (event) => event.preventDefault() : undefined}
        >
          <img
            src={item.image}
            alt={item.title}
            style={{ objectPosition: item.position || "center" }}
            draggable={false}
          />

          <div className="work-card__shade" />

          <div className="work-card__label">
            <span>{String(index + 1).padStart(2, "0")}</span>
            <h3>{item.title}</h3>
          </div>
        </a>
      </article>
    ))

  return (
    <div
      className="work-carousel-shell"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => {
        window.setTimeout(() => setPaused(false), 2000)
      }}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setPaused(false)
        }
      }}
    >
      <div
        className="work-carousel"
        ref={trackRef}
        role="region"
        aria-label="Work categories"
        tabIndex={0}
      >
        <div className="work-grid">
          <div className="work-grid__group" aria-hidden="true">
            {renderCards(true)}
          </div>

          <div className="work-grid__group">
            {renderCards()}
          </div>

          <div className="work-grid__group" aria-hidden="true">
            {renderCards(true)}
          </div>
        </div>
      </div>

      <div className="work-carousel__controls">
        <button
          type="button"
          className="work-carousel__button"
          aria-label="Previous category"
          onClick={() => move(-1)}
        >
          &#8592;
        </button>

        <button
          type="button"
          className="work-carousel__button"
          aria-label="Next category"
          onClick={() => move(1)}
        >
          &#8594;
        </button>
      </div>
    </div>
  )
}
