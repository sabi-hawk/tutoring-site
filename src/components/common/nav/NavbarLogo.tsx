"use client";

import Link from "next/link";

interface NavbarLogoProps {
  logoText?: string;
  href?: string;
}

export default function NavbarLogo({
  logoText = "Peer Tutoring",
  href = "/",
}: NavbarLogoProps) {
  return (
    <div className="flex items-center shrink-0">
      <Link href={href} className="flex items-center group">
        <span className="text-2xl font-bold tracking-tight transition-colors" style={{ color: "var(--color-text-primary)" }} onMouseEnter={(e) => e.currentTarget.style.color = "var(--color-primary)"} onMouseLeave={(e) => e.currentTarget.style.color = "var(--color-text-primary)"}>
          {logoText}
        </span>
      </Link>
    </div>
  );
}

