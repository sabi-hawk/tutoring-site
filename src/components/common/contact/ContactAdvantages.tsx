"use client";

interface ContactAdvantagesProps {
  advantages?: string[];
}

export default function ContactAdvantages({
  advantages = [
    "Expert instructors with years of teaching experience",
    "Personalized learning paths tailored to your needs",
    "Comprehensive course materials and resources",
    "Flexible scheduling to fit your busy life",
    "Interactive and engaging learning sessions",
    "Continuous progress tracking and feedback",
  ],
}: ContactAdvantagesProps) {
  return (
    <div className="rounded-2xl p-8 md:p-10 border shadow-lg" style={{ backgroundColor: "var(--color-card-1)", borderColor: "var(--color-border-primary)" }}>
      <h2 className="text-2xl md:text-3xl font-bold mb-4" style={{ color: "var(--color-text-primary)" }}>
        Why Choose Our Tutoring Services?
      </h2>
      <p className="mb-8" style={{ color: "var(--color-text-primary)", opacity: 0.7 }}>
        Partner with us and experience the difference that expertise and dedication make in your learning journey.
      </p>
      <ul className="space-y-5">
        {advantages.map((advantage, index) => (
          <li key={index} className="flex items-start gap-4 group">
            <div className="shrink-0 w-10 h-10 rounded-xl flex items-center justify-center mt-0.5 border-2 transition-all duration-300 shadow-sm" style={{ backgroundColor: "var(--color-white)", borderColor: "var(--color-border-dark-medium)" }}>
              <svg
                className="w-5 h-5 transition-colors duration-300"
                style={{ color: "var(--color-primary)" }}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <span className="text-base leading-relaxed pt-1.5 transition-colors" style={{ color: "var(--color-text-primary)", opacity: 0.8 }}>
              {advantage}
            </span>
          </li>
        ))}
      </ul>
      <div className="mt-10 pt-8 border-t" style={{ borderColor: "var(--color-border-dark)" }}>
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: "var(--color-primary)" }}>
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
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <div>
            <p className="font-semibold" style={{ color: "var(--color-text-primary)" }}>
              24/7 Support Available
            </p>
            <p className="text-sm" style={{ color: "var(--color-text-primary)", opacity: 0.6 }}>
              We&apos;re here to help whenever you need us
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

