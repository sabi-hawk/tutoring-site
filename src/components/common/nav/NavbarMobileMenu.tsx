"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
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
}

interface Category {
  _id: string;
  title: string;
  slug: string;
  order: number;
  navOrder?: number | null;
}

type NavItem =
  | { type: "page"; id: string; title: string; slug: string; order: number }
  | { type: "items"; items: Item[] }
  | { type: "categories"; categories: Category[] };

interface NavbarMobileMenuProps {
  navItems: NavItem[];
  isOpen: boolean;
  onClose: () => void;
  itemsLabel?: string;
  categoriesLabel?: string;
}

export default function NavbarMobileMenu({
  navItems,
  isOpen,
  onClose,
  itemsLabel = "Items",
  categoriesLabel = "Categories",
}: NavbarMobileMenuProps) {
  const router = useRouter();
  const [itemsDropdownOpen, setItemsDropdownOpen] = useState(false);
  const [categoriesDropdownOpen, setCategoriesDropdownOpen] = useState(false);

  if (!isOpen) return null;

  return (
    <div className="lg:hidden border-t py-4 animate-in slide-in-from-top duration-200 bg-white" style={{ borderColor: "var(--color-primary-light)" }}>
      <div className="flex flex-col space-y-2">
        {navItems.map((item) => {
          if (item.type === "page") {
            return (
              <Link
                key={item.id}
                href={`/${item.slug}`}
                onClick={onClose}
                className="px-4 py-3 text-base font-medium rounded-lg transition-colors"
                style={{ color: "var(--color-text-primary)" }}
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = "var(--color-primary-light)"; e.currentTarget.style.color = "var(--color-primary)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = "transparent"; e.currentTarget.style.color = "var(--color-text-primary)"; }}
              >
                {item.title}
              </Link>
            );
          } else if (item.type === "items") {
            return (
              <div key="items" className="space-y-2">
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setItemsDropdownOpen(!itemsDropdownOpen);
                  }}
                  onTouchEnd={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setItemsDropdownOpen(!itemsDropdownOpen);
                  }}
                  className="w-full flex items-center justify-between px-4 py-3 text-base font-medium rounded-lg transition-colors"
                  style={{ color: "var(--color-text-primary)" }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "var(--color-primary-light)"}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "transparent"}
                  style={{ touchAction: "manipulation" }}
                >
                  <span>{itemsLabel}</span>
                  <svg
                    className={`w-5 h-5 transition-transform pointer-events-none ${
                      itemsDropdownOpen ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                {itemsDropdownOpen && (
                  <div className="pl-4 space-y-1">
                    {item.items.map((item) => (
                      <button
                        key={item._id}
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          onClose();
                          setItemsDropdownOpen(false);
                          router.push(`/${labelToSlug(itemsLabel)}/${item.slug}`);
                        }}
                        onTouchEnd={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          onClose();
                          setItemsDropdownOpen(false);
                          router.push(`/${labelToSlug(itemsLabel)}/${item.slug}`);
                        }}
                        className="block w-full text-left px-4 py-2 text-sm rounded-lg transition-colors cursor-pointer relative z-10"
                        style={{ color: "var(--color-text-primary)" }}
                        onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = "var(--color-primary-light)"; e.currentTarget.style.color = "var(--color-primary)"; }}
                        onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = "transparent"; e.currentTarget.style.color = "var(--color-text-primary)"; }}
                        style={{
                          touchAction: "manipulation",
                          WebkitTapHighlightColor: "transparent",
                        }}
                      >
                        {item.title}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          } else {
            return (
              <div key="categories" className="space-y-2">
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setCategoriesDropdownOpen(!categoriesDropdownOpen);
                  }}
                  onTouchEnd={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setCategoriesDropdownOpen(!categoriesDropdownOpen);
                  }}
                  className="w-full flex items-center justify-between px-4 py-3 text-base font-medium rounded-lg transition-colors"
                  style={{ color: "var(--color-text-primary)" }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "var(--color-primary-light)"}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "transparent"}
                  style={{ touchAction: "manipulation" }}
                >
                  <span>{categoriesLabel}</span>
                  <svg
                    className={`w-5 h-5 transition-transform pointer-events-none ${
                      categoriesDropdownOpen ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                {categoriesDropdownOpen && (
                  <div className="pl-4 space-y-1">
                    {item.categories.map((category) => (
                      <button
                        key={category._id}
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          onClose();
                          setCategoriesDropdownOpen(false);
                          router.push(`/${labelToSlug(categoriesLabel)}/${category.slug}`);
                        }}
                        onTouchEnd={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          onClose();
                          setCategoriesDropdownOpen(false);
                          router.push(`/${labelToSlug(categoriesLabel)}/${category.slug}`);
                        }}
                        className="block w-full text-left px-4 py-2 text-sm rounded-lg transition-colors cursor-pointer relative z-10"
                        style={{ color: "var(--color-text-primary)" }}
                        onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = "var(--color-primary-light)"; e.currentTarget.style.color = "var(--color-primary)"; }}
                        onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = "transparent"; e.currentTarget.style.color = "var(--color-text-primary)"; }}
                        style={{
                          touchAction: "manipulation",
                          WebkitTapHighlightColor: "transparent",
                        }}
                      >
                        {category.title}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          }
        })}
        <Link
          href="/contact"
          onClick={onClose}
          className="mx-4 mt-4 px-6 py-3 text-sm font-semibold text-center rounded-lg text-white hover:opacity-90 transition-all shadow-md"
          style={{ backgroundColor: "var(--color-button-primary)" }}
        >
          Contact Us
        </Link>
      </div>
    </div>
  );
}

