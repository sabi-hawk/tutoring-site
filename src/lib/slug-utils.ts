/**
 * Convert a label to a URL-friendly slug
 * Examples: "Services" -> "services", "Our Services" -> "our-services"
 */
export function labelToSlug(label: string): string {
  return label.toLowerCase().replace(/\s+/g, "-");
}

