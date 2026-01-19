"use client";

import Link from 'next/link';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

interface FooterLink {
  title: string;
  href: string;
}

interface FooterProps {
  items?: FooterLink[];
  categories?: FooterLink[];
  itemsLabel?: string;
  categoriesLabel?: string;
}

export default function Footer({
  items = [],
  categories = [],
  itemsLabel = "Items",
  categoriesLabel = "Categories",
}: FooterProps) {
  return (
    <footer className="border-t" style={{ backgroundColor: "var(--color-bg-primary)", borderColor: "var(--color-border-dark)" }}>
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="space-y-5">
            <h3 className="text-2xl font-bold" style={{ color: "var(--color-text-primary)" }}>Peer Tutoring</h3>
            <p className="text-sm leading-relaxed" style={{ color: "var(--color-text-primary)", opacity: 0.8 }}>
              Empowering students to reach their full potential through personalized learning experiences.
            </p>
            <div className="flex gap-3">
              <a 
                href="#" 
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all"
                style={{ backgroundColor: "var(--color-primary-light)", color: "var(--color-primary)" }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "var(--color-primary)";
                  e.currentTarget.style.color = "var(--color-white)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "var(--color-primary-light)";
                  e.currentTarget.style.color = "var(--color-primary)";
                }}
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all"
                style={{ backgroundColor: "var(--color-primary-light)", color: "var(--color-primary)" }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "var(--color-primary)";
                  e.currentTarget.style.color = "var(--color-white)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "var(--color-primary-light)";
                  e.currentTarget.style.color = "var(--color-primary)";
                }}
                aria-label="Twitter"
              >
                <Twitter size={18} />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all"
                style={{ backgroundColor: "var(--color-primary-light)", color: "var(--color-primary)" }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "var(--color-primary)";
                  e.currentTarget.style.color = "var(--color-white)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "var(--color-primary-light)";
                  e.currentTarget.style.color = "var(--color-primary)";
                }}
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all"
                style={{ backgroundColor: "var(--color-primary-light)", color: "var(--color-primary)" }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "var(--color-primary)";
                  e.currentTarget.style.color = "var(--color-white)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "var(--color-primary-light)";
                  e.currentTarget.style.color = "var(--color-primary)";
                }}
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {/* Items */}
          {items.length > 0 && (
            <div className="hidden md:block">
              <h4 className="text-gray-900 font-semibold mb-6" style={{ color: "var(--color-text-primary)" }}>
                {itemsLabel}
              </h4>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm transition-colors hover:text-[var(--color-primary)]"
                      style={{ color: "var(--color-text-primary)", opacity: 0.8 }}
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Categories */}
          {categories.length > 0 && (
            <div className="hidden md:block">
              <h4 className="text-gray-900 font-semibold mb-6" style={{ color: "var(--color-text-primary)" }}>
                {categoriesLabel}
              </h4>
              <ul className="space-y-3">
                {categories.map((category) => (
                  <li key={category.href}>
                    <Link
                      href={category.href}
                      className="text-sm transition-colors hover:text-[var(--color-primary)]"
                      style={{ color: "var(--color-text-primary)", opacity: 0.8 }}
                    >
                      {category.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-6" style={{ color: "var(--color-text-primary)" }}>Get in Touch</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 flex-shrink-0" style={{ color: "var(--color-primary)" }} />
                <span className="text-sm" style={{ color: "var(--color-text-primary)", opacity: 0.8 }}>123 Education Street, Learning City, LC 12345</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="flex-shrink-0" style={{ color: "var(--color-primary)" }} />
                <a href="tel:+1234567890" className="text-sm transition-colors hover:text-[var(--color-primary)]" style={{ color: "var(--color-text-primary)", opacity: 0.8 }}>
                  +1 (234) 567-890
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="flex-shrink-0" style={{ color: "var(--color-primary)" }} />
                <a href="mailto:contact@peer-tutoring.com" className="text-sm transition-colors hover:text-[var(--color-primary)]" style={{ color: "var(--color-text-primary)", opacity: 0.8 }}>
                  contact@peer-tutoring.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t" style={{ backgroundColor: "var(--color-bg-secondary)", borderColor: "var(--color-border-dark)" }}>
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm" style={{ color: "var(--color-text-primary)", opacity: 0.7 }}>
              © {new Date().getFullYear()} Peer Tutoring. All rights reserved.
            </p>
            <div className="flex gap-8">
              <Link href="/privacy" className="text-sm transition-colors hover:text-[var(--color-primary)]" style={{ color: "var(--color-text-primary)", opacity: 0.7 }}>
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-sm transition-colors hover:text-[var(--color-primary)]" style={{ color: "var(--color-text-primary)", opacity: 0.7 }}>
                Terms of Service
              </Link>
              <Link href="/cookies" className="text-sm transition-colors hover:text-[var(--color-primary)]" style={{ color: "var(--color-text-primary)", opacity: 0.7 }}>
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}