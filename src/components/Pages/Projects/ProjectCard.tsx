"use client";

import { forwardRef, useRef } from "react";
import gsap from "gsap";
import Link from "next/link";

interface Project {
  id: number;
  title: string;
  description: string;
  category: string;
  image: string;
  year: string;
}

const ProjectCard = forwardRef<HTMLDivElement, { project: Project }>(
  ({ project }, ref) => {
    const imageRef = useRef<HTMLDivElement>(null);
    const overlayRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);

    const slug = project.title.toLowerCase().replace(/\s+/g, "-");

    const handleMouseEnter = () => {
      gsap.to(imageRef.current, {
        scale: 1.08,
        duration: 0.6,
        ease: "power2.out",
      });
      gsap.to(overlayRef.current, {
        opacity: 1,
        duration: 0.4,
        ease: "power2.out",
      });
      gsap.to(contentRef.current, {
        y: 0,
        opacity: 1,
        duration: 0.4,
        ease: "power2.out",
      });
    };

    const handleMouseLeave = () => {
      gsap.to(imageRef.current, {
        scale: 1,
        duration: 0.6,
        ease: "power2.out",
      });
      gsap.to(overlayRef.current, {
        opacity: 0,
        duration: 0.4,
        ease: "power2.out",
      });
      gsap.to(contentRef.current, {
        y: 20,
        opacity: 0,
        duration: 0.3,
        ease: "power2.in",
      });
    };

    return (
      <Link href={`/projects/${slug}`}>
        <div
          ref={ref}
          className="group cursor-pointer"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          {/* Image Container */}
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-stone-200 mb-5">
            <div
              ref={imageRef}
              className="absolute inset-0 w-full h-full"
              style={{ willChange: "transform" }}
            >
              <img
                src={project.image || "/placeholder.svg"}
                alt={project.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Overlay */}
            <div
              ref={overlayRef}
              className="absolute inset-0 bg-linear-to-t from-stone-900/80 via-stone-900/20 to-transparent opacity-0"
              style={{ willChange: "opacity" }}
            />

            {/* Hover Content */}
            <div
              ref={contentRef}
              className="absolute bottom-0 left-0 right-0 p-6 opacity-0 translate-y-5"
              style={{ willChange: "transform, opacity" }}
            >
              <p className="text-white/70 text-sm font-light tracking-wide mb-2">
                {project.category}
              </p>
              <p className="text-white text-sm font-light leading-relaxed">
                {project.description}
              </p>
            </div>

            {/* Category Badge */}
            <div className="absolute top-4 left-4">
              <span className="px-3 py-1.5 bg-white/90 backdrop-blur-sm text-stone-900 text-xs font-light tracking-wide rounded-full">
                {project.category}
              </span>
            </div>

            {/* View Project Arrow */}
            <div className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center bg-white/90 backdrop-blur-sm rounded-full opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
              <svg
                className="w-4 h-4 text-stone-900"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M7 17L17 7M17 7H7M17 7v10"
                />
              </svg>
            </div>
          </div>

          {/* Card Info */}
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-xl font-light text-stone-900 mb-1 tracking-tight group-hover:text-stone-600 transition-colors duration-300">
                {project.title}
              </h3>
              <p className="text-sm font-light text-stone-400 tracking-wide">
                {project.year}
              </p>
            </div>
          </div>
        </div>
      </Link>
    );
  }
);

ProjectCard.displayName = "ProjectCard";
export default ProjectCard;
