export const images = Object.entries(
  import.meta.glob<{ default: ImageMetadata }>("./*.{jpeg,jpg,png,gif}", {
    eager: true,
    base: "/src/data/home/gallery/",
  }),
)
  .map(
    ([name, img]) => [name.slice(2).replaceAll(".", "-"), img.default] as const,
  )
  .toSorted((a, b) => a[0].localeCompare(b[0]));
