import { Section } from "@/lib/api";
import { getBackgroundStyle, getDefaultBackground } from "@/lib/section-helpers";

interface FeaturesSectionProps {
  section: Section;
}

export default function FeaturesSection({ section }: FeaturesSectionProps) {
  const { content } = section;
  const backgroundColor = (content.backgroundColor as string) || getDefaultBackground("features");
  const background = getBackgroundStyle(backgroundColor, content.backgroundColorOpacity as number);

  return (
    <section className={`py-12 sm:py-16 md:py-24 px-4 sm:px-6 lg:px-8 ${background.className || ""}`} style={background.style}>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
          <div>
            {content.title && (
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6" style={{ color: "var(--color-text-primary)" }}>
                {content.title}
              </h2>
            )}
            {content.description && (
              <p
                className="text-base sm:text-lg mb-6 sm:mb-10 leading-relaxed"
                style={{ color: "var(--color-text-primary)", opacity: 0.8 }}
              >
                {content.description}
              </p>
            )}
            {Array.isArray(content.features) && content.features.length > 0 && (
              <div className="space-y-4 sm:space-y-6">
                {content.features.map(
                  (
                    feature: { title?: string; description?: string },
                    index: number
                  ) => (
                    <div key={index} className="flex items-start group">
                      <div className="shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center mr-3 sm:mr-5 shadow-lg group-hover:scale-110 transition-transform duration-300" style={{ backgroundColor: "var(--color-primary)" }}>
                        <svg
                          className="w-5 h-5 sm:w-7 sm:h-7"
                          fill="none"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2.5"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          style={{ color: "var(--color-white)" }}
                        >
                          <path d="M5 13l4 4L19 7"></path>
                        </svg>
                      </div>
                      <div className="flex-1">
                        {feature.title && (
                          <h3 className="text-lg sm:text-xl font-bold mb-1 sm:mb-2 transition-colors group-hover:text-[var(--color-primary)]" style={{ color: "var(--color-text-primary)" }}>
                            {feature.title}
                          </h3>
                        )}
                        {feature.description && (
                          <p
                            className="text-sm sm:text-base leading-relaxed"
                            style={{ color: "var(--color-text-primary)", opacity: 0.8 }}
                          >
                            {feature.description}
                          </p>
                        )}
                      </div>
                    </div>
                  )
                )}
              </div>
            )}
          </div>
          {content.image ? (
            <div className="relative">
              <div className="absolute inset-0 rounded-2xl transform rotate-3 opacity-20" style={{ backgroundColor: "var(--color-primary)" }}></div>
              <img
                src={content.image}
                alt={content.title || "Section image"}
                className="relative rounded-2xl shadow-2xl w-full h-auto"
              />
            </div>
          ) : (
            <div className="relative">
              <div className="absolute inset-0 rounded-2xl transform rotate-3 opacity-20" style={{ backgroundColor: "var(--color-primary)" }}></div>
              <div className="relative h-96 rounded-2xl shadow-2xl flex items-center justify-center overflow-hidden" style={{ backgroundColor: "var(--color-primary-light)" }}>
                {/* Pattern overlay */}
                <div
                  className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage: `
                      linear-gradient(var(--color-pattern-primary) 1px, transparent 1px),
                      linear-gradient(90deg, var(--color-pattern-primary) 1px, transparent 1px)
                    `,
                    backgroundSize: "30px 30px",
                  }}
                ></div>
                <div className="relative text-center z-10" style={{ color: "var(--color-text-primary)" }}>
                  <div className="text-6xl mb-4 animate-float">💼</div>
                  <p className="text-xl font-semibold">Your Success Partner</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
