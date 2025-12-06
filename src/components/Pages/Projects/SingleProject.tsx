"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// Project data
const projects = [
  {
    id: 1,
    slug: "horizon-tower",
    title: "Horizon Tower",
    tagline: "Redefining Urban Living Through Sustainable Design",
    description: `Horizon Tower represents a bold vision for contemporary high-rise architecture. Rising 42 stories above the city skyline, this mixed-use development seamlessly integrates residential spaces, commercial amenities, and public gathering areas.

Our design philosophy centered on creating vertical neighborhoods—intimate communities that foster connection while providing the privacy and amenities expected of luxury urban living. Each floor plate was carefully considered to maximize natural light penetration and cross-ventilation, reducing energy consumption while enhancing occupant comfort.

The building's distinctive facade employs a dynamic glass curtain wall system with integrated photovoltaic cells, generating approximately 15% of the building's energy needs. The stepped massing creates a series of sky gardens at intervals throughout the tower, bringing nature into the urban environment and providing residents with shared outdoor spaces.`,
    category: "Architecture",
    location: "Singapore",
    year: "2024",
    status: "Completed",
    area: "45,000 sqm",
    client: "Marina Development Corp",
    heroImage:
      "https://images.unsplash.com/photo-1568231751187-29998351ad7e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    gallery: [
      "https://images.unsplash.com/photo-1505646601433-6ca1c82e7168?q=80&w=1471&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      "https://images.unsplash.com/photo-1467681336765-a6d1c58c61e9?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      "https://plus.unsplash.com/premium_photo-1732210045708-3803f7e62d16?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      "https://images.unsplash.com/photo-1505646601433-6ca1c82e7168?q=80&w=1471&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    ],
  },
  {
    id: 2,
    slug: "serene-living",
    title: "Serene Living",
    tagline: "Minimalist Elegance for Contemporary Life",
    description: `Serene Living is a comprehensive interior design project for a luxury penthouse overlooking the bay. The client sought a space that would serve as both a peaceful retreat and an elegant entertainment venue.

We approached the design with a philosophy of restrained luxury—using premium materials and careful spatial planning to create environments that feel both expansive and intimate. The palette draws from natural elements: warm oak, cool marble, and soft textiles create a harmonious composition.

Every element was considered for its contribution to the whole. Custom furniture pieces were designed specifically for the space, ensuring perfect proportions and seamless integration with the architecture.`,
    category: "Interior",
    location: "Miami, FL",
    year: "2024",
    status: "Completed",
    area: "850 sqm",
    client: "Private Client",
    heroImage:
      "https://images.unsplash.com/photo-1758565811178-6341e9999f48?q=80&w=709&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    gallery: [
      "https://images.unsplash.com/photo-1758565811178-6341e9999f48?q=80&w=709&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      "https://plus.unsplash.com/premium_photo-1674815329488-c4fc6bf4ced8?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      "https://images.unsplash.com/photo-1606744824163-985d376605aa?q=80&w=1632&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    ],
  },
  {
    id: 3,
    slug: "the-atrium",
    title: "The Atrium",
    tagline: "Where Light Meets Purpose",
    description: `The Atrium corporate headquarters was conceived as a catalyst for collaborative innovation. The 12-story building features a dramatic central void that rises the full height of the structure, bringing natural light deep into the floor plates.

The atrium serves as the social heart of the building, with interconnected bridges and terraces encouraging spontaneous interaction between teams. Planted elements throughout soften the architecture and improve air quality.

The exterior employs a sophisticated double-skin facade system that manages solar gain while maintaining visual transparency, reducing cooling loads by 40% compared to conventional construction.`,
    category: "Commercial",
    location: "Austin, TX",
    year: "2023",
    status: "Completed",
    area: "28,000 sqm",
    client: "TechVenture Holdings",
    heroImage:
      "https://images.unsplash.com/photo-1676032455607-f65f49bf89cd?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    gallery: [
      "https://images.unsplash.com/photo-1676032455607-f65f49bf89cd?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1469&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      "https://images.unsplash.com/photo-1740650800039-d1073fd869d2?q=80&w=1631&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    ],
  },
  {
    id: 4,
    slug: "villa-solace",
    title: "Villa Solace",
    tagline: "A Private Sanctuary in Nature",
    description: `Villa Solace is a private residence that explores the relationship between architecture and landscape. Situated on a gently sloping site with panoramic mountain views, the home was designed to frame specific vistas while providing intimate, sheltered spaces.

The design employs a series of interconnected pavilions, each housing distinct programmatic functions. This approach allows the landscape to flow through the composition, blurring the boundary between interior and exterior.

Materials were selected for their ability to weather gracefully and connect to the local context. Board-formed concrete, weathering steel, and reclaimed timber create a palette that feels both contemporary and timeless.`,
    category: "Residential",
    location: "Aspen, CO",
    year: "2024",
    status: "Completed",
    area: "1,200 sqm",
    client: "Private Client",
    heroImage:
      "https://plus.unsplash.com/premium_photo-1745946640178-69beac3840cc?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    gallery: [
      "https://plus.unsplash.com/premium_photo-1745946640178-69beac3840cc?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      "https://images.unsplash.com/photo-1459535653751-d571815e906b?q=80&w=1468&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      "https://images.unsplash.com/photo-1511585926528-b3e59deb9ba8?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      "https://images.unsplash.com/photo-1666601248988-cd17421bbb29?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    ],
  },
  {
    id: 5,
    slug: "urban-oasis",
    title: "Urban Oasis",
    tagline: "Transforming the Urban Landscape",
    description: `Urban Oasis represents our vision for sustainable urban development. This landscape architecture project transformed a former industrial site into a vibrant public park and community gathering space.

The design respects the site's industrial heritage while introducing new layers of meaning and function. Retained structures have been repurposed as pavilions and gathering spaces, their raw materiality contrasting with new plantings and water features.

Stormwater management was integrated throughout, with bioswales and rain gardens capturing and filtering runoff before it enters the municipal system. Native plantings support local biodiversity and require minimal maintenance.`,
    category: "Landscape",
    location: "Portland, OR",
    year: "2023",
    status: "Completed",
    area: "12 hectares",
    client: "City of Portland",
    heroImage:
      "https://plus.unsplash.com/premium_photo-1699566448055-671c8dbcc7ee?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    gallery: [
      "https://plus.unsplash.com/premium_photo-1699566448055-671c8dbcc7ee?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      "https://plus.unsplash.com/premium_photo-1672116452571-896980a801c8?q=80&w=1471&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    ],
  },
  {
    id: 6,
    slug: "the-glass-house",
    title: "The Glass House",
    tagline: "Transparent Architecture, Boundless Living",
    description: `The Glass House pushes the boundaries of residential architecture through its radical transparency. Located on a secluded wooded lot, the home creates an immersive connection with its natural surroundings.

Floor-to-ceiling glazing on all facades dissolves the traditional boundary between interior and exterior. Operable panels allow the living spaces to open completely to the outdoors, while automated shading systems provide privacy and solar control when needed.

The structural system employs slender steel frames, minimizing visual obstruction and maximizing the sense of openness. Radiant floor heating and displacement ventilation ensure comfort without compromising the clean aesthetic.`,
    category: "Residential",
    location: "Hudson Valley, NY",
    year: "2023",
    status: "Completed",
    area: "450 sqm",
    client: "Private Client",
    heroImage:
      "https://images.unsplash.com/photo-1678623453658-5b5707b8d7ec?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    gallery: [
      "https://images.unsplash.com/photo-1678623453658-5b5707b8d7ec?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      "https://images.unsplash.com/photo-1459535653751-d571815e906b?q=80&w=1468&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      "https://images.unsplash.com/photo-1666601248988-cd17421bbb29?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    ],
  },
  {
    id: 7,
    slug: "boutique-hotel-noir",
    title: "Boutique Hotel Noir",
    tagline: "Intimate Luxury Redefined",
    description: `Boutique Hotel Noir reimagines the hospitality experience through thoughtful design and attention to detail. This 45-room property occupies a historic building in the city's cultural district, blending contemporary luxury with architectural heritage.

The design narrative draws from the building's past as a printing house. Exposed brick walls, original timber beams, and industrial hardware provide an authentic backdrop for carefully curated contemporary interventions.

Each room is unique, responding to the building's irregular floor plates and window placements. Custom millwork, locally sourced artwork, and bespoke lighting create spaces that feel personal and considered.`,
    category: "Commercial",
    location: "Chicago, IL",
    year: "2024",
    status: "Completed",
    area: "3,200 sqm",
    client: "Noir Hospitality Group",
    heroImage:
      "https://plus.unsplash.com/premium_photo-1676321046695-55e74d0f74e7?q=80&w=758&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    gallery: [
      "https://plus.unsplash.com/premium_photo-1676321046695-55e74d0f74e7?q=80&w=758&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      "https://plus.unsplash.com/premium_photo-1746888841255-42d2452f6ebe?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      "https://images.unsplash.com/photo-1644057501622-dfa7dd26dbfb?q=80&w=1081&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    ],
  },
  {
    id: 8,
    slug: "zen-workspace",
    title: "Zen Workspace",
    tagline: "Designing for Wellness and Productivity",
    description: `Zen Workspace is an office interior project that places employee wellness at the center of the design strategy. The 15,000 square foot space accommodates a technology company seeking to attract and retain talent through exceptional workplace design.

Biophilic design principles guide the spatial organization, with living walls, potted plants, and natural materials creating connections to nature throughout. Acoustic planning ensures that focused work and collaborative activities can coexist.

The palette emphasizes natural materials—oak, stone, and leather—balanced with soft textiles and strategic color accents. Flexible furniture systems allow teams to reconfigure their environments as needs evolve.`,
    category: "Interior",
    location: "San Francisco, CA",
    year: "2023",
    status: "Completed",
    area: "1,400 sqm",
    client: "Mindful Technologies",
    heroImage:
      "https://images.unsplash.com/photo-1597935258735-285ded529e93?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    gallery: [
      "https://images.unsplash.com/photo-1597935258735-285ded529e93?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      "https://images.unsplash.com/photo-1634712282287-14ed57b9cc89?q=80&w=1506&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      "https://images.unsplash.com/photo-1633515091011-d1aa4c127590?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    ],
  },
  {
    id: 9,
    slug: "coastal-retreat",
    title: "Coastal Retreat",
    tagline: "Where Architecture Meets the Sea",
    description: `Coastal Retreat is a beachfront residence that celebrates its extraordinary setting. The design responds to the coastal environment through form, materiality, and orientation.

Organic curves echo the movement of waves and dunes, while expansive glazing frames panoramic ocean views. The building's mass is carefully sculpted to minimize wind exposure while maximizing protected outdoor living spaces.

Materials were selected for durability in the marine environment. Weather-resistant timbers, corrosion-resistant metals, and high-performance glazing ensure the building will age gracefully with minimal maintenance.`,
    category: "Architecture",
    location: "Malibu, CA",
    year: "2024",
    status: "Completed",
    area: "680 sqm",
    client: "Private Client",
    heroImage:
      "https://plus.unsplash.com/premium_photo-1684450118907-ee3e684c3455?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    gallery: [
      "https://plus.unsplash.com/premium_photo-1684450118907-ee3e684c3455?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      "https://images.unsplash.com/photo-1488972685288-c3fd157d7c7a?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?q=80&w=1471&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3Dminimalist-luxury-interior-design-living-room.jpg",
    ],
  },
];

