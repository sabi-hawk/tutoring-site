"use client";

import Image from "next/image";
import { Section } from "@/lib/api";
import { useState, useRef, useEffect } from "react";
import {
  getBackgroundStyle,
  getDefaultBackground,
} from "@/lib/section-helpers";

interface PortfolioSectionProps {
  section: Section;
}

// Helper to check if image is a URL
const isImageUrl = (image?: string): boolean => {
  if (!image) return false;
  return image.startsWith("http") || image.startsWith("/");
};

export default function PortfolioSection({ section }: PortfolioSectionProps) {
  const { content } = section;
  const backgroundColor =
    (content.backgroundColor as string) || getDefaultBackground("portfolio");
  const background = getBackgroundStyle(
    backgroundColor,
    content.backgroundColorOpacity as number
  );
  const projects = Array.isArray(content.projects) ? content.projects : [];
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);
  const autoSlideIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const isUserInteractingRef = useRef(false);

  const itemsToShow = 3;
  const totalItems = projects.length;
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
      visible.push({ item: projects[index], originalIndex: index });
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
      if (
        typeof window !== "undefined" &&
        window.innerWidth < 768 &&
        totalItems > mobileItemsToShow
      ) {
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
      if (
        typeof window !== "undefined" &&
        window.innerWidth < 768 &&
        totalItems > mobileItemsToShow
      ) {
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

    window.addEventListener("resize", handleResize);

    return () => {
      if (autoSlideIntervalRef.current) {
        clearInterval(autoSlideIntervalRef.current);
      }
      window.removeEventListener("resize", handleResize);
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
              style={{ touchAction: "pan-y" }}
            >
              {/* Mobile: Show 1 item at a time */}
              <div className="md:hidden overflow-hidden">
                <div
                  className="flex transition-transform duration-500 ease-in-out"
                  style={{
                    transform: `translateX(-${currentIndex * 100}%)`,
                  }}
                >
                  {projects.map((project, index) => (
                    <div
                      key={index}
                      className="group relative rounded-xl overflow-hidden shadow-lg transition-all duration-300 shrink-0 w-full px-4"
                      style={{ backgroundColor: "var(--color-white)" }}
                    >
                      <div className="relative h-64 overflow-hidden" >
                        {isImageUrl(project.image) && project.image ? (
                          <Image
                            src={project.image}
                            alt={project.title || "Project"}
                            fill
                            className="object-cover transition-transform duration-500"
                            unoptimized
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <div className="text-6xl" style={{ color: "var(--color-white)" }}>
                              {project.image || "💼"}
                            </div>
                          </div>
                        )}
                      </div>
                      <div className="p-6">
                        {project.category && (
                          <span
                            className="inline-block px-3 py-1 text-xs font-semibold rounded-full mb-3"
                            style={{
                              backgroundColor: "var(--color-pattern-primary-light)",
                              color: "var(--color-primary)",
                            }}
                          >
                            {project.category}
                          </span>
                        )}
                        {project.title && (
                          <h3 className="text-xl font-bold mb-3" style={{ color: "var(--color-text-primary)" }}>
                            {project.title}
                          </h3>
                        )}
                        {project.description && (
                          <p
                            className="mb-4 line-clamp-3"
                            style={{ color: "var(--color-text-primary)", opacity: 0.8 }}
                          >
                            {project.description}
                          </p>
                        )}
                        {Array.isArray(project.technologies) &&
                          project.technologies.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                              {project.technologies.map(
                                (tech: string, techIndex: number) => (
                                  <span
                                    key={techIndex}
                                    className="px-2 py-1 text-xs font-medium rounded"
                                    style={{ backgroundColor: "var(--color-overlay-dark-medium)", color: "var(--color-text-primary)" }}
                                  >
                                    {tech}
                                  </span>
                                )
                              )}
                            </div>
                          )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              {/* Desktop: Show 3 items */}
              <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-8 px-8">
                {getVisibleItems(false).map(
                  ({ item: project, originalIndex }) => (
                    <div
                      key={originalIndex}
                      className="group relative rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
                      style={{ backgroundColor: "var(--color-white)" }}
                    >
                      {/* Project Image */}
                      <div className="relative h-64 overflow-hidden" >
                        {isImageUrl(project.image) && project.image ? (
                          <Image
                            src={project.image}
                            alt={project.title || "Project"}
                            fill
                            className="object-cover group-hover:scale-110 transition-transform duration-500"
                            unoptimized
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <div className="text-6xl animate-float" style={{ color: "var(--color-white)" }}>
                              {project.image || "💼"}
                            </div>
                          </div>
                        )}
                        {/* Overlay on hover */}
                        {/* <div className=" absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                      {project.link && (
                        <Link
                          href={project.link}
                          className="font-semibold hover:underline"
                          style={{ color: "var(--color-white)" }}
                        >
                          View Project →
                        </Link>
                      )}
                    </div> */}
                      </div>

                      {/* Project Content */}
                      <div className="p-6">
                        {project.category && (
                          <span
                            className="inline-block px-3 py-1 text-xs font-semibold rounded-full mb-3"
                            style={{
                              backgroundColor: "var(--color-pattern-primary-light)",
                              color: "var(--color-primary)",
                            }}
                          >
                            {project.category}
                          </span>
                        )}
                        {project.title && (
                          <h3 className="text-xl font-bold mb-3 transition-colors group-hover:text-[var(--color-primary)]" style={{ color: "var(--color-text-primary)" }}>
                            {project.title}
                          </h3>
                        )}
                        {project.description && (
                          <p
                            className="mb-4 line-clamp-3"
                            style={{ color: "var(--color-text-primary)", opacity: 0.8 }}
                          >
                            {project.description}
                          </p>
                        )}
                        {Array.isArray(project.technologies) &&
                          project.technologies.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                              {project.technologies.map(
                                (tech: string, techIndex: number) => (
                                  <span
                                    key={techIndex}
                                    className="px-2 py-1 text-xs font-medium rounded"
                                    style={{ color: "var(--color-text-primary)", backgroundColor: "var(--color-overlay-dark)"}}
                                  >
                                    {tech}
                                  </span>
                                )
                              )}
                            </div>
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

        {projects.length === 0 && (
          <div className="text-center py-12">
            <p style={{ color: "var(--color-text-primary)", opacity: 0.7 }}>No projects to display yet.</p>
          </div>
        )}
      </div>
    </section>
  );
}
