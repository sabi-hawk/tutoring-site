"use client";

export default function FooterNewsletter() {
  return (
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
            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          />
        </svg>
        Newsletter
      </h4>
      <p className="text-white/80 text-sm mb-6 leading-relaxed">
        Stay updated with our latest courses, tutoring tips, and educational
        resources.
      </p>
      <form
        className="space-y-3"
        onSubmit={(e) => {
          e.preventDefault();
          // Handle newsletter subscription
        }}
      >
        <input
          type="email"
          placeholder="Enter your email"
          required
          className="w-full px-4 py-3 rounded-lg border bg-white focus:outline-none focus:ring-2 transition-all text-sm"
          style={{
            borderColor: "var(--color-border-white-medium)",
            color: "var(--color-text-primary)",
          }}
          onFocus={(e) => {
            e.target.style.borderColor = "var(--color-primary)";
            e.target.style.boxShadow =
              "0 0 0 3px rgba(208, 64, 201, 0.1)";
          }}
          onBlur={(e) => {
            e.target.style.borderColor = "rgba(255, 255, 255, 0.3)";
            e.target.style.boxShadow = "none";
          }}
        />
        <button
          type="submit"
          className="w-full px-6 py-3 rounded-lg font-semibold text-white transition-all hover:opacity-90 hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] text-sm"
          style={{ backgroundColor: "var(--color-button-primary)" }}
        >
          Subscribe
        </button>
      </form>
    </div>
  );
}

