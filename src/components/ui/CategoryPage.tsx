import { useEffect, useState } from "react"
import { Footer, Header } from "../layout"
import { DeferredVideo } from "./DeferredVideo"
import {
  getGalleryManifest,
  type Category,
  type GalleryMedia,
} from "../../data/galleryManifest"

type GalleryItem = GalleryMedia
type GalleryLoadState =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "success"; items: GalleryItem[] }

function shuffleItems<T>(items: T[]): T[] {
  const shuffled = [...items]
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1))
    const currentItem = shuffled[index]
    shuffled[index] = shuffled[swapIndex]
    shuffled[swapIndex] = currentItem
  }
  return shuffled
}

function shuffleGalleryItems(items: GalleryItem[]): GalleryItem[] {
  const photos = shuffleItems(items.filter((item) => item.type === "image"))
  const videos = shuffleItems(items.filter((item) => item.type === "video"))
  const videoSlots = Array.from({ length: photos.length + 1 }, () => [] as GalleryItem[])
  const slotOrder = shuffleItems(videoSlots.map((_, index) => index))

  videos.forEach((video, index) => {
    videoSlots[slotOrder[index % slotOrder.length]].push(video)
  })

  return videoSlots.flatMap((slot, index) => [
    ...shuffleItems(slot),
    ...(photos[index] ? [photos[index]] : []),
  ])
}

export function CategoryPage({
  category,
  heroImage,
}: {
  category: Category
  heroImage: string
}) {
  const [selected, setSelected] = useState<number | null>(null)
  const [isMobileGallery, setIsMobileGallery] = useState(() =>
    window.matchMedia("(max-width: 560px)").matches,
  )
  const [galleryState, setGalleryState] = useState<GalleryLoadState>({
    status: "loading",
  })
  const [retryCount, setRetryCount] = useState(0)
  const titles: Record<Category, string> = {
    fashion: "Fashion",
    jewellery: "Jewellery",
    beauty: "Beauty",
    lifestyle: "Home and Living",
    accessories: "Accessories",
    "food-and-beverages": "Food and Beverages",
    "pet-care": "Pet Care",
  }
  const title = titles[category]
  const gallery = galleryState.status === "success" ? galleryState.items : []
  const galleryLayoutCategory =
    category === "accessories" ||
    category === "food-and-beverages" ||
    category === "pet-care"
      ? "jewellery"
      : category

  useEffect(() => {
    let active = true

    getGalleryManifest()
      .then((manifest) => {
        if (active) {
          setGalleryState({
            status: "success",
            items: shuffleGalleryItems(manifest.categories[category]),
          })
        }
      })
      .catch((cause: unknown) => {
        if (!active) return
        setGalleryState({
          status: "error",
          message:
            cause instanceof Error
              ? cause.message
              : "An unexpected error occurred while loading the gallery.",
        })
      })

    return () => {
      active = false
    }
  }, [category, retryCount])

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 560px)")
    const updateGalleryLayout = () => setIsMobileGallery(mediaQuery.matches)
    mediaQuery.addEventListener("change", updateGalleryLayout)
    return () => mediaQuery.removeEventListener("change", updateGalleryLayout)
  }, [])

  useEffect(() => {
    if (selected === null) return
    const closeOnKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null)
      if (event.key === "ArrowRight") setSelected((selected + 1) % gallery.length)
      if (event.key === "ArrowLeft") {
        setSelected((selected - 1 + gallery.length) % gallery.length)
      }
    }
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", closeOnKey)
    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", closeOnKey)
    }
  }, [selected, gallery.length])

  const retryGallery = () => {
    setGalleryState({ status: "loading" })
    setRetryCount((count) => count + 1)
  }

  const renderGalleryItem = (item: GalleryItem, index: number) => {
    const className = [
      "category-gallery__item",
      item.type === "video" && "category-gallery__item--video",
      "category-gallery__item--auto",
    ]
      .filter(Boolean)
      .join(" ")

    return (
      <button
        type="button"
        className={className}
        key={item.id}
        onClick={() => setSelected(index)}
        aria-label={`View ${title} item ${index + 1}`}
      >
        {item.type === "video" ? (
          <DeferredVideo src={item.url} />
        ) : (
          <img
            src={item.url}
            alt=""
            // loading="lazy"
            decoding="async"
          />
        )}
        <span>View</span>
      </button>
    )
  }

  const galleryContent =
    galleryState.status === "loading" ? (
      <p className="category-gallery__state" role="status">
        Loading work…
      </p>
    ) : galleryState.status === "error" ? (
      <div className="category-gallery__state" role="alert">
        <p>Unable to load this gallery: {galleryState.message}</p>
        <button type="button" onClick={retryGallery}>
          Try again
        </button>
      </div>
    ) : gallery.length === 0 ? (
      <p className="category-gallery__state" role="status">
        More work coming soon.
      </p>
    ) : (
      <div
        className={
          isMobileGallery
            ? "category-gallery__mobile-masonry"
            : "category-gallery__block category-gallery__block--auto"
        }
      >
        {gallery.map((item, index) => renderGalleryItem(item, index))}
      </div>
    )

  return (
    <main className="category-page">
      <Header />
      <section className={`category-hero category-hero--${category}`}>
        <img
          className={category === "fashion" ? "category-hero__fashion-image" : undefined}
          src={heroImage}
          alt=""
          fetchPriority="high"
          decoding="async"
        />
        <div className="category-hero__shade" />
        <h1>{title}</h1>
      </section>

      <section className="category-content section-shell" id="work">
        <div className="category-intro">
          <p>The work.</p>
          <h2>
            Work that leaves
            <br />
            an impression.
          </h2>
        </div>
        <div
          className={`category-gallery category-gallery--${galleryLayoutCategory}`}
          aria-label={`${title} portfolio`}
        >
          {galleryContent}
        </div>
      </section>

      <Footer />

      {selected !== null && (
        <div
          className="category-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${title} image viewer`}
        >
          <button
            className="category-lightbox__backdrop"
            onClick={() => setSelected(null)}
            aria-label="Close viewer"
          />
          <button
            className="category-lightbox__close"
            onClick={() => setSelected(null)}
          >
            Close
          </button>
          <button
            className="category-lightbox__arrow category-lightbox__arrow--previous"
            onClick={() => setSelected((selected - 1 + gallery.length) % gallery.length)}
            aria-label="Previous item"
          >
            ←
          </button>
          {gallery[selected].type === "video" ? (
            <video
              src={gallery[selected].url}
              autoPlay
              muted
              loop
              controls
              playsInline
            />
          ) : (
            <img
              src={gallery[selected].url}
              alt={`${title} item ${selected + 1}`}
            />
          )}
          <button
            className="category-lightbox__arrow category-lightbox__arrow--next"
            onClick={() => setSelected((selected + 1) % gallery.length)}
            aria-label="Next item"
          >
            →
          </button>
          <p>{String(selected + 1).padStart(2, "0")} / {gallery.length}</p>
        </div>
      )}
    </main>
  )
}
