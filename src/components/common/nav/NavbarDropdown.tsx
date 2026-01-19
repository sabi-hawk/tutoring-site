"use client";

import Link from "next/link";
import Image from "next/image";

interface DropdownItem {
  _id: string;
  title: string;
  slug: string;
  icon?: string;
  description?: string;
}

interface NavbarDropdownProps {
  items: DropdownItem[];
  baseUrl: string;
  isOpen: boolean;
  onClose: () => void;
  onItemClick: () => void;
}

export default function NavbarDropdown({
  items,
  baseUrl,
  isOpen,
  onClose,
  onItemClick,
}: NavbarDropdownProps) {
  const isIconUrl = (icon?: string): boolean => {
    if (!icon) return false;
    return icon.startsWith("http") || icon.startsWith("/");
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Invisible bridge to prevent gap */}
      <div
        className="absolute top-full left-0 right-0 h-3"
        onMouseEnter={() => {}}
      />
      <div
        className="absolute top-full left-1/2 -translate-x-1/2 pt-3 w-[650px] max-w-[90vw] z-50"
        onMouseEnter={() => {}}
        onMouseLeave={onClose}
      >
        <div className="bg-white rounded-2xl shadow-2xl border p-6 max-h-[80vh] overflow-y-auto animate-in fade-in slide-in-from-top-2 duration-200" style={{ borderColor: "var(--color-primary-light)" }}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {items.map((item) => (
              <Link
                key={item._id}
                href={`${baseUrl}/${item.slug}`}
                prefetch={true}
                onClick={onItemClick}
                className="group flex items-center gap-3 p-3 rounded-lg transition-all duration-200 border border-transparent hover:shadow-sm"
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = "var(--color-primary-light)"; e.currentTarget.style.borderColor = "var(--color-primary)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = "transparent"; e.currentTarget.style.borderColor = "transparent"; }}
              >
                {/* Icon Circle */}
                <div className="shrink-0 w-12 h-12 rounded-lg flex items-center justify-center border shadow-sm group-hover:shadow-md transition-all duration-200" style={{ backgroundColor: "var(--color-primary-light)", borderColor: "var(--color-primary-light)" }} onMouseEnter={(e) => e.currentTarget.style.borderColor = "var(--color-primary)"} onMouseLeave={(e) => e.currentTarget.style.borderColor = "var(--color-primary-light)"}>
                  {item.icon ? (
                    isIconUrl(item.icon) ? (
                      <Image
                        src={item.icon}
                        alt={item.title}
                        width={24}
                        height={24}
                        className="object-contain"
                        unoptimized
                      />
                    ) : (
                      <span className="text-2xl">{item.icon}</span>
                    )
                  ) : (
                    <svg
                      className="w-6 h-6"
                      style={{ color: "var(--color-primary)" }}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d={
                          baseUrl.includes("items") || baseUrl.includes("services")
                            ? "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                            : "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                        }
                      />
                    </svg>
                  )}
                </div>
                {/* Content */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-semibold transition-colors" style={{ color: "var(--color-text-primary)" }} onMouseEnter={(e) => e.currentTarget.style.color = "var(--color-primary)"} onMouseLeave={(e) => e.currentTarget.style.color = "var(--color-text-primary)"}>
                    {item.title}
                  </h3>
                </div>
                {/* Arrow Icon */}
                <div className="shrink-0 flex items-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <svg
                    className="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
                    style={{ color: "var(--color-primary)" }}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

