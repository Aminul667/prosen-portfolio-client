"use client";

import { useEffect, useRef, useState, useLayoutEffect } from "react";
import gsap from "gsap";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Projects", href: "/projects" },
  { name: "Photography", href: "/photography" },
  { name: "News", href: "/news" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<(HTMLAnchorElement | null)[]>([]);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const isAnimatingRef = useRef(false);
  const shouldAnimateRef = useRef(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useLayoutEffect(() => {
    if (isOpen && shouldAnimateRef.current) {
      shouldAnimateRef.current = false;

      if (timelineRef.current) {
        timelineRef.current.kill();
      }

      // Set initial states immediately
      gsap.set(overlayRef.current, { opacity: 0 });
      gsap.set(linksRef.current, { opacity: 0, y: 80, rotateX: -20 });
      gsap.set(closeButtonRef.current, {
        opacity: 0,
        scale: 0.5,
        rotation: -180,
      });
      gsap.set(footerRef.current, { opacity: 0, y: 20 });

      const tl = gsap.timeline({
        onComplete: () => {
          isAnimatingRef.current = false;
        },
      });
      timelineRef.current = tl;

      // Animate overlay
      tl.to(overlayRef.current, {
        opacity: 1,
        duration: 0.6,
        ease: "power2.out",
      });

      // Animate close button
      tl.to(
        closeButtonRef.current,
        {
          opacity: 1,
          scale: 1,
          rotation: 0,
          duration: 0.5,
          ease: "back.out(1.7)",
        },
        "-=0.4"
      );

      // Animate navigation links with stagger
      tl.to(
        linksRef.current,
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 0.9,
          stagger: 0.1,
          ease: "power3.out",
        },
        "-=0.4"
      );

      // Animate footer
      tl.to(
        footerRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power2.out",
        },
        "-=0.6"
      );
    }
  }, [isOpen]);

  const openMenu = () => {
    if (isAnimatingRef.current) return;
    isAnimatingRef.current = true;
    shouldAnimateRef.current = true;
    setIsOpen(true);
  };

  const closeMenu = () => {
    if (isAnimatingRef.current || !isOpen) return;
    isAnimatingRef.current = true;

    if (timelineRef.current) {
      timelineRef.current.kill();
    }

    const tl = gsap.timeline({
      onComplete: () => {
        setIsOpen(false);
        isAnimatingRef.current = false;
      },
    });
    timelineRef.current = tl;

    tl.to(footerRef.current, {
      opacity: 0,
      y: 20,
      duration: 0.3,
      ease: "power2.in",
    });

    tl.to(
      closeButtonRef.current,
      {
        opacity: 0,
        scale: 0.5,
        rotation: 90,
        duration: 0.35,
        ease: "power2.in",
      },
      "-=0.2"
    );

    tl.to(
      linksRef.current,
      {
        opacity: 0,
        y: -50,
        rotateX: 10,
        duration: 0.45,
        stagger: 0.05,
        ease: "power2.in",
      },
      "-=0.25"
    );

    tl.to(
      overlayRef.current,
      {
        opacity: 0,
        duration: 0.45,
        ease: "power2.inOut",
      },
      "-=0.3"
    );
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        closeMenu();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  // changed the color
  return (
    <>
      {/* Hamburger Button - Top Left */}
      <button
        onClick={openMenu}
        className="fixed top-6 left-6 z-50 flex flex-col items-center justify-center w-12 h-12 gap-1.5 bg-black/10 backdrop-blur-sm rounded-full border border-white/20 transition-all duration-300 hover:bg-black/20 hover:scale-105 group"
        aria-label="Open menu"
      >
        <span className="block w-5 h-[1.5px] bg-white transition-all duration-300 group-hover:w-6" />
        <span className="block w-5 h-[1.5px] bg-white transition-all duration-300" />
        <span className="block w-5 h-[1.5px] bg-white transition-all duration-300 group-hover:w-4" />
      </button>

      {isOpen && (
        <div
          ref={menuRef}
          className="fixed inset-0 z-100"
          style={{ perspective: "1200px" }}
        >
          {/* Background Overlay */}
          <div
            ref={overlayRef}
            onClick={closeMenu}
            className="absolute inset-0 bg-neutral-950/70 backdrop-blur-xl cursor-pointer"
          />

          {/* Close Button */}
          <button
            ref={closeButtonRef}
            onClick={(e) => {
              e.stopPropagation();
              closeMenu();
            }}
            className="absolute top-6 right-6 z-110 flex items-center justify-center w-12 h-12 bg-white/5 rounded-full border border-white/10 transition-all duration-300 hover:bg-white/10 hover:scale-110 cursor-pointer"
            aria-label="Close menu"
          >
            <svg
              className="w-5 h-5 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>

          {/* Menu Content */}
          <div className="relative z-10 flex flex-col items-center justify-center h-full px-6 pointer-events-none">
            {/* Navigation Links */}
            <nav className="flex flex-col items-center gap-4 md:gap-7 pointer-events-auto">
              {navLinks.map((link, index) => (
                <a
                  key={link.name}
                  ref={(el) => {
                    linksRef.current[index] = el;
                  }}
                  href={link.href}
                  onClick={closeMenu}
                  className="relative text-3xl md:text-4xl lg:text-5xl font-light text-white/70 tracking-tight transition-all duration-500 hover:text-white group"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <span className="relative inline-block">
                    {link.name}
                    <span className="absolute bottom-0 left-0 w-0 h-px bg-white transition-all duration-500 ease-out group-hover:w-full" />
                  </span>
                  <span className="absolute -left-8 md:-left-12 top-1/2 -translate-y-1/2 text-xs md:text-sm font-normal text-white/30 opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:-left-10 md:group-hover:-left-14">
                    0{index + 1}
                  </span>
                </a>
              ))}
            </nav>

            {/* Footer Info */}
            <div
              ref={footerRef}
              className="absolute bottom-8 left-6 right-6 flex flex-col md:flex-row items-center justify-between gap-4 text-white/40 text-xs md:text-sm font-light tracking-wide pointer-events-auto"
            >
              <div className="flex items-center gap-6">
                <a
                  href="#"
                  className="transition-colors duration-300 hover:text-white"
                >
                  Instagram
                </a>
                <a
                  href="#"
                  className="transition-colors duration-300 hover:text-white"
                >
                  Twitter
                </a>
                <a
                  href="#"
                  className="transition-colors duration-300 hover:text-white"
                >
                  LinkedIn
                </a>
              </div>
              <p>© 2025 All Rights Reserved</p>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-white/2 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-white/1 rounded-full blur-3xl pointer-events-none" />
        </div>
      )}
    </>
  );
};

export default Navbar;
