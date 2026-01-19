"use client";

import Link from "next/link";

interface FooterCompanyInfoProps {
  companyName?: string;
  companyDescription?: string;
  email?: string;
  phone?: string;
  address?: string;
  socialLinks?: {
    facebook?: string;
    twitter?: string;
    linkedin?: string;
    github?: string;
  };
}

export default function FooterCompanyInfo({
  companyName = "Peer Tutoring",
  companyDescription = "Empowering students through peer-to-peer learning and collaborative education.",
  email = "contact@peertutoring.com",
  phone = "+1 (555) 123-4567",
  address = "123 Education Street, Learning City, LC 12345",
  socialLinks = {},
}: FooterCompanyInfoProps) {
  return (
    <div className="sm:col-span-2 lg:col-span-1">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center shadow-lg" style={{ backgroundColor: "var(--color-primary)" }}>
            <svg
              className="w-7 h-7 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5s3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18s-3.332.477-4.5 1.253"
              />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-white">
            {companyName}
          </h3>
        </div>
        <div className="w-16 h-1 rounded-full mb-4" style={{ backgroundColor: "var(--color-primary)" }}></div>
      </div>
      <p className="text-white/80 text-sm leading-relaxed mb-6 max-w-md">
        {companyDescription}
      </p>

      {/* Contact Information */}
      <div className="space-y-3 mb-6">
        {email && (
          <a
            href={`mailto:${email}`}
            className="flex items-center gap-3 group transition-all hover:translate-x-1"
          >
            <div className="w-10 h-10 rounded-lg flex items-center justify-center transition-all group-hover:scale-110 group-hover:shadow-lg shrink-0 bg-white border" style={{ borderColor: "var(--color-primary)", opacity: 0.2 }} onMouseEnter={(e) => e.currentTarget.style.borderColor = "var(--color-primary)"} onMouseLeave={(e) => e.currentTarget.style.borderColor = "var(--color-primary)"}>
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
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
            </div>
            <span className="text-white/80 group-hover:text-white transition-colors text-sm break-all">
              {email}
            </span>
          </a>
        )}
        {phone && (
          <a
            href={`tel:${phone}`}
            className="flex items-center gap-3 group transition-all hover:translate-x-1"
          >
            <div className="w-10 h-10 rounded-lg flex items-center justify-center transition-all group-hover:scale-110 group-hover:shadow-lg shrink-0 bg-white border" style={{ borderColor: "var(--color-primary)", opacity: 0.2 }} onMouseEnter={(e) => e.currentTarget.style.borderColor = "var(--color-primary)"} onMouseLeave={(e) => e.currentTarget.style.borderColor = "var(--color-primary)"}>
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
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
            </div>
            <span className="text-[rgb(35,35,35)]/80 group-hover:text-[rgb(35,35,35)] transition-colors text-sm">
              {phone}
            </span>
          </a>
        )}
        {address && (
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-all bg-white border" style={{ borderColor: "var(--color-primary)", opacity: 0.2 }}>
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
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </div>
            <p className="text-white/80 leading-relaxed text-sm">
              {address}
            </p>
          </div>
        )}
      </div>

      {/* Social Links */}
      {(socialLinks.facebook ||
        socialLinks.twitter ||
        socialLinks.linkedin ||
        socialLinks.github) && (
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
          <span className="text-xs text-white/60 font-medium">Follow us:</span>
          <div className="flex items-center gap-2">
            {socialLinks.linkedin && (
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg flex items-center justify-center transition-all hover:scale-110 hover:shadow-lg bg-white border group"
                style={{ borderColor: "var(--color-primary)", opacity: 0.2 }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = "var(--color-primary)"; e.currentTarget.style.backgroundColor = "var(--color-primary)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--color-primary)"; e.currentTarget.style.backgroundColor = "white"; }}
                aria-label="LinkedIn"
              >
                <svg
                  className="w-5 h-5 transition-colors"
                  style={{ color: "var(--color-primary)" }}
                  onMouseEnter={(e) => e.currentTarget.style.color = "white"}
                  onMouseLeave={(e) => e.currentTarget.style.color = "var(--color-primary)"}
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
            )}
            {socialLinks.twitter && (
              <a
                href={socialLinks.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg flex items-center justify-center transition-all hover:scale-110 hover:shadow-lg bg-white border border-[#D040C9]/20 hover:border-[#D040C9] hover:bg-[#D040C9] group"
                aria-label="Twitter"
              >
                <svg
                  className="w-5 h-5 text-[#D040C9] group-hover:text-white transition-colors"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                </svg>
              </a>
            )}
            {socialLinks.facebook && (
              <a
                href={socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg flex items-center justify-center transition-all hover:scale-110 hover:shadow-lg bg-white border border-[#D040C9]/20 hover:border-[#D040C9] hover:bg-[#D040C9] group"
                aria-label="Facebook"
              >
                <svg
                  className="w-5 h-5 text-[#D040C9] group-hover:text-white transition-colors"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
            )}
            {socialLinks.github && (
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg flex items-center justify-center transition-all hover:scale-110 hover:shadow-lg bg-white border border-[#D040C9]/20 hover:border-[#D040C9] hover:bg-[#D040C9] group"
                aria-label="GitHub"
              >
                <svg
                  className="w-5 h-5 text-[#D040C9] group-hover:text-white transition-colors"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