const SingleProject = ({ slug }: { slug: string }) => {
  const project = projects.find((p) => p.slug === slug) || projects[0];
  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];
  const prevProject =
    projects[(currentIndex - 1 + projects.length) % projects.length];

  const heroRef = useRef<HTMLDivElement>(null);
  const heroImageRef = useRef<HTMLDivElement>(null);
  const heroContentRef = useRef<HTMLDivElement>(null);
  const detailsRef = useRef<HTMLDivElement>(null);
  const descriptionRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const galleryItemsRef = useRef<(HTMLDivElement | null)[]>([]);
  const navigationRef = useRef<HTMLDivElement>(null);

  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    // Hero parallax effect
    if (heroImageRef.current) {
      gsap.to(heroImageRef.current, {
        yPercent: 30,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }

    // Hero content fade in
    const heroElements = heroContentRef.current?.children;
    if (heroElements) {
      gsap.fromTo(
        heroElements,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.15,
          ease: "power3.out",
          delay: 0.3,
        }
      );
    }

    // Details section animation
    if (detailsRef.current) {
      const detailItems = detailsRef.current.querySelectorAll(".detail-item");
      gsap.fromTo(
        detailItems,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: detailsRef.current,
            start: "top bottom-=100",
            toggleActions: "play none none none",
          },
        }
      );
    }

    // Description section animation
    if (descriptionRef.current) {
      gsap.fromTo(
        descriptionRef.current,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: descriptionRef.current,
            start: "top bottom-=100",
            toggleActions: "play none none none",
          },
        }
      );
    }

    // Gallery items staggered animation
    const galleryItems = galleryItemsRef.current.filter(Boolean);
    galleryItems.forEach((item, index) => {
      gsap.fromTo(
        item,
        { opacity: 0, y: 80, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: item,
            start: "top bottom-=50",
            toggleActions: "play none none none",
          },
        }
      );
    });

    // Navigation section animation
    if (navigationRef.current) {
      gsap.fromTo(
        navigationRef.current,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: navigationRef.current,
            start: "top bottom-=50",
            toggleActions: "play none none none",
          },
        }
      );
    }

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [slug]);

  const details = [
    { label: "Location", value: project.location },
    { label: "Year", value: project.year },
    { label: "Category", value: project.category },
    { label: "Status", value: project.status },
    { label: "Area", value: project.area },
    { label: "Client", value: project.client },
  ];

  return (
    <main className="min-h-screen bg-stone-50">
      {/* Hero Section */}
      <section ref={heroRef} className="relative h-screen overflow-hidden">
        {/* Hero Image with Parallax */}
        <div
          ref={heroImageRef}
          className="absolute inset-0 w-full h-[130%] -top-[15%]"
          style={{ willChange: "transform" }}
        >
          <img
            src={project.heroImage || "/placeholder.svg"}
            alt={project.title}
            className={`w-full h-full object-cover transition-opacity duration-700 ${
              imageLoaded ? "opacity-100" : "opacity-0"
            }`}
            onLoad={() => setImageLoaded(true)}
          />
          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-stone-900/90 via-stone-900/40 to-stone-900/20" />
          <div className="absolute inset-0 bg-gradient-to-r from-stone-900/60 to-transparent" />
        </div>

        {/* Hero Content */}
        <div
          ref={heroContentRef}
          className="absolute inset-0 flex flex-col justify-end px-6 md:px-12 lg:px-20 pb-16 md:pb-24"
        >
          {/* Back Button */}
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-white/70 text-sm font-light tracking-wide mb-8 hover:text-white transition-colors duration-300 group w-fit"
          >
            <svg
              className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M7 17L17 7M7 7h10M7 7v10"
              />
            </svg>
            Back to Projects
          </Link>

          {/* Category Badge */}
          <span className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm text-white text-xs font-light tracking-widest uppercase rounded-full mb-6 w-fit">
            {project.category}
          </span>

          {/* Title */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-light text-white tracking-tight mb-6 max-w-5xl">
            {project.title}
          </h1>

          {/* Tagline */}
          <p className="text-xl md:text-2xl lg:text-3xl font-light text-white/80 tracking-wide max-w-3xl leading-relaxed">
            {project.tagline}
          </p>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50">
          <span className="text-xs font-light tracking-widest uppercase">
            Scroll
          </span>
          <div className="w-px h-12 bg-gradient-to-b from-white/50 to-transparent animate-pulse" />
        </div>
      </section>

      {/* Project Details Section */}
      <section className="px-6 md:px-12 lg:px-20 py-20 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto">
          <div
            ref={detailsRef}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 md:gap-12"
          >
            {details.map((detail, index) => (
              <div key={index} className="detail-item">
                <span className="text-xs font-light tracking-widest uppercase text-stone-400 block mb-2">
                  {detail.label}
                </span>
                <span className="text-lg md:text-xl font-light text-stone-900 tracking-tight">
                  {detail.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Description Section */}
      <section className="px-6 md:px-12 lg:px-20 py-20 md:py-32 bg-stone-50">
        <div className="max-w-7xl mx-auto">
          <div
            ref={descriptionRef}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20"
          >
            {/* Section Label */}
            <div className="lg:col-span-3">
              <span className="text-xs font-light tracking-widest uppercase text-stone-400">
                About the Project
              </span>
            </div>

            {/* Description Content */}
            <div className="lg:col-span-9">
              <div className="prose prose-lg prose-stone max-w-none">
                {project.description.split("\n\n").map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-lg md:text-xl font-light text-stone-700 leading-relaxed mb-8 last:mb-0"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section
        ref={galleryRef}
        className="px-6 md:px-12 lg:px-20 py-20 md:py-32 bg-white"
      >
        <div className="max-w-7xl mx-auto">
          {/* Gallery Header */}
          <div className="mb-16 md:mb-24">
            <span className="text-xs font-light tracking-widest uppercase text-stone-400 block mb-4">
              Project Gallery
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-stone-900 tracking-tight">
              Visual Journey
            </h2>
          </div>

          {/* Gallery Grid */}
          <div className="space-y-8 md:space-y-12">
            {project.gallery.map((image, index) => (
              <div
                key={index}
                ref={(el) => {
                  galleryItemsRef.current[index] = el;
                }}
                className={`relative overflow-hidden rounded-lg ${
                  index === 0
                    ? "aspect-[16/9]"
                    : index % 3 === 1
                    ? "aspect-[4/3] md:w-3/4"
                    : index % 3 === 2
                    ? "aspect-[4/3] md:w-3/4 md:ml-auto"
                    : "aspect-[16/9]"
                }`}
              >
                <img
                  src={image || "/placeholder.svg"}
                  alt={`${project.title} - Image ${index + 1}`}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Navigation */}
      <section
        ref={navigationRef}
        className="px-6 md:px-12 lg:px-20 py-20 md:py-32 bg-stone-900"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-0">
            {/* Previous Project */}
            <Link
              href={`/projects/${prevProject.slug}`}
              className="group flex flex-col md:border-r border-stone-700 md:pr-12"
            >
              <span className="text-xs font-light tracking-widest uppercase text-stone-500 mb-4 flex items-center gap-2">
                <svg
                  className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M7 17L17 7M7 7h10M7 7v10"
                  />
                </svg>
                Previous Project
              </span>
              <span className="text-2xl md:text-3xl lg:text-4xl font-light text-white tracking-tight group-hover:text-stone-300 transition-colors duration-300">
                {prevProject.title}
              </span>
              <span className="text-sm font-light text-stone-500 mt-2">
                {prevProject.category}
              </span>
            </Link>

            {/* Next Project */}
            <Link
              href={`/projects/${nextProject.slug}`}
              className="group flex flex-col md:items-end md:pl-12 md:text-right"
            >
              <span className="text-xs font-light tracking-widest uppercase text-stone-500 mb-4 flex items-center gap-2">
                Next Project
                <svg
                  className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M17 7L7 17M17 17H7M17 17V7"
                  />
                </svg>
              </span>
              <span className="text-2xl md:text-3xl lg:text-4xl font-light text-white tracking-tight group-hover:text-stone-300 transition-colors duration-300">
                {nextProject.title}
              </span>
              <span className="text-sm font-light text-stone-500 mt-2">
                {nextProject.category}
              </span>
            </Link>
          </div>

          {/* Back to All Projects */}
          <div className="mt-20 pt-12 border-t border-stone-700 flex justify-center">
            <Link
              href="/projects"
              className="inline-flex items-center gap-3 px-8 py-4 border border-stone-600 text-white text-sm font-light tracking-wide rounded-full transition-all duration-300 hover:bg-white hover:text-stone-900 hover:border-white group"
            >
              <svg
                className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M10 19l-7-7m0 0l7-7m-7 7h18"
                />
              </svg>
              View All Projects
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 md:px-12 lg:px-20 py-12 bg-stone-950">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <span className="text-sm font-light text-stone-500 tracking-wide">
            © 2025 Studio Architecture. All rights reserved.
          </span>
          <div className="flex items-center gap-8">
            {["Instagram", "LinkedIn", "Pinterest"].map((social) => (
              <a
                key={social}
                href="#"
                className="text-sm font-light text-stone-500 hover:text-white transition-colors duration-300"
              >
                {social}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </main>
  );
};

export default SingleProject;
