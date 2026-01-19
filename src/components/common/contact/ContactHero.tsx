"use client";

interface ContactHeroProps {
  title?: string;
  description?: string;
}

export default function ContactHero({
  title = "Get in Touch with Us",
  description = "Have questions about our courses or tutoring services? Let's discuss how we can help you achieve your learning goals.",
}: ContactHeroProps) {
  return (
    <section className="relative py-20 md:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(var(--color-pattern-primary) 1px, transparent 1px),
              linear-gradient(90deg, var(--color-pattern-primary) 1px, transparent 1px)
            `,
            backgroundSize: "50px 50px",
          }}
        ></div>
      </div>

      {/* Floating education elements */}
      <div className="absolute top-20 right-10 text-6xl opacity-5 animate-float">
        📚
      </div>
      <div className="absolute bottom-1/4 left-1/3 text-5xl opacity-5 animate-float-delayed">
        🎓
      </div>
      <div className="absolute top-1/2 right-1/3 text-4xl opacity-5 animate-float animation-delay-2000">
        ✏️
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto text-center z-10">
        <div className="inline-block mb-6 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full" style={{ backgroundColor: "var(--color-primary-light)" }}>
            <span
              className="w-2 h-2 rounded-full animate-pulse"
              style={{ backgroundColor: "var(--color-primary)" }}
            ></span>
            <span className="text-sm font-semibold tracking-wide" style={{ color: "var(--color-text-primary)" }}>
              Get in Touch
            </span>
          </div>
        </div>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight animate-fade-in delay-75" style={{ color: "var(--color-text-primary)" }}>
          {title}
        </h1>
        <p className="text-lg md:text-xl max-w-2xl mx-auto animate-fade-in delay-150" style={{ color: "var(--color-text-primary)", opacity: 0.8 }}>
          {description}
        </p>
      </div>
    </section>
  );
}

