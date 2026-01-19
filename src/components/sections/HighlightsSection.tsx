"use client";

import Image from "next/image";
import { Section } from "@/lib/api";
import { useState, useRef, useEffect } from "react";
import {
  getBackgroundStyle,
  getDefaultBackground,
} from "@/lib/section-helpers";

interface HighlightsSectionProps {
  section: Section;
}

// Helper to check if image is a URL
const isImageUrl = (image?: string): boolean => {
  if (!image) return false;
  return image.startsWith("http") || image.startsWith("/");
};

export default function HighlightsSection({
  section,
}: HighlightsSectionProps) {
  const { content } = section;
  const backgroundColor =
    (content.backgroundColor as string) || getDefaultBackground("highlights");
  const background = getBackgroundStyle(
    backgroundColor,
    content.backgroundColorOpacity as number
  );
  const highlights = Array.isArray(content.highlights) ? content.highlights : [];
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);
  const autoSlideIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const isUserInteractingRef = useRef(false);

  const itemsToShow = 3;
  const totalItems = highlights.length;
  const mobileItemsToShow = 1;
  const totalSlides = Math.ceil(totalItems / mobileItemsToShow);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % totalItems);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + totalItems) % totalItems);
  };

  // Touch handlers for mobile swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    isUserInteractingRef.current = true;
    // Pause auto-slide when user interacts
    if (autoSlideIntervalRef.current) {
      clearInterval(autoSlideIntervalRef.current);
      autoSlideIntervalRef.current = null;
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const distance = touchStartX.current - touchEndX.current;
    const minSwipeDistance = 50;

    if (distance > minSwipeDistance) {
      nextSlide();
    } else if (distance < -minSwipeDistance) {
      prevSlide();
    }

    touchStartX.current = null;
    touchEndX.current = null;
    
    // Resume auto-slide after 3 seconds of no interaction
    resumeAutoSlide();
  };

  // Get visible items (3 at a time on desktop, 1 on mobile)
  const getVisibleItems = (isMobile: boolean = false) => {
    const visible = [];
    const items = isMobile ? mobileItemsToShow : itemsToShow;
    for (let i = 0; i < items; i++) {
      const index = (currentIndex + i) % totalItems;
      visible.push({ item: highlights[index], originalIndex: index });
    }
    return visible;
  };

  // Calculate current slide index for dots (mobile)
  const getCurrentSlideIndex = () => {
    return Math.floor(currentIndex / mobileItemsToShow);
  };

  // Resume auto-slide helper
  const resumeAutoSlide = () => {
    setTimeout(() => {
      isUserInteractingRef.current = false;
      // Restart auto-slide
      if (typeof window !== 'undefined' && window.innerWidth < 768 && totalItems > mobileItemsToShow) {
        if (autoSlideIntervalRef.current) {
          clearInterval(autoSlideIntervalRef.current);
        }
        autoSlideIntervalRef.current = setInterval(() => {
          if (!isUserInteractingRef.current) {
            setCurrentIndex((prev) => (prev + 1) % totalItems);
          }
        }, 5000);
      }
    }, 3000);
  };

  // Set up auto-slide on mount and when currentIndex changes (mobile only)
  useEffect(() => {
    // Auto-slide function for mobile only
    const startAutoSlide = () => {
      // Check if mobile (window width < 768px)
      if (typeof window !== 'undefined' && window.innerWidth < 768 && totalItems > mobileItemsToShow) {
        if (autoSlideIntervalRef.current) {
          clearInterval(autoSlideIntervalRef.current);
        }
        autoSlideIntervalRef.current = setInterval(() => {
          if (!isUserInteractingRef.current) {
            setCurrentIndex((prev) => (prev + 1) % totalItems);
          }
        }, 5000); // 5 seconds
      }
    };

    startAutoSlide();
    
    // Handle window resize
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        // Clear interval on desktop
        if (autoSlideIntervalRef.current) {
          clearInterval(autoSlideIntervalRef.current);
          autoSlideIntervalRef.current = null;
        }
      } else {
        startAutoSlide();
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      if (autoSlideIntervalRef.current) {
        clearInterval(autoSlideIntervalRef.current);
      }
      window.removeEventListener('resize', handleResize);
    };
  }, [currentIndex, totalItems, mobileItemsToShow]);

  return (
    <section
      className={`py-12 sm:py-16 md:py-24 px-4 sm:px-6 lg:px-8 ${
        background.className || ""
      }`}
      style={background.style}
    >
      <div className="max-w-7xl mx-auto">
        {content.title && (
          <div className="text-center mb-8 sm:mb-12 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 px-2" style={{ color: "var(--color-text-primary)" }}>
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

        {totalItems > 0 && (
          <div className="relative">
            {/* Left Arrow - Hidden on mobile */}
            {totalItems > itemsToShow && (
              <button
                onClick={prevSlide}
                className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-12 h-12 bg-transparent border-2 rounded-full items-center justify-center shadow-md hover:scale-110 transition-all backdrop-blur-sm"
                style={{ borderColor: "var(--color-border-dark-medium)", color: "var(--color-text-primary)" }}
                aria-label="Previous"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
            )}

            {/* Carousel Container - Swipeable on mobile */}
            <div
              className="relative overflow-hidden"
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              style={{ touchAction: 'pan-y' }}
            >
              {/* Mobile: Show 1 item at a time */}
              <div className="md:hidden overflow-hidden">
                <div 
                  className="flex transition-transform duration-500 ease-in-out"
                  style={{
                    transform: `translateX(-${currentIndex * 100}%)`
                  }}
                >
                {highlights.map((highlight, index) => (
                  <div
                    key={index}
                    className="group relative p-6 rounded-xl backdrop-blur-sm border transition-all duration-300 overflow-hidden flex-shrink-0 w-full px-4"
                    style={{ backgroundColor: "var(--color-white)", borderColor: "var(--color-border-dark)" }}
                  >
                    <div className="relative z-10">
                      {highlight.image && (
                        <div
                          className="w-20 h-20 mb-6 rounded-xl backdrop-blur-sm flex items-center justify-center transform transition-all duration-300 shadow-lg"
                          style={{ backgroundColor: "var(--color-primary)", borderColor: "var(--color-border-dark)" }}
                        >
                          {isImageUrl(highlight.image) ? (
                            <Image
                              src={highlight.image}
                              alt={highlight.title || "Highlight"}
                              width={56}
                              height={56}
                              className="object-contain p-2"
                              unoptimized
                              onError={(e) => {
                                e.currentTarget.style.display = "none";
                              }}
                            />
                          ) : (
                            <span className="text-4xl" style={{ color: "var(--color-white)" }}>
                              {highlight.image}
                            </span>
                          )}
                        </div>
                      )}
                      {highlight.title && (
                        <h3 className="text-xl font-bold mb-3" style={{ color: "var(--color-text-primary)" }}>
                          {highlight.title}
                        </h3>
                      )}
                      {highlight.description && (
                        <p
                          className="leading-relaxed text-sm"
                          style={{ color: "var(--color-text-primary)", opacity: 0.8 }}
                        >
                          {highlight.description}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
                </div>
              </div>
              {/* Desktop: Show 3 items */}
              <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-8 px-8">
                {getVisibleItems(false).map(
                  ({ item: highlight, originalIndex }, visibleIndex) => (
                    <div
                      key={`highlight-${originalIndex}-${visibleIndex}-${
                        highlight.title || visibleIndex
                      }`}
                      className="group relative p-8 rounded-xl backdrop-blur-sm border transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 overflow-hidden"
                      style={{ backgroundColor: "var(--color-white)", borderColor: "var(--color-border-dark)" }}
                    >
                      {/* Light gradient overlay on hover */}
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-all duration-300" style={{ background: "var(--color-primary-gradient)" }}></div>

                      <div className="relative z-10">
                        {highlight.image && (
                          <div
                            className="w-20 h-20 mb-6 rounded-xl backdrop-blur-sm flex items-center justify-center transform group-hover:scale-110 transition-all duration-300 shadow-lg"
                            style={{ backgroundColor: "var(--color-primary)", borderColor: "var(--color-border-dark)" }}
                          >
                            {isImageUrl(highlight.image) ? (
                              <Image
                                src={highlight.image}
                                alt={highlight.title || "Highlight"}
                                width={56}
                                height={56}
                                className="object-contain p-2"
                                unoptimized
                                onError={(e) => {
                                  e.currentTarget.style.display = "none";
                                }}
                              />
                            ) : (
                              <span className="text-4xl" style={{ color: "var(--color-white)" }}>
                                {highlight.image}
                              </span>
                            )}
                          </div>
                        )}
                        {highlight.title && (
                          <h3 className="text-xl font-bold mb-3 transition-colors group-hover:text-[var(--color-primary)]" style={{ color: "var(--color-text-primary)" }}>
                            {highlight.title}
                          </h3>
                        )}
                        {highlight.description && (
                          <p
                            className="leading-relaxed text-sm"
                            style={{ color: "var(--color-text-primary)", opacity: 0.8 }}
                          >
                            {highlight.description}
                          </p>
                        )}
                      </div>
                    </div>
                  )
                )}
              </div>
            </div>

            {/* Right Arrow - Hidden on mobile */}
            {totalItems > itemsToShow && (
              <button
                onClick={nextSlide}
                className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-12 h-12 bg-transparent border-2 rounded-full items-center justify-center shadow-md hover:scale-110 transition-all backdrop-blur-sm"
                style={{ borderColor: "var(--color-border-dark-medium)", color: "var(--color-text-primary)" }}
                aria-label="Next"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            )}

            {/* Dot Indicators - Only visible on mobile */}
            {totalItems > mobileItemsToShow && (
              <div className="flex justify-center gap-2 mt-8 md:hidden">
                {Array.from({ length: totalSlides }).map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index * mobileItemsToShow)}
                    className="w-2 h-2 rounded-full transition-all"
                    style={getCurrentSlideIndex() === index ? { backgroundColor: "var(--color-green-accent)", width: "2rem" } : { width: "0.5rem" }}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {highlights.length === 0 && (
          <div className="text-center py-12">
            <p style={{ color: "var(--color-text-primary)", opacity: 0.7 }}>
              No highlights to display yet.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

