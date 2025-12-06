"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ProjectCard from "./ProjectCard";
import Footer from "@/components/Shared/Footer";

// Register ScrollTrigger plugin
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const categories = [
  "All",
  "Architecture",
  "Interior",
  "Commercial",
  "Residential",
  "Landscape",
];

const projects = [
  {
    id: 1,
    title: "Horizon Tower",
    description:
      "A contemporary high-rise redefining urban living with sustainable design principles.",
    category: "Architecture",
    image:
      "https://images.unsplash.com/photo-1568231751187-29998351ad7e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    year: "2024",
  },
  {
    id: 2,
    title: "Serene Living",
    description:
      "Minimalist interior design for a luxury penthouse overlooking the bay.",
    category: "Interior",
    image:
      "https://images.unsplash.com/photo-1758565811178-6341e9999f48?q=80&w=709&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    year: "2024",
  },
  {
    id: 3,
    title: "The Atrium",
    description:
      "Corporate headquarters featuring an expansive central atrium with natural lighting.",
    category: "Commercial",
    image:
      "https://images.unsplash.com/photo-1676032455607-f65f49bf89cd?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    year: "2023",
  },
  {
    id: 4,
    title: "Villa Solace",
    description:
      "A private residence blending contemporary aesthetics with natural surroundings.",
    category: "Residential",
    image:
      "https://plus.unsplash.com/premium_photo-1745946640178-69beac3840cc?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    year: "2024",
  },
  {
    id: 5,
    title: "Urban Oasis",
    description:
      "Transforming urban spaces into sustainable green environments.",
    category: "Landscape",
    image:
      "https://plus.unsplash.com/premium_photo-1699566448055-671c8dbcc7ee?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    year: "2023",
  },
  {
    id: 6,
    title: "The Glass House",
    description:
      "Transparent architecture creating seamless indoor-outdoor connections.",
    category: "Residential",
    image:
      "https://images.unsplash.com/photo-1678623453658-5b5707b8d7ec?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    year: "2023",
  },
  {
    id: 7,
    title: "Boutique Hotel Noir",
    description:
      "Intimate luxury hospitality design with a focus on guest experience.",
    category: "Commercial",
    image:
      "https://plus.unsplash.com/premium_photo-1676321046695-55e74d0f74e7?q=80&w=758&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    year: "2024",
  },
  {
    id: 8,
    title: "Zen Workspace",
    description:
      "Office interior embracing biophilic design and employee wellness.",
    category: "Interior",
    image:
      "https://images.unsplash.com/photo-1597935258735-285ded529e93?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    year: "2023",
  },
  {
    id: 9,
    title: "Coastal Retreat",
    description:
      "Beachfront residence with panoramic ocean views and organic forms.",
    category: "Architecture",
    image:
      "https://plus.unsplash.com/premium_photo-1684450118907-ee3e684c3455?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    year: "2024",
  },
];

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [filteredProjects, setFilteredProjects] = useState(projects);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const heroRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const filterRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  // Initial page load animation
  useEffect(() => {
    const tl = gsap.timeline();

    // Animate hero section
    gsap.set([headlineRef.current, taglineRef.current, filterRef.current], {
      opacity: 0,
      y: 60,
    });

    tl.to(headlineRef.current, {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: "power3.out",
    })
      .to(
        taglineRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
        },
        "-=0.6"
      )
      .to(
        filterRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
        },
        "-=0.5"
      );

    // Setup scroll-triggered animations for project cards
    const cards = cardsRef.current.filter(Boolean);

    gsap.set(cards, {
      opacity: 0,
      y: 100,
    });

    cards.forEach((card, index) => {
      gsap.to(card, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.out",
        delay: 0.1 * index,
        scrollTrigger: {
          trigger: card,
          start: "top bottom-=100",
          toggleActions: "play none none none",
        },
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  // Filter animation
  useEffect(() => {
    const filtered =
      activeCategory === "All"
        ? projects
        : projects.filter((p) => p.category === activeCategory);

    // Animate out current cards
    const currentCards = cardsRef.current.filter(Boolean);

    gsap.to(currentCards, {
      opacity: 0,
      y: 30,
      duration: 0.3,
      stagger: 0.03,
      ease: "power2.in",
      onComplete: () => {
        setFilteredProjects(filtered);
      },
    });
  }, [activeCategory]);

  // Animate in new filtered cards
  useEffect(() => {
    const cards = cardsRef.current.filter(Boolean);

    gsap.fromTo(
      cards,
      {
        opacity: 0,
        y: 60,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: "power3.out",
        delay: 0.1,
      }
    );
  }, [filteredProjects]);

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="pt-32 pb-16 md:pt-40 md:pb-24 px-6 md:px-12 lg:px-20"
      >
        <div className="max-w-7xl mx-auto">
          <h1
            ref={headlineRef}
            className="text-6xl md:text-8xl lg:text-9xl font-light tracking-tight text-stone-900 mb-6"
          >
            Projects
          </h1>
          <p
            ref={taglineRef}
            className="text-lg md:text-xl lg:text-2xl font-light text-stone-500 max-w-2xl tracking-wide"
          >
            A curated collection of architectural works and interior designs
            that embody our commitment to timeless elegance and innovation.
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section
        ref={filterRef}
        className="px-6 md:px-12 lg:px-20 pb-12 md:pb-16"
      >
        <div className="max-w-7xl mx-auto">
          {/* Desktop Filter */}
          <div className="hidden md:flex items-center gap-2 flex-wrap">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2.5 text-sm font-light tracking-wide rounded-full border transition-all duration-300 ${
                  activeCategory === category
                    ? "bg-stone-900 text-white border-stone-900"
                    : "bg-transparent text-stone-600 border-stone-300 hover:border-stone-900 hover:text-stone-900"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Mobile Filter Dropdown */}
          <div className="md:hidden relative">
            <button
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="w-full flex items-center justify-between px-5 py-3 text-sm font-light tracking-wide rounded-full border border-stone-300 bg-white text-stone-900"
            >
              <span>{activeCategory}</span>
              <svg
                className={`w-4 h-4 transition-transform duration-300 ${
                  isFilterOpen ? "rotate-180" : ""
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>

            {isFilterOpen && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl border border-stone-200 shadow-lg overflow-hidden z-20">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => {
                      setActiveCategory(category);
                      setIsFilterOpen(false);
                    }}
                    className={`w-full px-5 py-3 text-left text-sm font-light tracking-wide transition-colors duration-200 ${
                      activeCategory === category
                        ? "bg-stone-100 text-stone-900"
                        : "text-stone-600 hover:bg-stone-50"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Project Count */}
          <p className="mt-6 text-sm font-light text-stone-400 tracking-wide">
            Showing {filteredProjects.length} project
            {filteredProjects.length !== 1 ? "s" : ""}
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="px-6 md:px-12 lg:px-20 pb-24 md:pb-32">
        <div className="max-w-7xl mx-auto">
          <div
            ref={gridRef}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          >
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                ref={(el) => {
                  cardsRef.current[index] = el;
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="px-6 md:px-12 lg:px-20 pb-24 md:pb-32">
        <div className="max-w-7xl mx-auto border-t border-stone-200 pt-16 md:pt-24">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-stone-900 mb-4">
                Have a project in mind?
              </h2>
              <p className="text-lg font-light text-stone-500">
                {"Let's collaborate and bring your vision to life."}
              </p>
            </div>
            <a
              href="/contact"
              className="inline-flex items-center gap-3 px-8 py-4 bg-stone-900 text-white text-sm font-light tracking-wide rounded-full transition-all duration-300 hover:bg-stone-800 hover:gap-5 group"
            >
              Get in Touch
              <svg
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Projects;
