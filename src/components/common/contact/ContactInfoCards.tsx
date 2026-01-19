"use client";

export default function ContactInfoCards() {
  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 -mt-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Email Card */}
          <div className="rounded-xl shadow-lg p-6 border hover:shadow-xl transition-shadow duration-300" style={{ backgroundColor: "var(--color-card-1)", borderColor: "var(--color-border-primary)" }}>
            <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4" style={{ backgroundColor: "var(--color-primary)" }}>
              <svg
                className="w-6 h-6 text-white"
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
            <h3 className="text-lg font-semibold mb-2" style={{ color: "var(--color-text-primary)" }}>
              Email
            </h3>
            <a
              href="mailto:contact@tutoringsite.com"
              className="transition-colors hover:opacity-80"
              style={{ color: "var(--color-text-primary)", opacity: 0.7 }}
            >
              contact@tutoringsite.com
            </a>
          </div>

          {/* Phone Card */}
          <div className="rounded-xl shadow-lg p-6 border hover:shadow-xl transition-shadow duration-300" style={{ backgroundColor: "var(--color-card-1)", borderColor: "var(--color-border-primary)" }}>
            <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4" style={{ backgroundColor: "var(--color-primary)" }}>
              <svg
                className="w-6 h-6 text-white"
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
            <h3 className="text-lg font-semibold mb-2" style={{ color: "var(--color-text-primary)" }}>
              Phone
            </h3>
            <a
              href="tel:+15551234567"
              className="transition-colors hover:opacity-80"
              style={{ color: "var(--color-text-primary)", opacity: 0.7 }}
            >
              +1 (555) 123-4567
            </a>
          </div>

          {/* Office Hours Card */}
          <div className="rounded-xl shadow-lg p-6 border hover:shadow-xl transition-shadow duration-300" style={{ backgroundColor: "var(--color-card-1)", borderColor: "var(--color-border-primary)" }}>
            <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4" style={{ backgroundColor: "var(--color-primary)" }}>
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-semibold mb-2" style={{ color: "var(--color-text-primary)" }}>
              Office Hours
            </h3>
            <p style={{ color: "var(--color-text-primary)", opacity: 0.7 }}>Mon - Fri: 9:00 AM - 6:00 PM</p>
          </div>
        </div>
      </div>
    </section>
  );
}

