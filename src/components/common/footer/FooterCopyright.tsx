"use client";

import Link from "next/link";

interface FooterCopyrightProps {
  companyName?: string;
  copyrightText?: string;
}

export default function FooterCopyright({
  companyName = "Peer Tutoring",
  copyrightText,
}: FooterCopyrightProps) {
  const currentYear = new Date().getFullYear();
  const defaultCopyright = `© ${currentYear} ${companyName}. All rights reserved.`;

  return (
    <div className="border-t border-white/20 pt-8">
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
        <p className="text-sm text-white/60 text-center sm:text-left">
          {copyrightText || defaultCopyright}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-white/60">
          <Link
            href="/privacy"
            className="transition-colors"
            onMouseEnter={(e) => e.currentTarget.style.color = "var(--color-primary)"}
            onMouseLeave={(e) => e.currentTarget.style.color = "inherit"}
          >
            Privacy Policy
          </Link>
          <span className="text-white/40">|</span>
          <Link
            href="/terms"
            className="transition-colors"
            onMouseEnter={(e) => e.currentTarget.style.color = "var(--color-primary)"}
            onMouseLeave={(e) => e.currentTarget.style.color = "inherit"}
          >
            Terms of Service
          </Link>
          <span className="text-white/40">|</span>
          <Link
            href="/sitemap"
            className="transition-colors"
            onMouseEnter={(e) => e.currentTarget.style.color = "var(--color-primary)"}
            onMouseLeave={(e) => e.currentTarget.style.color = "inherit"}
          >
            Sitemap
          </Link>
        </div>
      </div>
    </div>
  );
}

