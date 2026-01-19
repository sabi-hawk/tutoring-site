"use client";

import Link from "next/link";

interface LinkItem {
  title: string;
  href: string;
}

interface FooterLinksProps {
  quickLinks?: LinkItem[];
  items?: LinkItem[];
  categories?: LinkItem[];
  itemsLabel?: string;
  categoriesLabel?: string;
}

export default function FooterLinks({
  quickLinks = [],
  items = [],
  categories = [],
  itemsLabel = "Our Items",
  categoriesLabel = "Categories",
}: FooterLinksProps) {
  const displayedItems = items.slice(0, 4);
  const displayedCategories = categories.slice(0, 5);

  return (
    <>
      {/* Quick Links */}
      {quickLinks.length > 0 && (
        <div>
          <h4 className="text-white text-base font-semibold mb-4 pb-2 flex items-center gap-2" style={{ borderBottomColor: "var(--color-primary)" }}>
            <svg
              className="w-5 h-5"
              style={{ color: "var(--color-primary)" }}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
              />
            </svg>
            Quick Links
          </h4>
          <ul className="space-y-2.5">
            {quickLinks.map((link, index) => (
              <li key={index}>
                <Link
                  href={link.href}
                  className="text-white/80 transition-colors text-sm group flex items-center gap-2"
                  style={{ "--hover-color": "var(--color-primary)" } as React.CSSProperties}
                  onMouseEnter={(e) => e.currentTarget.style.color = "var(--color-primary)"}
                  onMouseLeave={(e) => e.currentTarget.style.color = "rgba(255, 255, 255, 0.8)"}
                >
                  <div className="w-1.5 h-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shrink-0" style={{ backgroundColor: "var(--color-primary)" }}></div>
                  <span>{link.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Items */}
      {displayedItems.length > 0 && (
        <div>
          <h4 className="text-white text-base font-semibold mb-4 pb-2 flex items-center gap-2" style={{ borderBottomColor: "var(--color-primary)" }}>
            <svg
              className="w-5 h-5"
              style={{ color: "var(--color-primary)" }}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
            {itemsLabel}
          </h4>
          <ul className="space-y-2.5">
            {displayedItems.map((item, index) => (
              <li key={index}>
                <Link
                  href={item.href}
                  className="text-white/80 transition-colors text-sm group flex items-center gap-2"
                  style={{ "--hover-color": "var(--color-primary)" } as React.CSSProperties}
                  onMouseEnter={(e) => e.currentTarget.style.color = "var(--color-primary)"}
                  onMouseLeave={(e) => e.currentTarget.style.color = "rgba(255, 255, 255, 0.8)"}
                >
                  <div className="w-1.5 h-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shrink-0" style={{ backgroundColor: "var(--color-primary)" }}></div>
                  <span>{item.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Categories */}
      {displayedCategories.length > 0 && (
        <div>
          <h4 className="text-white text-base font-semibold mb-4 pb-2 flex items-center gap-2" style={{ borderBottomColor: "var(--color-primary)" }}>
            <svg
              className="w-5 h-5"
              style={{ color: "var(--color-primary)" }}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
              />
            </svg>
            {categoriesLabel}
          </h4>
          <ul className="space-y-2.5">
            {displayedCategories.map((category, index) => (
              <li key={index}>
                <Link
                  href={category.href}
                  className="text-white/80 transition-colors text-sm group flex items-center gap-2"
                  style={{ "--hover-color": "var(--color-primary)" } as React.CSSProperties}
                  onMouseEnter={(e) => e.currentTarget.style.color = "var(--color-primary)"}
                  onMouseLeave={(e) => e.currentTarget.style.color = "rgba(255, 255, 255, 0.8)"}
                >
                  <div className="w-1.5 h-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shrink-0" style={{ backgroundColor: "var(--color-primary)" }}></div>
                  <span>{category.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}

