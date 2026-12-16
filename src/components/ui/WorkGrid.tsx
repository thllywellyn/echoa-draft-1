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

  const resumeTimer = useRef<number | undefined>(undefined)
  const touching = useRef(false)
  const hovering = useRef(false)
  const focused = useRef(false)

  // Distance after which the content repeats (includes any gap between groups)
  const getLoopWidth = (track: HTMLDivElement) => {
    const groups = track.querySelectorAll<HTMLElement>(".work-grid__group")
    return groups.length > 1 ? groups[1].offsetLeft - groups[0].offsetLeft : 0
  }

  // Pause, then resume only once the user has been idle for `delay`
  const hold = (delay = 1000) => {
    setPaused(true)
    window.clearTimeout(resumeTimer.current)
    resumeTimer.current = window.setTimeout(() => {
      if (touching.current || hovering.current || focused.current) return
      setPaused(false)
    }, delay)
  }

  const move = (direction: number) => {
    const track = trackRef.current
    if (!track) return

    const card = track.querySelector(".work-card") as HTMLElement
    if (!card) return

    const gap = parseFloat(getComputedStyle(card.parentElement!).columnGap) || 0
    const step = card.offsetWidth + gap

    // Jump back to the middle copy first so the arrows never hit an end
    const width = getLoopWidth(track)
    if (width > 0) {
      if (track.scrollLeft < width) track.scrollLeft += width
      else if (track.scrollLeft >= width * 2) track.scrollLeft -= width
    }

    hold()

    track.scrollBy({
      left: direction * step,
      behavior: "smooth",
    })
  }

  useEffect(() => () => window.clearTimeout(resumeTimer.current), [])

  useEffect(() => {
    const track = trackRef.current
    if (!track || items.length === 0 || paused) return

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    )

    if (reducedMotion.matches) return

    const grid = track.querySelector(".work-grid") as HTMLElement

    let animationId = 0
    let previousTime = 0
    let offset = -1

    const speed = 0.035

    const animate = (time: number) => {
      if (!previousTime) previousTime = time

      const delta = Math.min(time - previousTime, 40)
      previousTime = time

      const width = getLoopWidth(track)

      if (width > 0 && !reducedMotion.matches) {
        // Start from wherever the user left the track
        if (offset < 0) offset = track.scrollLeft % width

        offset = (offset + delta * speed) % width

        // Safari rounds scrollLeft to whole pixels, so the
        // fraction is applied as a GPU transform instead
        const whole = Math.floor(offset)
        track.scrollLeft = whole + width
        grid.style.transform = `translate3d(${whole - offset}px, 0, 0)`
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
            decoding="async"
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
      onPointerEnter={(event) => {
        // Touch devices fake hover, so react to a real mouse only
        if (event.pointerType !== "mouse") return
        hovering.current = true
        setPaused(true)
      }}
      onPointerLeave={(event) => {
        if (event.pointerType !== "mouse") return
        hovering.current = false
        hold(0)
      }}
      onTouchStart={() => {
        touching.current = true
        window.clearTimeout(resumeTimer.current)
        setPaused(true)
      }}
      onTouchEnd={() => {
        touching.current = false
        hold()
      }}
      onTouchCancel={() => {
        touching.current = false
        hold()
      }}
      onFocus={(event) => {
        // Keyboard focus only; a tap must not freeze the carousel
        if (!event.target.matches(":focus-visible")) return
        focused.current = true
        setPaused(true)
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          focused.current = false
          hold(0)
        }
      }}
    >
      <div
        className="work-carousel"
        ref={trackRef}
        role="region"
        aria-label="Work categories"
        tabIndex={0}
        onScroll={() => {
          // Keeps extending the pause while momentum scrolling continues
          if (paused) hold()
        }}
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
