/** Rehype plugin: wrap each chapter image in a link to its full-size version. */
export function linkImages() {
  const walk = node => {
    node.children = node.children?.map(child => {
      if (child.tagName !== "img") {
        walk(child)
        return child
      }
      // The text column is never wider than 768px, so skip larger downloads.
      child.properties.sizes = "(min-width: 768px) 768px, 100vw"
      const file = String(child.properties.src).split("/").pop()
      return {
        type: "element",
        tagName: "a",
        properties: {
          className: ["chapter-image"],
          href: `/images/${file}`,
          target: "_blank",
          rel: ["noopener"],
        },
        children: [child],
      }
    })
  }
  return walk
}
