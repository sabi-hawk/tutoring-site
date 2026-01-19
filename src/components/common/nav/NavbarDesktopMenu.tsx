"use client";

import Link from "next/link";
import { useState } from "react";
import NavbarDropdown from "./NavbarDropdown";
import { labelToSlug } from "@/lib/slug-utils";

interface Page {
  _id: string;
  title: string;
  slug: string;
  order: number;
}

interface Item {
  _id: string;
  title: string;
  slug: string;
  order: number;
  navOrder?: number | null;
  icon?: string;
}

interface Category {
  _id: string;
  title: string;
  slug: string;
  order: number;
  navOrder?: number | null;
  icon?: string;
}

type NavItem =
  | { type: "page"; id: string; title: string; slug: string; order: number }
  | { type: "items"; items: Item[] }
  | { type: "categories"; categories: Category[] };

interface NavbarDesktopMenuProps {
  navItems: NavItem[];
  itemsLabel?: string;
  categoriesLabel?: string;
}

export default function NavbarDesktopMenu({
  navItems,
  itemsLabel = "Items",
  categoriesLabel = "Categories",
}: NavbarDesktopMenuProps) {
  const [itemsDropdownOpen, setItemsDropdownOpen] = useState(false);
  const [categoriesDropdownOpen, setCategoriesDropdownOpen] = useState(false);

  const handleLinkClick = () => {
    setItemsDropdownOpen(false);
    setCategoriesDropdownOpen(false);
  };

  return (
    <div className="hidden lg:flex flex-1 justify-center items-center">
      <div className="flex items-center gap-1">
        {navItems.map((item) => {
          if (item.type === "page") {
            return (
              <Link
                key={item.id}
                href={`/${item.slug}`}
                prefetch={true}
                className="px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-200 relative group"
                style={{ color: "var(--color-text-primary)" }}
                onMouseEnter={(e) => { e.currentTarget.style.color = "var(--color-primary)"; e.currentTarget.style.backgroundColor = "var(--color-primary-light)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = "var(--color-text-primary)"; e.currentTarget.style.backgroundColor = "transparent"; }}
              >
                {item.title}
                <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-1 rounded-full group-hover:w-3/4 transition-all duration-200" style={{ backgroundColor: "var(--color-primary)" }}></span>
              </Link>
            );
          } else if (item.type === "items") {
            return (
              <div
                key="items"
                className="relative"
                data-dropdown="items"
                onMouseLeave={() => setItemsDropdownOpen(false)}
                onMouseEnter={() => {
                  setItemsDropdownOpen(true);
                  setCategoriesDropdownOpen(false);
                }}
              >
                <button
                  onClick={() => {
                    setItemsDropdownOpen(!itemsDropdownOpen);
                    setCategoriesDropdownOpen(false);
                  }}
                  className="px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-200 flex items-center gap-1.5 relative group"
                  style={itemsDropdownOpen ? { backgroundColor: "var(--color-primary-light)", color: "var(--color-primary)" } : { color: "var(--color-text-primary)" }}
                  onMouseEnter={(e) => { if (!itemsDropdownOpen) { e.currentTarget.style.color = "var(--color-primary)"; e.currentTarget.style.backgroundColor = "var(--color-primary-light)"; } }}
                  onMouseLeave={(e) => { if (!itemsDropdownOpen) { e.currentTarget.style.color = "var(--color-text-primary)"; e.currentTarget.style.backgroundColor = "transparent"; } }}
                >
                  {itemsLabel}
                  <svg
                    className={`w-4 h-4 transition-transform duration-200 ${
                      itemsDropdownOpen ? "rotate-180" : ""
                    }`}
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path d="M19 9l-7 7-7-7"></path>
                  </svg>
                  <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-1 rounded-full group-hover:w-3/4 transition-all duration-200" style={{ backgroundColor: "var(--color-primary)" }}></span>
                </button>
                <NavbarDropdown
                  items={item.items}
                  baseUrl={`/${labelToSlug(itemsLabel)}`}
                  isOpen={itemsDropdownOpen}
                  onClose={() => setItemsDropdownOpen(false)}
                  onItemClick={handleLinkClick}
                />
              </div>
            );
          } else {
            return (
              <div
                key="categories"
                className="relative"
                data-dropdown="categories"
                onMouseLeave={() => setCategoriesDropdownOpen(false)}
                onMouseEnter={() => {
                  setCategoriesDropdownOpen(true);
                  setItemsDropdownOpen(false);
                }}
              >
                <button
                  onClick={() => {
                    setCategoriesDropdownOpen(!categoriesDropdownOpen);
                    setItemsDropdownOpen(false);
                  }}
                  className="px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-200 flex items-center gap-1.5 relative group"
                  style={categoriesDropdownOpen ? { backgroundColor: "var(--color-primary-light)", color: "var(--color-primary)" } : { color: "var(--color-text-primary)" }}
                  onMouseEnter={(e) => { if (!categoriesDropdownOpen) { e.currentTarget.style.color = "var(--color-primary)"; e.currentTarget.style.backgroundColor = "var(--color-primary-light)"; } }}
                  onMouseLeave={(e) => { if (!categoriesDropdownOpen) { e.currentTarget.style.color = "var(--color-text-primary)"; e.currentTarget.style.backgroundColor = "transparent"; } }}
                >
                  {categoriesLabel}
                  <svg
                    className={`w-4 h-4 transition-transform duration-200 ${
                      categoriesDropdownOpen ? "rotate-180" : ""
                    }`}
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path d="M19 9l-7 7-7-7"></path>
                  </svg>
                  <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-1 rounded-full group-hover:w-3/4 transition-all duration-200" style={{ backgroundColor: "var(--color-primary)" }}></span>
                </button>
                <NavbarDropdown
                  items={item.categories}
                  baseUrl={`/${labelToSlug(categoriesLabel)}`}
                  isOpen={categoriesDropdownOpen}
                  onClose={() => setCategoriesDropdownOpen(false)}
                  onItemClick={handleLinkClick}
                />
              </div>
            );
          }
        })}
      </div>
    </div>
  );
}

