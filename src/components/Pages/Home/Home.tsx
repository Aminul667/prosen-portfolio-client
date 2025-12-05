"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { gsap } from "gsap";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Slide {
  id: number;
  image: string;
  title: string;
  description: string;
}

const slides: Slide[] = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1605774337664-7a846e9cdf17?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    title: "Design Excellence",
    description: "Where innovation meets timeless elegance in every detail",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    title: "Refined Living",
    description: "Crafting spaces that inspire and transform everyday moments",
  },
  {
    id: 3,
    image:
      "https://plus.unsplash.com/premium_photo-1661963582600-3f5c843cd296?q=80&w=1091&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    title: "Natural Beauty",
    description:
      "Embracing the harmony between nature and sophisticated design",
  },
  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1682337196606-08bf80303823?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    title: "Creative Vision",
    description: "Pushing boundaries through bold artistic expression",
  },
];

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const sliderRef = useRef<HTMLDivElement>(null);
  const slidesContainerRef = useRef<HTMLDivElement>(null);
  const autoSlideRef = useRef<NodeJS.Timeout | null>(null);
  const currentIndexRef = useRef(0);

  const animateSlide = useCallback(
    (nextIndex: number, direction: "next" | "prev") => {
      if (isAnimating || !slidesContainerRef.current) return;
      if (nextIndex === currentIndexRef.current) return;

      setIsAnimating(true);

      const slideElements =
        slidesContainerRef.current.querySelectorAll(".slide-item");
      const currentEl = slideElements[currentIndexRef.current] as HTMLElement;
      const nextEl = slideElements[nextIndex] as HTMLElement;
      const currentContent = currentEl?.querySelector(".slide-content");
      const nextContent = nextEl?.querySelector(".slide-content");
      const currentImage = currentEl?.querySelector(".slide-bg");
      const nextImage = nextEl?.querySelector(".slide-bg");

      if (!currentEl || !nextEl) {
        setIsAnimating(false);
        return;
      }

      const tl = gsap.timeline({
        onComplete: () => {
          gsap.set(currentEl, { opacity: 0, zIndex: 1 });
          gsap.set(currentImage, { scale: 1 });
          setIsAnimating(false);
        },
      });

      // Set initial state for next slide
      gsap.set(nextEl, { opacity: 1, zIndex: 2 });
      gsap.set(nextImage, { scale: 1.15 });
      gsap.set(nextContent, { opacity: 0, y: 80 });

      tl.to(
        currentContent,
        {
          opacity: 0,
          y: -30,
          duration: 0.6,
          ease: "power2.inOut",
        },
        0
      );

      tl.to(
        currentImage,
        {
          scale: 1.1,
          duration: 1.4,
          ease: "power2.inOut",
        },
        0
      );

      tl.to(
        currentEl,
        {
          opacity: 0,
          duration: 1,
          ease: "power2.inOut",
        },
        0.2
      );

      tl.to(
        nextImage,
        {
          scale: 1,
          duration: 1.8,
          ease: "power2.out",
        },
        0
      );

      tl.to(
        nextContent,
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
        },
        0.5
      );

      currentIndexRef.current = nextIndex;
      setCurrentSlide(nextIndex);
    },
    [isAnimating]
  );

  const goToNext = useCallback(() => {
    const nextIndex = (currentIndexRef.current + 1) % slides.length;
    animateSlide(nextIndex, "next");
  }, [animateSlide]);

  const goToPrev = useCallback(() => {
    const prevIndex =
      (currentIndexRef.current - 1 + slides.length) % slides.length;
    animateSlide(prevIndex, "prev");
  }, [animateSlide]);

  const goToSlide = useCallback(
    (index: number) => {
      if (index !== currentIndexRef.current) {
        animateSlide(index, index > currentIndexRef.current ? "next" : "prev");
      }
    },
    [animateSlide]
  );

  // Auto-slide functionality
  useEffect(() => {
    if (!isPaused && !isAnimating) {
      autoSlideRef.current = setInterval(() => {
        goToNext();
      }, 5000);
    }

    return () => {
      if (autoSlideRef.current) {
        clearInterval(autoSlideRef.current);
      }
    };
  }, [isPaused, isAnimating, goToNext]);

  // Initialize first slide
  useEffect(() => {
    if (slidesContainerRef.current) {
      const slideElements =
        slidesContainerRef.current.querySelectorAll(".slide-item");
      slideElements.forEach((el, index) => {
        const image = el.querySelector(".slide-bg");
        if (index === 0) {
          gsap.set(el, { opacity: 1, zIndex: 2 });
          gsap.set(image, { scale: 1 });
          const content = el.querySelector(".slide-content");
          gsap.fromTo(
            content,
            { opacity: 0, y: 80 },
            {
              opacity: 1,
              y: 0,
              duration: 1.2,
              delay: 0.3,
              ease: "power3.out",
            }
          );
          gsap.fromTo(
            image,
            { scale: 1.1 },
            { scale: 1, duration: 8, ease: "power1.out" }
          );
        } else {
          gsap.set(el, { opacity: 0, zIndex: 1 });
          gsap.set(image, { scale: 1 });
        }
      });
    }
  }, []);

  const handleMouseEnter = () => setIsPaused(true);
  const handleMouseLeave = () => setIsPaused(false);

  return (
    <div
      ref={sliderRef}
      className="relative w-full h-screen overflow-hidden bg-neutral-950"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Slides Container */}
      <div ref={slidesContainerRef} className="relative w-full h-full">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className="slide-item absolute inset-0 w-full h-full"
            style={{ opacity: 0 }}
          >
            <div
              className="slide-bg absolute inset-0 bg-cover bg-center bg-no-repeat will-change-transform"
              style={{ backgroundImage: `url(${slide.image})` }}
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/30 to-black/20" />
            <div className="absolute inset-0 bg-linear-to-r from-black/50 via-transparent to-transparent" />

            {/* Content */}
            <div className="slide-content absolute inset-0 flex flex-col justify-end pb-24 md:pb-32 lg:pb-40">
              <div className="px-6 md:px-12 lg:px-20 w-full">
                <div className="max-w-2xl">
                  <h2 className="text-4xl md:text-5xl lg:text-7xl font-light text-white tracking-tight leading-none mb-4 md:mb-6">
                    {slide.title}
                  </h2>
                  <p className="text-base md:text-lg lg:text-xl text-white/80 font-light leading-relaxed max-w-xl">
                    {slide.description}
                  </p>
                  <div className="mt-8 md:mt-12 flex items-center gap-4">
                    <span className="text-white/60 text-sm font-light tracking-widest">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="w-12 h-px bg-white/30" />
                    <span className="text-white/40 text-sm font-light tracking-widest">
                      {String(slides.length).padStart(2, "0")}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Progress Indicators - Mobile */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 md:hidden z-10">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            disabled={isAnimating}
            className={`h-2 rounded-full transition-all duration-500 ${
              index === currentSlide
                ? "bg-white w-8"
                : "bg-white/40 w-2 hover:bg-white/60"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      <div className="absolute bottom-8 right-6 md:right-12 lg:right-20 flex items-center gap-3 z-10">
        <button
          onClick={goToPrev}
          disabled={isAnimating}
          className="group w-12 h-12 md:w-14 md:h-14 rounded-full border border-white/20 flex items-center justify-center transition-all duration-300 hover:bg-white/10 hover:border-white/40 focus:outline-none focus:ring-2 focus:ring-white/20 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:border-white/20"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-5 h-5 md:w-6 md:h-6 text-white/70 group-hover:text-white group-disabled:text-white/40 transition-colors" />
        </button>
        <button
          onClick={goToNext}
          disabled={isAnimating}
          className="group w-12 h-12 md:w-14 md:h-14 rounded-full border border-white/20 flex items-center justify-center transition-all duration-300 hover:bg-white/10 hover:border-white/40 focus:outline-none focus:ring-2 focus:ring-white/20 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:border-white/20"
          aria-label="Next slide"
        >
          <ChevronRight className="w-5 h-5 md:w-6 md:h-6 text-white/70 group-hover:text-white group-disabled:text-white/40 transition-colors" />
        </button>
      </div>

      {/* Auto-play Indicator */}
      <div className="absolute top-8 right-6 md:right-12 lg:right-20 z-10">
        <div className="flex items-center gap-3">
          <div
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              isPaused ? "bg-white/40" : "bg-white animate-pulse"
            }`}
          />
          <span className="text-white/50 text-xs font-light tracking-widest uppercase">
            {isPaused ? "Paused" : "Auto"}
          </span>
        </div>
      </div>

      {/* Vertical Progress Indicators - Desktop */}
      <div className="hidden md:block absolute top-1/2 -translate-y-1/2 right-6 md:right-12 lg:right-20 z-10">
        <div className="flex flex-col items-center gap-4">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              disabled={isAnimating}
              className={`transition-all duration-500 disabled:cursor-not-allowed ${
                index === currentSlide
                  ? "w-px h-12 bg-white"
                  : "w-px h-6 bg-white/30 hover:bg-white/50"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
