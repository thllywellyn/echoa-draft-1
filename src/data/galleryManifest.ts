export const categories = [
  "fashion",
  "jewellery",
  "beauty",
  "lifestyle",
  "accessories",
  "food-and-beverages",
  "pet-care",
] as const

export type Category = (typeof categories)[number]

export type GalleryMedia = {
  id: string
  name: string
  type: "image" | "video"
  url: string
}

export type GalleryManifest = {
  updatedAt: string
  categories: Record<Category, GalleryMedia[]>
}

const manifestUrl = "https://media-echoa.sana.codes/gallery-manifest.json"
let cachedManifest: GalleryManifest | undefined
let manifestRequest: Promise<GalleryManifest> | undefined

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null
}

function parseManifest(value: unknown): GalleryManifest {
  if (!isRecord(value) || !isRecord(value.categories)) {
    throw new Error("The gallery manifest has an invalid structure.")
  }

  const parsedCategories = {} as Record<Category, GalleryMedia[]>

  for (const category of categories) {
    const items = value.categories[category]
    if (!Array.isArray(items)) {
      throw new Error(`The gallery manifest is missing the ${category} category.`)
    }

    parsedCategories[category] = items.map((item, index) => {
      if (
        !isRecord(item) ||
        typeof item.id !== "string" ||
        typeof item.name !== "string" ||
        (item.type !== "image" && item.type !== "video") ||
        typeof item.url !== "string"
      ) {
        throw new Error(
          `The gallery manifest contains an invalid ${category} item at position ${index + 1}.`,
        )
      }

      let url: URL
      try {
        url = new URL(item.url)
      } catch {
        throw new Error(
          `The gallery manifest contains an invalid media URL in ${category}.`,
        )
      }

      if (url.protocol !== "https:") {
        throw new Error(
          `The gallery manifest contains a non-secure media URL in ${category}.`,
        )
      }

      return {
        id: item.id,
        name: item.name,
        type: item.type,
        url: url.href,
      }
    })
  }

  return {
    updatedAt: typeof value.updatedAt === "string" ? value.updatedAt : "",
    categories: parsedCategories,
  }
}

export function getGalleryManifest(): Promise<GalleryManifest> {
  if (cachedManifest) return Promise.resolve(cachedManifest)

  if (!manifestRequest) {
    manifestRequest = fetch(manifestUrl, { cache: "no-cache" })
      .then((response) => {
        if (!response.ok) {
          throw new Error(
            `Gallery manifest request failed with status ${response.status}.`,
          )
        }
        return response.json() as Promise<unknown>
      })
      .then((value) => {
        cachedManifest = parseManifest(value)
        return cachedManifest
      })
      .catch((error: unknown) => {
        manifestRequest = undefined
        throw error
      })
  }

  return manifestRequest
}
