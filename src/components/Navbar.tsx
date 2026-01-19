"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import NavbarLogo from "./common/nav/NavbarLogo";
import NavbarDesktopMenu from "./common/nav/NavbarDesktopMenu";
import NavbarMobileMenu from "./common/nav/NavbarMobileMenu";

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
  description?: string;
  icon?: string;
}

interface Category {
  _id: string;
  title: string;
  slug: string;
  order: number;
  navOrder?: number | null;
  description?: string;
  icon?: string;
}

type NavItem =
  | { type: "page"; id: string; title: string; slug: string; order: number }
  | { type: "items"; items: Item[] }
  | { type: "categories"; categories: Category[] };

interface NavbarProps {
  pages: Page[];
  items: Item[];
  categories: Category[];
  itemsLabel?: string;
  categoriesLabel?: string;
}

export default function Navbar({ 
  pages, 
  items, 
  categories,
  itemsLabel = "Items",
  categoriesLabel = "Categories"
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (
        !target.closest('[data-dropdown="items"]') &&
        !target.closest('[data-dropdown="categories"]')
      ) {
        // Dropdowns are handled in NavbarDesktopMenu
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Build unified navigation items array
  const navItems: NavItem[] = [
    ...pages.map((page) => ({
      type: "page" as const,
      id: page._id,
      title: page.title,
      slug: page.slug,
      order: page.order,
    })),
    ...(items.length > 0 ? [{ type: "items" as const, items }] : []),
    ...(categories.length > 0
      ? [{ type: "categories" as const, categories }]
      : []),
  ];

  // Helper to get order for sorting
  const getNavItemOrder = (item: NavItem): number => {
    if (item.type === "page") return item.order;
    if (item.type === "items") return item.items[0]?.navOrder ?? 9999;
    return item.categories[0]?.navOrder ?? 9999;
  };

  // Sort by order/navOrder
  navItems.sort((a, b) => getNavItemOrder(a) - getNavItemOrder(b));

  return (
    <nav
      className={`sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b transition-all duration-300 ${
        scrolled
          ? "shadow-lg border-[#F6D9F4]"
          : "shadow-sm border-[#F6D9F4]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <NavbarLogo />

          <NavbarDesktopMenu 
            navItems={navItems}
            itemsLabel={itemsLabel}
            categoriesLabel={categoriesLabel}
          />

          {/* Contact button on the right */}
          <div className="hidden lg:flex items-center shrink-0">
            <Link
              href="/contact"
              className="px-6 py-2.5 text-sm font-semibold rounded-lg transition-all duration-200 bg-[#D040C9] text-white hover:opacity-90 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
            >
              Contact Us
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-[#081157] hover:bg-[#F6D9F4] hover:text-[#D040C9] transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>

        <NavbarMobileMenu
          navItems={navItems}
          isOpen={mobileMenuOpen}
          onClose={() => setMobileMenuOpen(false)}
          itemsLabel={itemsLabel}
          categoriesLabel={categoriesLabel}
        />
      </div>
    </nav>
  );
}
