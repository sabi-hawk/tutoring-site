"use client";

import { useState } from "react";
import { Section } from "@/lib/api";
import { getBackgroundStyle, getDefaultBackground } from "@/lib/section-helpers";

interface FAQSectionProps {
  section: Section;
}

export default function FAQSection({ section }: FAQSectionProps) {
  const { content } = section;
  const backgroundColor = (content.backgroundColor as string) || getDefaultBackground("faq");
  const background = getBackgroundStyle(backgroundColor, content.backgroundColorOpacity as number);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = Array.isArray(content.faqs) ? content.faqs : [];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      className={`py-12 sm:py-16 md:py-24 px-4 sm:px-6 lg:px-8 ${
        background.className || ""
      }`}
      style={background.style}
    >
      <div className="max-w-4xl mx-auto">
        {content.title && (
          <div className="text-center mb-8 sm:mb-12 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4" style={{ color: "var(--color-text-primary)" }}>
              {content.title}
            </h2>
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

        {faqs.length > 0 && (
          <div className="space-y-3 sm:space-y-4">
            {faqs.map(
              (
                faq: {
                  question?: string;
                  answer?: string;
                },
                index: number
              ) => (
                <div
                  key={index}
                  className="rounded-xl border overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
                  style={{ backgroundColor: "var(--color-white)", borderColor: "var(--color-border-dark)" }}
                >
                  {/* Question */}
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full px-4 py-3 sm:px-6 sm:py-5 text-left flex items-center justify-between focus:outline-none rounded-xl"
                  >
                    <span className="text-base sm:text-lg font-semibold pr-3 sm:pr-4" style={{ color: "var(--color-text-primary)" }}>
                      {faq.question || `Question ${index + 1}`}
                    </span>
                    <div
                      className={`shrink-0 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-transparent border-2 flex items-center justify-center transition-all duration-300 backdrop-blur-sm ${
                        openIndex === index ? "rotate-180" : ""
                      }`}
                      style={{ borderColor: "var(--color-border-dark-medium)", color: "var(--color-text-primary)" }}
                    >
                      <svg
                        className="w-4 h-4 sm:w-5 sm:h-5"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2.5"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path d="M19 9l-7 7-7-7"></path>
                      </svg>
                    </div>
                  </button>

                  {/* Answer */}
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      openIndex === index ? "max-h-96" : "max-h-0"
                    }`}
                  >
                    <div className="px-4 pb-4 sm:px-6 sm:pb-5 pt-0">
                      <p
                        className="text-sm sm:text-base leading-relaxed"
                        style={{ color: "var(--color-text-primary)", opacity: 0.8 }}
                      >
                        {faq.answer || `Answer ${index + 1}`}
                      </p>
                    </div>
                  </div>
                </div>
              )
            )}
          </div>
        )}

        {faqs.length === 0 && (
          <div className="text-center py-12">
            <p style={{ color: "var(--color-text-primary)", opacity: 0.7 }}>No FAQs to display yet.</p>
          </div>
        )}
      </div>
    </section>
  );
}
