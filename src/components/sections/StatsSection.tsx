import { Section } from "@/lib/api";
import {
  getBackgroundStyle,
  getDefaultBackground,
} from "@/lib/section-helpers";

interface StatsSectionProps {
  section: Section;
}

export default function StatsSection({ section }: StatsSectionProps) {
  const { content } = section;
  const backgroundColor =
    (content.backgroundColor as string) || getDefaultBackground("stats");
  const background = getBackgroundStyle(
    backgroundColor,
    content.backgroundColorOpacity as number
  );

  return (
    <section
      className={`py-16 ${background.className || ""}`}
      style={background.style}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {(content.title || content.description) && (
          <div className="text-center mb-8 sm:mb-10 md:mb-12">
            {content.title && (
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 px-2" style={{ color: "var(--color-text-primary)" }}>
                {content.title}
              </h2>
            )}
            {content.description && (
              <p
                className="text-base sm:text-lg md:text-xl max-w-3xl mx-auto px-2"
                style={{ color: "var(--color-text-primary)", opacity: 0.8 }}
              >
                {content.description}
              </p>
            )}
          </div>
        )}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-4">
          {content.stats && content.stats.length > 0
            ? content.stats.map((stat: { number?: string; title?: string; description?: string }, index: number) => {
                // Mobile (2 columns): Show border-left for items in right column (odd indices: 1, 3, 5, etc.)
                // Desktop (4 columns): Show border-left for all items except first in each row (indices: 1, 2, 3, 5, 6, 7, etc.)
                const isMobileRightColumn = index % 2 === 1;
                const isDesktopNotFirstColumn = index % 4 !== 0;
                
                return (
                <div
                  key={index}
                  className={`text-center py-4 md:py-0 px-2 md:px-3 lg:px-6 ${
                    isMobileRightColumn ? 'border-l' : ''
                  } ${
                    isDesktopNotFirstColumn ? 'md:border-l' : ''
                  }`}
                  style={(isMobileRightColumn || isDesktopNotFirstColumn) ? { 
                    borderLeftColor: "var(--color-border-dark)"
                  } : {}}
                >
                  {stat.number && (
                    <div className="text-3xl sm:text-4xl md:text-3xl lg:text-4xl font-bold mb-2 md:mb-3" style={{ color: "var(--color-primary)" }}>
                      {stat.number}
                    </div>
                  )}
                  {stat.title && (
                    <h3 className="text-sm sm:text-base md:text-base lg:text-xl font-bold mb-2 md:mb-3" style={{ color: "var(--color-text-primary)" }}>
                      {stat.title}
                    </h3>
                  )}
                  {stat.description && (
                    <p
                      className="text-xs sm:text-sm md:text-xs lg:text-sm leading-relaxed"
                      style={{ color: "var(--color-text-primary)", opacity: 0.8 }}
                    >
                      {stat.description}
                    </p>
                  )}
                </div>
                );
              })
            : null}
        </div>
      </div>
    </section>
  );
}
